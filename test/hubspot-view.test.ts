/* The estimator as the HubSpot card draws it (src/hubspot/view.ts), priced with the frozen files.
   The card keeps only a link code: each action must give the estimate the estimator would. */
import { describe, expect, test } from "bun:test";
import { catalogueId, getTile } from "../src/catalog.ts";
import { addCue, hoursSummary } from "../src/controls.ts";
import { estimateLines } from "../src/hubspot/lines.ts";
import { statusStarts } from "../src/hubspot/names.ts";
import type { Row, Split } from "../src/hubspot/view-types.ts";
import {
  applyAction,
  codeFromLink,
  estimateView,
  linkFor,
  previewQuote,
  quotedTotal,
  quoteState,
  savedCodeOf,
  stepStates,
} from "../src/hubspot/view.ts";
import {
  decodeSelection,
  encodeSelection,
  quote,
  type Selection,
  selectionForShape,
  setQuantity,
  setSource,
  setTile,
  setWebsitePages,
  withDesign,
} from "../src/quote.ts";
import { useAiBands } from "./hubspot-fixture.ts";

useAiBands();

const codeOf = (selection: Selection) => encodeSelection(quote(selection).selection);
const start = selectionForShape("essential");
const startCode = codeOf(start);

/* Every row the card draws: Design, Site basics and its folds, and the features in the estimate */
const rows = (code: string): Row[] => {
  const view = estimateView(code);
  return [
    ...view.design.rows,
    ...view.basics.rows,
    ...view.basics.folds.flatMap((fold) => fold.rows),
    ...view.features.rows,
  ].flatMap((row) => [row, ...row.parts]);
};
const sum = (split: Split) => split.design + split.build + split.content + split.project;
const row = (code: string, id: string) => {
  const found = rows(code).find((item) => item.id === id);
  if (!found) throw new Error(`no row ${id}`);
  return found;
};

describe("the link code", () => {
  test("no link, or one that opens nothing: the estimator's starting estimate", () => {
    expect(codeFromLink(null)).toBe(startCode);
    expect(codeFromLink("https://example.com/#!!")).toBe(startCode);
  });

  test("the deal's saved estimate: none without a link, or with one that opens nothing", () => {
    expect(savedCodeOf(null)).toBeNull();
    expect(savedCodeOf("https://example.com/#!!")).toBeNull();
    const code = codeOf(withDesign(start, "custom-design"));
    expect(savedCodeOf(linkFor(code))).toBe(code);
  });

  test("a link: its estimate, and the whole link back", () => {
    const code = codeOf(withDesign(start, "custom-design"));
    expect(codeFromLink(linkFor(code))).toBe(code);
    expect(estimateView(code).link).toBe(linkFor(code));
  });
});

describe("each action gives what the estimator's own action gives", () => {
  const cases: [string, Parameters<typeof applyAction>[1], (s: Selection) => Selection][] = [
    [
      "a design",
      { type: "choose", id: "design", value: "ai-design" },
      (s) => withDesign(s, "ai-design"),
    ],
    [
      "more website pages",
      { type: "choose", id: "pages", value: "over" },
      (s) => setWebsitePages(s, 1000),
    ],
    [
      "a quantity",
      { type: "number", id: "sections", value: 14 },
      (s) => setQuantity(s, "sections", 14),
    ],
    ["an option", { type: "choose", id: "menu", value: "2" }, (s) => setQuantity(s, "menu", 2)],
    ["an item on", { type: "toggle", id: "search", on: true }, (s) => setTile(s, "search", true)],
    [
      "the Product catalogue on",
      { type: "toggle", id: catalogueId, on: true },
      (s) => setTile(s, catalogueId, true),
    ],
    [
      "the Blog on",
      { type: "toggle", id: "blog-setups", on: true },
      (s) => setTile(s, "blog-setups", true),
    ],
  ];
  for (const [name, action, own] of cases) {
    test(name, () => {
      expect(applyAction(startCode, action)).toBe(codeOf(own(start)));
    });
  }

  test("an item off, with its parts", () => {
    const blog = codeOf(setTile(start, "blog-setups", true));
    expect(applyAction(blog, { type: "toggle", id: "blog-setups", on: false })).toBe(startCode);
  });

  test("hours entered, and a quantity under the least: the item goes out", () => {
    const content = codeOf(setTile(start, "content-hours", true));
    expect(applyAction(content, { type: "number", id: "content-hours", value: 7 })).toBe(
      codeOf(setQuantity(setTile(start, "content-hours", true), "content-hours", 7)),
    );
    const forms = codeOf(setTile(start, "custom-forms", true));
    expect(applyAction(forms, { type: "number", id: "custom-forms", value: 0 })).toBe(startCode);
  });

  test("the catalogue's source", () => {
    const on = setTile(start, catalogueId, true);
    expect(applyAction(codeOf(on), { type: "choose", id: "source", value: catalogueId })).toBe(
      codeOf(setSource(on, catalogueId)),
    );
  });
});

describe("the view", () => {
  test("the parts' heads add up to the estimate's hours, as the estimator's do", () => {
    const code = codeOf(
      setTile(setTile(withDesign(start, "ai-design"), "blog-setups", true), "content-hours", true),
    );
    const view = estimateView(code);
    const heads = sum(view.basics.sums) + sum(view.features.sums) + view.design.extra;
    expect(Math.round(heads * 100) / 100).toBe(view.hours);
    expect(Math.round(sum(view.totals) * 100) / 100).toBe(view.hours);
    expect(view.totalHours).toBe(quote(decodeSelection(code) ?? start).totalHours);
  });

  test("a row's hours are its split's, and a fold's head is its rows'", () => {
    const code = codeOf(setTile(withDesign(start, "ai-design"), catalogueId, true));
    const view = estimateView(code);
    for (const item of rows(code)) expect(sum(item.split)).toBe(item.hours);
    for (const fold of view.basics.folds) {
      expect(sum(fold.sums)).toBe(fold.rows.reduce((total, item) => total + item.hours, 0));
    }
    /* Design over Build, as the estimator's row shows it; Project hours on their own */
    expect(row(code, "sections").split).toMatchObject({ content: 0, project: 0 });
    expect(row(code, "sections").split.design).toBeGreaterThan(0);
    expect(row(code, "sections").split.build).toBeGreaterThan(0);
    expect(row(code, "kickoff").split).toMatchObject({ design: 0, build: 0, content: 0 });
    expect(row(code, "project-management").split.project).toBeGreaterThan(0);
  });

  test("the features in the estimate, and the shelf with what each would add", () => {
    const code = codeOf(setTile(start, catalogueId, true));
    const view = estimateView(code);
    expect(view.features.rows.map((item) => item.label)).toEqual(["Product catalogue"]);
    expect(view.features.count + view.shelf.count).toBe(view.features.of);
    const shelf = view.shelf.groups.flatMap((group) => group.rows);
    /* The estimator's groups, in its order; a group with nothing left in it goes */
    const order = ["Any package", "Growth", "Platform"];
    const titles = view.shelf.groups.map((group) => group.title);
    expect(titles[0]).toBe("Any package");
    expect(titles).toEqual(order.filter((title) => titles.includes(title)));
    expect(shelf.find((item) => item.id === "search")?.add?.build).toBeGreaterThan(0);
    expect(shelf.find((item) => item.id === "content-hours")?.add).toBeNull();
    const soon = shelf.find((item) => item.blocked);
    expect(soon?.add).toBeNull();
    expect(soon?.tags).toContain("In development");
  });

  test("a part that is off shows what ticking it would add, as the estimator's does", () => {
    const selection = setTile(start, catalogueId, true);
    const code = codeOf(selection);
    const parts = row(code, catalogueId).parts;
    const off = parts.filter((part) => !part.on && part.switchable && !part.disabled);
    expect(off.length).toBeGreaterThan(0);
    for (const part of off) expect(part.add).toEqual(addCue(quote(selection), part.id));
    for (const part of parts.filter((item) => item.on)) expect(part.add).toBeNull();
    expect(row(code, catalogueId).add).toBeNull();
  });

  test("the hours breakdown is the estimator's", () => {
    const summary = hoursSummary(quote(start));
    const view = estimateView(startCode);
    expect(view.breakdown.title).toBe(summary.title);
    expect(view.breakdown.groups.map((group) => group.heading)).toEqual(
      summary.groups.map((group) => group.heading),
    );
  });

  test("the basics have no switch; an item in the estimate does", () => {
    expect(row(startCode, "templates")).toMatchObject({ on: true, switchable: false });
    const search = codeOf(setTile(start, "search", true));
    expect(row(search, "search")).toMatchObject({ on: true, switchable: true });
  });

  test("an item on shows its controls: a stepper, options, hours", () => {
    expect(row(startCode, "sections").controls[0]).toMatchObject({
      kind: "stepper",
      value: start.tiles.sections,
    });
    expect(row(startCode, "menu").controls[0]).toMatchObject({ kind: "choice", value: "1" });
    const content = codeOf(setTile(start, "content-hours", true));
    expect(row(content, "content-hours").controls[0]).toMatchObject({
      kind: "hours",
      value: 0,
      missing: true,
    });
    expect(estimateView(content).missing).toEqual(["Content"]);
  });

  test("the Blog's template counts show with more than one blog", () => {
    const one = codeOf(setTile(start, "blog-setups", true));
    expect(row(one, "blog-list").controls.map((control) => control.id)).toEqual(["blog-list"]);
    const three = applyAction(one, { type: "number", id: "blog-setups", value: 3 });
    expect(row(three, "blog-list").controls.map((control) => control.id)).toEqual([
      "blog-list",
      "blog-list-count",
    ]);
    /* A small field beside the options, up to one template for each blog */
    expect(row(three, "blog-list").controls[1]).toMatchObject({
      kind: "count",
      label: "How many",
      value: 1,
      min: 1,
      max: 3,
    });
  });

  test("Extra feedback and Extra variants count past the included ones, as on the estimator", () => {
    const code = codeOf(withDesign(start, "ai-design"));
    const design = estimateView(code).design;
    expect(design.choice.value).toBe("ai-design");
    expect(design.rows.map((item) => item.label)).toEqual(["Extra feedback", "Extra variants"]);
    /* Each with its own note: what one more costs */
    expect(design.rows[1]?.note).toMatch(/^\d+ included, then \d+h each$/);
    expect(design.extra).toBe(0);
    for (const item of design.rows) {
      const control = item.controls[0];
      if (control?.kind !== "stepper") throw new Error("no stepper");
      expect(control.from).toBe(getTile(control.id).includedInBase);
      expect(control.value - (control.from ?? 0)).toBe(0);
    }
  });

  test("the discount curve shows with AI design only", () => {
    expect(estimateView(startCode).curve).toBeNull();
    const curve = estimateView(codeOf(withDesign(start, "ai-design"))).curve ?? [];
    expect(curve[0]).toEqual({ hours: 10, percent: 20 });
    expect(curve.at(-1)?.percent).toBeGreaterThan(25);
  });
});

describe("the quote's preview", () => {
  test("the quote's lines and total, notes included", () => {
    const code = codeOf(withDesign(start, "ai-design"));
    const preview = previewQuote(code, 90, 5, "Acme");
    const made = estimateLines({
      link: code,
      rate: 90,
      extraPercent: 5,
      dealName: "Acme",
      today: new Date(),
    });
    if (!preview.ok || !made.ok) throw new Error("no preview");
    expect(preview.total).toBe(made.total);
    expect(preview.addedTotal).toBe(0);
    expect(preview.lines.length).toBe(made.lines.length + 1 + made.editionNotes.length);
  });

  test("the deal's lines added by hand: after the discount note, in their order, as they are", () => {
    const code = codeOf(withDesign(start, "ai-design"));
    const dealLines = [
      /* The app's own lines from the last quote: not shown twice */
      { id: "11", properties: { name: "Design · Pages", quantity: "4", price: "90" } },
      { id: "30", properties: { name: "Support", quantity: "2", price: "50", discount: "5" } },
      {
        id: "20",
        properties: {
          name: "Hosting, 1 year",
          quantity: "1",
          price: "240",
          hs_discount_percentage: "5",
          hs_position_on_quote: "1",
        },
      },
    ];
    const preview = previewQuote(code, 90, 5, "Acme", dealLines, "11,12");
    const made = estimateLines({
      link: code,
      rate: 90,
      extraPercent: 5,
      dealName: "Acme",
      today: new Date(),
    });
    if (!preview.ok || !made.ok) throw new Error("no preview");
    const byHand = preview.lines.filter((line) => line.byHand);
    expect(byHand.map((line) => [line.name, line.discountPercent, line.amount])).toEqual([
      ["Hosting, 1 year", 5, 228],
      ["Support", 0, 90],
    ]);
    expect(byHand[1]?.discountAmount).toBe(5);
    const names = preview.lines.map((line) => line.name);
    expect(names.indexOf("Hosting, 1 year")).toBe(made.lines.length + 1);
    expect(names.at(-1)).toBe(made.editionNotes.at(-1)?.name);
    expect(preview.estimateTotal).toBe(made.total);
    expect(preview.addedTotal).toBe(318);
    expect(preview.total).toBe(Math.round((made.total + 318) * 100) / 100);
  });

  test("each line's group and short name, read from the quote's own name", () => {
    const code = codeOf(withDesign(start, "ai-design"));
    const preview = previewQuote(code, 90, 5, "Acme", [
      { id: "30", properties: { name: "Design · Support", quantity: "1", price: "50" } },
    ]);
    if (!preview.ok) throw new Error("no preview");
    const sections = preview.lines.find((line) => line.name.startsWith("Design · Sections"));
    expect(sections).toMatchObject({ group: "Design", included: false });
    expect(sections?.short).toBe(sections?.name.slice("Design · ".length));
    const included = preview.lines.find((line) => line.included);
    expect(included?.short.endsWith(", included")).toBe(false);
    expect(included?.name).toBe(`${included?.group} · ${included?.short}, included`);
    /* Notes and lines added by hand belong to no group, whatever their name */
    expect(preview.lines.at(-1)?.group).toBe("");
    expect(preview.lines.find((line) => line.byHand)).toMatchObject({
      group: "",
      short: "Design · Support",
    });
  });

  test("no rate: what stops it", () => {
    expect(previewQuote(startCode, null, 0, "Acme")).toEqual({
      ok: false,
      problem: "Hourly rate is empty.",
    });
  });
});

describe("the deal's status, as a tag", () => {
  test("from how the function's sentence starts", () => {
    expect(quoteState(null, null)).toBeNull();
    const quoted = `${statusStarts.quoted} 1 Dec 2026, 15:10 UTC: 23 lines, 6,839.00 USD.`;
    expect(quoteState(quoted, "4563")).toEqual({
      tone: "success",
      title: "Draft quote ready",
      detail: quoted,
      short: "1 Dec 2026, 15:10 UTC",
    });
    const saved = `${statusStarts.saved} 1 Dec 2026, 15:20 UTC: Platform package, 73h.`;
    expect(quoteState(saved, "4563")).toMatchObject({
      tone: "warning",
      short: "Estimate saved 1 Dec 2026, 15:20 UTC",
    });
    expect(quoteState(saved, "")?.title).toBe("No quote yet");
    /* Not done: the short line says what went wrong */
    expect(
      quoteState(`${statusStarts.notDone} 1 Dec 2026, 15:30 UTC: Set the Hourly rate.`, null),
    ).toMatchObject({ tone: "error", short: "Set the Hourly rate." });
    /* A deal's status from before the sentence lost the quote ID */
    expect(
      quoteState("Draft quote 4563 made 1 Dec 2026, 15:10 UTC: 23 lines.", "4563"),
    ).toMatchObject({ tone: "success", short: "1 Dec 2026, 15:10 UTC" });
  });
});

describe("the built-in card's Save and Quote boxes", () => {
  const saved = `${statusStarts.saved} 3 Dec 2026, 16:11 UTC: Growth package, 93h.`;
  const quoted = `${statusStarts.quoted} 3 Dec 2026, 16:20 UTC: 23 lines, 9,180.00 USD.`;
  const notDone = `${statusStarts.notDone} 3 Dec 2026, 16:30 UTC: Hourly rate is empty.`;
  const steps = (status: string | null, quoteId: string | null, changed: boolean) =>
    stepStates({ status, quoteId, savedHours: 93, changed, savesHere: true });

  test("nothing saved: the save is next, the quote waits for it", () => {
    const { save, quote, marks } = stepStates({
      status: null,
      quoteId: null,
      savedHours: null,
      changed: true,
      savesHere: true,
    });
    expect(save).toMatchObject({ tone: "warning", title: "Not saved yet", why: null });
    expect(save).toMatchObject({ note: "Nothing saved yet", more: null });
    expect(quote).toMatchObject({ tone: "default", title: "No quote yet" });
    expect(marks).toEqual({ estimate: "done", save: "next", quote: "wait" });
  });

  test("card A with nothing saved: the estimate is next, in the estimator", () => {
    const { marks } = stepStates({
      status: null,
      quoteId: null,
      savedHours: null,
      changed: false,
      savesHere: false,
    });
    expect(marks).toEqual({ estimate: "next", save: "wait", quote: "wait" });
  });

  test("saved after the last quote: the quote is older, and the save has its time", () => {
    const { save, quote, marks } = steps(saved, "4563", false);
    expect(save).toMatchObject({ tone: "success", title: "Saved" });
    /* The day under the hours; the deal's whole sentence on hover */
    expect(save).toMatchObject({ why: null, note: "Saved 3 Dec 2026", more: saved });
    expect(quote).toMatchObject({ tone: "warning", title: "Out of date" });
    /* What Create quote does to the old quote */
    expect(quote.why).toContain("deletes this one if it is still a draft");
    expect(marks).toEqual({ estimate: "done", save: "done", quote: "next" });
  });

  test("quoted, then changed on screen: the save is next, the quote still matches the deal", () => {
    const { save, quote, marks } = steps(quoted, "4563", true);
    expect(save).toMatchObject({ tone: "warning", title: "Unsaved changes" });
    /* The last action was the quote: the save's own time is not known, the quote's is */
    expect(save).toMatchObject({
      note: "Used in the draft quote, 3 Dec 2026",
      /* Only when the estimate was saved: the quote's lines and total are box 3's */
      more: "Saved with the draft quote, 3 Dec 2026, 16:20 UTC.",
    });
    /* No time known: no hover */
    expect(steps(notDone, "4563", false).save).toMatchObject({ note: "Saved earlier", more: null });
    expect(quote).toMatchObject({ tone: "success", title: "Matches the deal" });
    expect(marks).toEqual({ estimate: "done", save: "next", quote: "wait" });
    /* Saved after the quote, then changed: the quote is older than the deal's estimate */
    expect(steps(saved, "4563", true).quote).toMatchObject({ title: "Out of date" });
  });

  test("a quote someone deleted: no quote, and the quote is next again", () => {
    /* The deal still names the quote, but no longer has it: the card passes no ID */
    const { save, quote, marks } = steps(quoted, null, false);
    expect(quote).toMatchObject({ tone: "default", title: "No quote yet" });
    expect(save).toMatchObject({ note: "Saved earlier", more: null });
    expect(marks).toEqual({ estimate: "done", save: "done", quote: "next" });
  });

  const withTotal = (dealTotal: number | null) =>
    stepStates({
      status: quoted,
      quoteId: "4563",
      savedHours: 93,
      changed: false,
      savesHere: true,
      dealTotal,
    });

  test("quoted, and the deal gives the quote's total: done, and the same quote again", () => {
    const { quote, marks, quoteSame } = withTotal(9180);
    expect(quote).toMatchObject({ tone: "success", title: "Draft quote ready" });
    expect(marks.quote).toBe("done");
    expect(quoteSame).toBe(true);
  });

  test("quoted, then the rate or the deal's lines changed: out of date, and the quote is next", () => {
    const { quote, marks, quoteSame } = withTotal(10200);
    expect(quote).toMatchObject({ tone: "warning", title: "Out of date" });
    expect(quote.why).toContain("The rate, the extra discount or the deal's lines changed");
    expect(marks).toEqual({ estimate: "done", save: "done", quote: "next" });
    expect(quoteSame).toBe(false);
  });

  test("quoted, the deal's total unknown: ready, but not known to be the same", () => {
    const { quote, quoteSame } = withTotal(null);
    expect(quote).toMatchObject({ title: "Draft quote ready" });
    expect(quoteSame).toBe(false);
  });

  test("the total in a quote's sentence", () => {
    expect(quotedTotal(quoted)).toBe(9180);
    expect(
      quotedTotal(
        "Draft quote made 1 Dec 2026, 14:02 UTC: 30 lines, 21% AI design + 10% extra, 19,080.50 EUR. Quote 12 was already sent, so it stays.",
      ),
    ).toBe(19080.5);
    expect(quotedTotal("Draft quote made 1 Dec 2026, 14:02 UTC: 30 lines, 980.00.")).toBe(980);
    expect(quotedTotal("Estimate saved 1 Dec 2026, 14:02 UTC: 93 hours.")).toBeNull();
  });

  test("quoted and unchanged: done, the sentence on hover", () => {
    const { quote, marks } = steps(quoted, "4563", false);
    expect(quote).toEqual({ tone: "success", title: "Draft quote ready", why: quoted });
    expect(marks).toEqual({ estimate: "done", save: "done", quote: "done" });
  });

  test("a quote that failed: red, with the reason on hover, and next again", () => {
    const { quote, marks } = steps(notDone, "4563", false);
    expect(quote).toEqual({ tone: "error", title: "Not done", why: notDone });
    expect(marks.quote).toBe("next");
  });
});

describe("the design choice", () => {
  test("each design's total is the total that choosing it gives", () => {
    const view = estimateView(startCode);
    for (const option of view.design.choice.options) {
      const chosen = estimateView(
        applyAction(startCode, { type: "choose", id: "design", value: option.value }),
      );
      expect(view.design.totals[option.value]).toBe(chosen.totalHours);
    }
    expect(view.design.totals[view.design.choice.value]).toBe(view.totalHours);
  });
});
