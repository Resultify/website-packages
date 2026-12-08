/* Made by scripts/hubspot-build.ts from src/. Don't edit: build it again. */
/* What the estimator card (card B) gets from the pricing code: plain data to draw, and the actions
   it sends back. Types only, with no imports: scripts/hubspot-build.ts copies this file next to the
   card's bundle of view.ts, so the card and the bundle share it. */

export type ChoiceOption = { value: string; label: string; disabled?: boolean };

export type Control =
  | {
      kind: "stepper";
      id: string;
      label: string;
      value: number;
      min: number;
      max: number;
      step: number;
      unit: string;
      /** How many come with the estimate at no charge. */
      included?: number;
      /** Shown from this: the estimator's Extra feedback and Extra variants show only the ones
          past the included, from 0. The card shows value − from, and sends the shown number
          + from. */
      from?: number;
    }
  | {
      /** A small count beside a template's options: how many list or post templates the blogs
          need, at most one for each blog. */
      kind: "count";
      id: string;
      label: string;
      value: number;
      min: number;
      max: number;
    }
  | { kind: "choice"; id: string; label: string; value: string; options: ChoiceOption[] }
  | {
      kind: "hours";
      id: string;
      label: string;
      value: number;
      max: number;
      /** In the estimate with no hours: the card asks for them before a save. */
      missing: boolean;
    };

/** Hours by kind, as the estimator splits them. A row shows Design over Build, or one kind alone. */
export type Split = { design: number; build: number; content: number; project: number };

/** An item of the estimator, as a row with its controls. */
export type Row = {
  id: string;
  label: string;
  note: string;
  /** Its hours in the estimate, all kinds. 0 when it is out. */
  hours: number;
  /** The same hours by kind. */
  split: Split;
  /** How its hours show: Design over Build, or one kind alone; none for Website pages. */
  kind: "design" | "build" | "content" | "project" | "none";
  on: boolean;
  /** It has an on/off switch. The basics have none: every estimate has them. */
  switchable: boolean;
  /** Coming soon, or not with the option its item has: shown, but cannot be switched on. */
  disabled: boolean;
  /** Short marks: Pro, Ent, In development, Growth from 5. */
  tags: string[];
  /** Shown while it is on, or always for a row with no switch. */
  controls: Control[];
  /** The Blog's templates, the Product catalogue's parts: shown while the row is on. */
  parts: Row[];
  /** A part that is off: what ticking it would add, as the estimator shows it. */
  add: { design: number; build: number } | null;
};

/** A row of the site basics that is always in and opens to its parts: Header, footer and launch;
    Project. `sums` holds what its head shows. */
export type Fold = { id: string; title: string; note: string; sums: Split; rows: Row[] };

/** An item not in the estimate, as the estimator's shelf shows it: what adding it would add, or
    null when its hours are entered. Blocked: in development, shown but not addable. */
export type ShelfRow = {
  id: string;
  label: string;
  note: string;
  tags: string[];
  add: { design: number; build: number } | null;
  blocked: boolean;
};

export type ShelfGroup = { title: string; rows: ShelfRow[] };

/** The estimator's parts, in its order. Each head shows the sums the estimator's does. */
export type DesignPart = {
  choice: Extract<Control, { kind: "choice" }>;
  /** Each design's total hours for this estimate, after the AI discount, by its value. */
  totals: Record<string, number>;
  note: string;
  /** Design hours of extra feedback rounds and variants: the head's only figure. */
  extra: number;
  /** Extra feedback, and Extra variants with AI design. */
  rows: Row[];
};

export type BasicsPart = { sums: Split; rows: Row[]; folds: Fold[] };

export type FeaturesPart = {
  /** Items in the estimate, of all that can be. */
  count: number;
  of: number;
  sums: Split;
  rows: Row[];
};

export type ShelfPart = { count: number; groups: ShelfGroup[] };

export type BreakdownView = {
  title: string;
  groups: { heading: string; hours: string; lines: { name: string; hours: string }[] }[];
  discount: { name: string; hours: string } | null;
  total: string;
};

export type EstimateView = {
  /** The estimate as a share link's code, and as the whole link. */
  code: string;
  link: string;
  /** Hours before and after the AI discount. */
  hours: number;
  totalHours: number;
  discount: { percent: number; hours: number } | null;
  packageLabel: string;
  /** "Content Hub Starter" */
  edition: string;
  packageReasons: string[];
  editionReasons: string[];
  /** The estimate's hours by kind, before the AI discount, as the estimator's total lists them. */
  totals: Split;
  design: DesignPart;
  basics: BasicsPart;
  features: FeaturesPart;
  shelf: ShelfPart;
  breakdown: BreakdownView;
  /** Items in the estimate with no hours entered: their names. */
  missing: string[];
  /** With AI design: the discount's share at each size of estimate, for a chart. */
  curve: { hours: number; percent: number }[] | null;
};

/** What the card sends back. `choose` sets a choice control by its id; `number` a stepper, a count or hours. */
export type EstimateAction =
  | { type: "choose"; id: string; value: string }
  | { type: "toggle"; id: string; on: boolean }
  | { type: "number"; id: string; value: number };

export type PreviewLine = {
  name: string;
  /** Design, Build, Content or Project for the estimate's lines; "" for notes and lines by hand. */
  group: string;
  /** The name without its group, and without ", included". */
  short: string;
  /** A line at 0 for what the estimate includes. */
  included: boolean;
  quantity: number;
  price: number;
  discountPercent: number;
  /** An amount off each unit: only a line added by hand has one. */
  discountAmount: number;
  amount: number;
  /** Someone added it to the deal: it goes into the quote as it is. */
  byHand: boolean;
};

/** A line item on the deal, as the card reads it. */
export type DealLine = { id: string; properties: Record<string, string | null | undefined> };

export type QuotePreview =
  | {
      ok: true;
      title: string;
      lines: PreviewLine[];
      /** What the estimate's lines come to. */
      estimateTotal: number;
      /** What the lines added to the deal by hand come to. */
      addedTotal: number;
      /** The quote's total: both. */
      total: number;
      aiPercent: number;
      extraPercent: number;
    }
  | { ok: false; problem: string };

/** A message's colour, as HubSpot's Tag has them: green done, yellow to do, red failed. Messages
    are tags, so a dot always means a kind of hours. */
export type Tone = "success" | "warning" | "error" | "default";

/** The deal's last save or quote, read from its status: a tag and the sentence under it. */
export type QuoteState = {
  tone: Tone;
  title: string;
  /** The function's whole sentence. */
  detail: string;
  /** One short line beside the tag: when it happened, or what went wrong. */
  short: string;
};

/** A step's message: a tag, and why on hover (null: nothing to add). */
export type StepState = { tone: Tone; title: string; why: string | null };

/** A step's mark before its name: done, the one to do next, or waiting for an earlier one. */
export type Mark = "done" | "next" | "wait";

/** What the built-in card's Save and Quote boxes say. The save's `note` is the short line under the
    hours on the deal, such as "Saved 3 Dec 2026"; `more` is its hover: the save's sentence, or
    "Saved with the draft quote, …" after a quote (null: nothing to add). */
export type Steps = {
  save: StepState & { note: string; more: string | null };
  quote: StepState;
  marks: { estimate: Mark; save: Mark; quote: Mark };
  /** The draft quote has the total the deal gives now: Create quote would make the same quote. */
  quoteSame: boolean;
};
