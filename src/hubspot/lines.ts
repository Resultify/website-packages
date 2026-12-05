/* The mappings: an estimate's Copy hours, as the lines of a HubSpot quote. No network, no page:
   the app's function and the cards both call it.

   - A line with hours: "Group · line", quantity = its hours, price = the deal's hourly rate, and
     the AI design percent plus the extra percent as its discount.
   - An included line, or a line with no hours (the client's design): a line at 0, quantity 1.
   - The AI discount: no line of its own. Its whole percent goes on every line with hours, and a
     note at 0 says so, after the estimate's lines.
   - The package: in the quote's title, after the deal's name.
   - The HubSpot edition the site needs: a note at 0, the quote's last line. */
import { editionLabel } from "../catalog.ts";
import { breakdownGroups, hoursSummary, type SummaryGroup } from "../controls.ts";
import { decodeSelection, encodeSelection, type Quote, quote, type Selection } from "../quote.ts";
import { discountNote, editionNote, hubspotProps, quoteDays } from "./names.ts";
import type { DealLine } from "./view-types.ts";

export type QuoteLine = {
  name: string;
  quantity: number;
  price: number;
  /** 0 when the line has no discount. */
  discountPercent: number;
};

export type EstimateLines = {
  ok: true;
  selection: Selection;
  result: Quote;
  /** The estimate as the code after a link's #. */
  code: string;
  title: string;
  /** The quote's last day, YYYY-MM-DD. */
  endDate: string;
  /** The estimate's hours after the AI discount. */
  hours: number;
  packageLabel: string;
  aiPercent: number;
  extraPercent: number;
  /** The estimate's lines, in Copy hours order. */
  lines: QuoteLine[];
  /** After the estimate's lines: which discounts every line has. */
  discountNote: QuoteLine | null;
  /** The quote's last lines: what HubSpot itself costs. */
  editionNotes: QuoteLine[];
  /** What the quote's lines come to, rounded to cents. */
  total: number;
};

export type LinesProblem = { ok: false; problem: string };

export type LinesInput = {
  /** A share link, or the code after its #. */
  link: string;
  rate: number | null;
  extraPercent: number | null;
  dealName: string;
  today: Date;
};

export const noEstimate =
  "the estimate link opens no estimate. Save the estimate again from the estimator.";

/** The estimate a link opens, or null. */
export function selectionOf(link: string | null | undefined): Selection | null {
  return link ? decodeSelection(link) : null;
}

/** A line's group, as Copy hours names it, without the design's name: Design, Build, Content,
    Project. */
function groupName(group: SummaryGroup): string {
  return breakdownGroups.find((item) => item.key === group.key)?.label ?? group.label;
}

const note = (name: string): QuoteLine => ({ name, quantity: 1, price: 0, discountPercent: 0 });

function groupLines(group: SummaryGroup, rate: number, percent: number): QuoteLine[] {
  const name = groupName(group);
  /* A group of one line named as the group (Content) lists no lines: the group is the line */
  if (group.lines.length === 0) {
    return group.hours > 0
      ? [{ name, quantity: group.hours, price: rate, discountPercent: percent }]
      : [];
  }
  return group.lines.map((line) => {
    if (line.hours === "included") return note(`${name} · ${line.name}, included`);
    if (line.hours === null || line.hours === 0) return note(`${name} · ${line.name}`);
    return {
      name: `${name} · ${line.name}`,
      quantity: line.hours,
      price: rate,
      discountPercent: percent,
    };
  });
}

/** The day `days` after `today`, as YYYY-MM-DD. */
export function dayAfter(today: Date, days: number): string {
  const end = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);
  return end.toISOString().slice(0, 10);
}

/** What HubSpot shows for one line, in cents: quantity × price, less its discount, which is a
    percent or an amount off each unit. */
export function lineCents(line: QuoteLine & { discountAmount?: number }): number {
  const off = line.quantity * (line.discountAmount ?? 0) * 100;
  return Math.round(line.quantity * line.price * (100 - line.discountPercent) - off);
}

/** What HubSpot shows for these lines, rounded to cents. */
export function linesTotal(lines: readonly (QuoteLine & { discountAmount?: number })[]): number {
  return lines.reduce((sum, line) => sum + lineCents(line), 0) / 100;
}

/** A line someone added to the deal, as the quote will show it. */
export type AddedLine = QuoteLine & { id: string; discountAmount: number };

/** The app's own line items on the deal, from the deal's Estimate line IDs. */
export function ownLineIds(saved: string | null | undefined): Set<string> {
  return new Set(
    (saved ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

const numberIn = (value: string | null | undefined): number | null => {
  if (value === null || value === undefined || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

/** The deal's lines that people added, not the app: in the order the quote lists them, by their
    position on a quote, then by when they were made. */
export function addedLines<T extends DealLine>(
  dealLines: readonly T[],
  ownIds: string | null | undefined,
): T[] {
  const own = ownLineIds(ownIds);
  const place = (line: T) =>
    numberIn(line.properties[hubspotProps.position]) ?? Number.MAX_SAFE_INTEGER;
  return dealLines
    .filter((line) => !own.has(line.id))
    .sort((a, b) => place(a) - place(b) || Number(a.id) - Number(b.id));
}

/** A line someone added, with the numbers the quote shows for it. */
export function addedLine(line: DealLine): AddedLine {
  const value = (name: string) => numberIn(line.properties[name]) ?? 0;
  return {
    id: line.id,
    name: line.properties[hubspotProps.lineName] || "Line item",
    quantity: value(hubspotProps.quantity),
    price: value(hubspotProps.price),
    discountPercent: value(hubspotProps.discountPercent),
    discountAmount: value(hubspotProps.discountAmount),
  };
}

/** The quote's lines for an estimate, or what stops it, in a sentence for the deal's status. */
export function estimateLines(input: LinesInput): EstimateLines | LinesProblem {
  const selection = selectionOf(input.link);
  if (!selection) return { ok: false, problem: noEstimate };
  if (input.rate === null || !Number.isFinite(input.rate)) {
    return { ok: false, problem: "Hourly rate is empty." };
  }
  if (input.rate <= 0) return { ok: false, problem: "Hourly rate must be above 0." };
  const result = quote(selection);
  const aiPercent = result.discount?.percent ?? 0;
  const extraPercent = input.extraPercent ?? 0;
  if (!Number.isFinite(extraPercent) || extraPercent < 0 || aiPercent + extraPercent > 100) {
    return {
      ok: false,
      problem: `Extra discount % must be from 0 to ${100 - aiPercent}.`,
    };
  }
  const percent = aiPercent + extraPercent;
  const summary = hoursSummary(result);
  const lines = summary.groups.flatMap((group) => groupLines(group, input.rate ?? 0, percent));
  const discount = discountNote(aiPercent, extraPercent);
  const editionNotes = [
    note(editionNote(`Content Hub ${editionLabel[result.edition]}`)),
    ...result.hubs.map((hub) => note(editionNote(hub.title))),
  ];
  return {
    ok: true,
    selection: result.selection,
    result,
    code: encodeSelection(result.selection),
    title: `${input.dealName.trim() || "Website"} · ${result.label} package`,
    endDate: dayAfter(input.today, quoteDays),
    hours: result.totalHours,
    packageLabel: result.label,
    aiPercent,
    extraPercent,
    lines,
    discountNote: discount ? note(discount) : null,
    editionNotes,
    total: linesTotal(lines),
  };
}
