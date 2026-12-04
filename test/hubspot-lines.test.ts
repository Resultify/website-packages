/* The HubSpot quote's lines for an estimate (src/hubspot/lines.ts), priced with the frozen files in
   test/fixtures. The snapshot holds the lines of the calculations page's estimates with every
   design, so a change of the mappings shows in review. */
import { describe, expect, test } from "bun:test";
import { designChoices } from "../src/catalog.ts";
import { hoursSummary } from "../src/controls.ts";
import {
  addedLine,
  addedLines,
  estimateLines,
  lineCents,
  linesTotal,
  noEstimate,
} from "../src/hubspot/lines.ts";
import {
  decodeSelection,
  encodeSelection,
  quote,
  type Selection,
  selectionForShape,
  setQuantity,
  setTile,
  withDesign,
} from "../src/quote.ts";
import { fixtureConfig, useAiBands } from "./hubspot-fixture.ts";

useAiBands();

const today = new Date("2026-12-01T10:00:00Z");
const codeOf = (selection: Selection) => encodeSelection(quote(selection).selection);
const start = selectionForShape("essential");
const ai = withDesign(start, "ai-design");

function lines(selection: Selection, rate: number | null = 100, extra: number | null = 0) {
  const made = estimateLines({
    link: `https://example.com/#${codeOf(selection)}`,
    rate,
    extraPercent: extra,
    dealName: "Acme website",
    today,
  });
  if (!made.ok) throw new Error(made.problem);
  return made;
}

describe("each line of Copy hours", () => {
  test("a line with hours: its group and name, quantity = hours, the rate, no discount without AI", () => {
    const made = lines(start, 120);
    const summary = hoursSummary(quote(start));
    const build = summary.groups.find((group) => group.key === "build");
    const first = build?.lines.find((line) => typeof line.hours === "number" && line.hours > 0);
    if (!first || typeof first.hours !== "number") throw new Error("no build line");
    expect(made.lines).toContainEqual({
      name: `Build · ${first.name}`,
      quantity: first.hours,
      price: 120,
      discountPercent: 0,
    });
  });

  test("the same item in Design and Build: two lines", () => {
    const names = lines(ai).lines.map((line) => line.name);
    expect(names).toContain("Design · Global header");
    expect(names).toContain("Build · Global header");
  });

  test("an included line: at 0, quantity 1, its name says included", () => {
    const included = lines(ai).lines.filter((line) => line.name.endsWith(", included"));
    expect(included.length).toBeGreaterThan(0);
    for (const line of included) {
      expect(line).toMatchObject({ quantity: 1, price: 0, discountPercent: 0 });
    }
  });

  test("no design: a line at 0 says the client provides it", () => {
    const made = lines(withDesign(start, "no-design"));
    expect(made.lines[0]).toEqual({
      name: "Design · Provided by the client",
      quantity: 1,
      price: 0,
      discountPercent: 0,
    });
  });

  test("Content, one line named as its group: the group is the line", () => {
    const withContent = setQuantity(setTile(start, "content-hours", true), "content-hours", 12);
    expect(lines(withContent).lines).toContainEqual({
      name: "Content",
      quantity: 12,
      price: 100,
      discountPercent: 0,
    });
  });

  test("every line of Copy hours is a line, in its order", () => {
    const summary = hoursSummary(quote(ai));
    const count = summary.groups.reduce((sum, group) => sum + Math.max(1, group.lines.length), 0);
    expect(lines(ai).lines).toHaveLength(count);
  });
});

describe("discounts", () => {
  test("AI design: its whole percent on every line with hours, and a note", () => {
    const made = lines(ai);
    const percent = quote(ai).discount?.percent ?? 0;
    expect(percent).toBeGreaterThan(0);
    expect(made.aiPercent).toBe(percent);
    for (const line of made.lines) {
      expect(line.discountPercent).toBe(line.price > 0 ? percent : 0);
    }
    expect(made.discountNote?.name).toBe(`AI design discount: ${percent}% on every line above`);
  });

  test("the extra discount adds to the AI percent", () => {
    const made = lines(ai, 100, 10);
    const percent = quote(ai).discount?.percent ?? 0;
    const priced = made.lines.filter((line) => line.price > 0);
    expect(priced.every((line) => line.discountPercent === percent + 10)).toBe(true);
    expect(made.discountNote?.name).toBe(
      `Discount on every line above: ${percent}% AI design + 10% extra`,
    );
  });

  test("extra only, and none: their notes", () => {
    expect(lines(start, 100, 5).discountNote?.name).toBe("Extra discount: 5% on every line above");
    expect(lines(start, 100, 0).discountNote).toBeNull();
    expect(lines(start, 100, null).discountNote).toBeNull();
  });
});

describe("the quote around the lines", () => {
  test("title, end date, edition note, total", () => {
    const made = lines(ai, 100, 10);
    expect(made.title).toBe(`Acme website · ${quote(ai).label} package`);
    expect(made.endDate).toBe("2026-12-31");
    expect(made.editionNotes[0]?.name).toMatch(
      /^Needs HubSpot Content Hub \w+: paid to HubSpot, not in this price$/,
    );
    expect(made.total).toBe(linesTotal(made.lines));
    expect(made.hours).toBe(quote(ai).totalHours);
  });

  test("a deal with no name still gets a title", () => {
    const made = estimateLines({
      link: codeOf(start),
      rate: 1,
      extraPercent: 0,
      dealName: "  ",
      today,
    });
    expect(made.ok && made.title).toBe(`Website · ${quote(start).label} package`);
  });

  test("the total: each line's quantity × price less its discount, in cents", () => {
    expect(
      linesTotal([
        { name: "a", quantity: 3, price: 33.33, discountPercent: 21 },
        { name: "b", quantity: 1, price: 0, discountPercent: 0 },
      ]),
    ).toBe(78.99);
  });

  test("a line added by hand may take an amount off each unit instead of a percent", () => {
    expect(
      lineCents({ name: "a", quantity: 3, price: 50, discountPercent: 0, discountAmount: 5 }),
    ).toBe(13500);
  });

  test("the deal's lines: the app's own are left out, the rest go by position, then by age", () => {
    const line = (id: string, position?: string) => ({
      id,
      properties: { name: id, hs_position_on_quote: position },
    });
    const kept = addedLines([line("9"), line("3"), line("5", "2"), line("7", "1")], " 3, 4 ");
    expect(kept.map((item) => item.id)).toEqual(["7", "5", "9"]);
    expect(addedLine(line("9"))).toEqual({
      id: "9",
      name: "9",
      quantity: 0,
      price: 0,
      discountPercent: 0,
      discountAmount: 0,
    });
  });
});

describe("what stops it", () => {
  const problem = (link: string, rate: number | null, extra: number | null) => {
    const made = estimateLines({ link, rate, extraPercent: extra, dealName: "x", today });
    return made.ok ? null : made.problem;
  };
  const code = codeOf(ai);
  const percent = quote(ai).discount?.percent ?? 0;

  test("a link that opens no estimate", () => {
    expect(problem("https://example.com/#!!", 100, 0)).toBe(noEstimate);
    expect(problem("", 100, 0)).toBe(noEstimate);
  });

  test("no rate, or none above 0", () => {
    expect(problem(code, null, 0)).toBe("Hourly rate is empty.");
    expect(problem(code, 0, 0)).toBe("Hourly rate must be above 0.");
  });

  test("an extra discount below 0, or past 100% with the AI one", () => {
    const text = `Extra discount % must be from 0 to ${100 - percent}.`;
    expect(problem(code, 100, -1)).toBe(text);
    expect(problem(code, 100, 101 - percent)).toBe(text);
    expect(problem(code, 100, 100 - percent)).toBeNull();
  });
});

test("the calculations page's estimates with every design, at 100 an hour and 10% extra", () => {
  const out: Record<string, unknown> = {};
  for (const preset of fixtureConfig.calcEstimates) {
    const selection = decodeSelection(preset.link);
    if (!selection) throw new Error(`${preset.title}: no estimate`);
    for (const choice of designChoices) {
      const made = lines(withDesign(selection, choice.id), 100, 10);
      out[`${preset.title} · ${choice.label}`] = {
        title: made.title,
        lines: made.lines.map(
          (line) => `${line.name} | ${line.quantity} × ${line.price} −${line.discountPercent}%`,
        ),
        notes: [made.discountNote?.name ?? null, ...made.editionNotes.map((line) => line.name)],
        total: made.total,
      };
    }
  }
  expect(out).toMatchSnapshot();
});
