/* The estimator, as data for the HubSpot card that rebuilds it (card B). The card keeps only the
   estimate's link code: it draws estimateView(code), and each change goes through applyAction,
   which returns the next code. Every hour and rule comes from quote.ts, and the parts, their sums
   and each row's split of hours are the estimator page's, so both price and add up the same. */
import {
  aiDiscountBands,
  basicsTileIds,
  catalogueId,
  catalogueSources,
  designChoices,
  editionLabel,
  getTile,
  isAlwaysOn,
  madeLineIds,
  optionNotes,
  pageEdition,
  partsOf,
  placeName,
  projectName,
  requiredPartsOf,
  starterPageCap,
  type Tile,
  tierMark,
  tileNote,
  defaultWebsitePages,
} from "../catalog.ts";
import { siteUrl } from "../config.ts";
import {
  addCue,
  blockedShelfIds,
  breakdownGroups,
  designFor,
  fixedHours,
  fixedIds,
  hoursLabel,
  hoursSummary,
  laneIds,
  lineHours,
  minusHours,
  partIds,
  projectIds,
  ruleFor,
  shelfGroupOf,
} from "../controls.ts";
import {
  aiVariantCost,
  choiceOf,
  decodeSelection,
  designOf,
  discountShare,
  encodeSelection,
  isBlocked,
  isIn,
  managementLineId,
  type Quote,
  quote,
  type Selection,
  selectionForShape,
  setQuantity,
  setSource,
  setTile,
  setWebsitePages,
  sourceIn,
  stepHours,
  withDesign,
} from "../quote.ts";
import {
  addedLine,
  addedLines,
  estimateLines,
  lineCents,
  linesTotal,
  type QuoteLine,
} from "./lines.ts";
import { statusStarts } from "./names.ts";
import type {
  BasicsPart,
  ChoiceOption,
  Control,
  DealLine,
  DesignPart,
  EstimateAction,
  EstimateView,
  FeaturesPart,
  Fold,
  Mark,
  PreviewLine,
  QuotePreview,
  QuoteState,
  Row,
  ShelfPart,
  ShelfRow,
  Split,
  StepState,
  Steps,
} from "./view-types.ts";

export type * from "./view-types.ts";

/** The estimate a link opens, as its code; the estimator's starting estimate without one. */
export function codeFromLink(link: string | null | undefined): string {
  const selection = (link ? decodeSelection(link) : null) ?? selectionForShape("essential");
  return encodeSelection(quote(selection).selection);
}

/** The estimate saved on a deal, as its code; null with no link, or a link that opens no estimate
    (people can edit the property): the card then shows no saved estimate, not the starting one. */
export function savedCodeOf(link: string | null | undefined): string | null {
  const selection = link ? decodeSelection(link) : null;
  return selection ? encodeSelection(quote(selection).selection) : null;
}

export const linkFor = (code: string) => `${siteUrl}#${code}`;

function selectionOf(code: string): Selection {
  return decodeSelection(code) ?? selectionForShape("essential");
}

/* ---------- Actions ---------- */

export function applyAction(code: string, action: EstimateAction): string {
  const selection = selectionOf(code);
  const next = nextSelection(selection, action);
  return encodeSelection(quote(next).selection);
}

function nextSelection(selection: Selection, action: EstimateAction): Selection {
  switch (action.type) {
    case "toggle":
      return setTile(selection, action.id === catalogueId ? catalogueId : action.id, action.on);
    case "number":
      return Number.isFinite(action.value)
        ? setQuantity(selection, action.id, Math.round(action.value))
        : selection;
    case "choose":
      if (action.id === "design") return withDesign(selection, action.value);
      if (action.id === "pages") {
        return setWebsitePages(
          selection,
          action.value === "over" ? starterPageCap + 1 : defaultWebsitePages,
        );
      }
      if (action.id === "source") return setSource(selection, action.value);
      return setQuantity(selection, action.id, Number(action.value));
  }
}

/* ---------- Hours by kind ---------- */

const noHours = (): Split => ({ design: 0, build: 0, content: 0, project: 0 });

/** The hours of items by kind: their design lines, and each item's own line as Build, Content or
    Project, as the estimator's rows show them. */
function splitOf(result: Quote, ...ids: string[]): Split {
  const split = noHours();
  split.design = designFor(result, ...ids);
  for (const line of result.lines) {
    if (!ids.includes(line.id)) continue;
    if (line.bucket === "implementation") split.build += line.openHours;
    else if (line.bucket === "content") split.content += line.openHours;
    else if (line.bucket === "project") split.project += line.openHours;
  }
  return split;
}

const total = (split: Split) => split.design + split.build + split.content + split.project;

/* ---------- Rows ---------- */

/** The Blog and the Product catalogue are named after their place, as on the estimator. */
const rowLabel = (tile: Tile) =>
  tile.id === "blog-setups"
    ? placeName.blog
    : tile.id === catalogueId
      ? placeName.catalogue
      : tile.label;

/** An option's whole name: "Dynamic pages: Simple". */
const optionLabel = (mode: { label: string; group?: string }) =>
  mode.group ? `${mode.group}: ${mode.label}` : mode.label;

function tags(result: Quote, tile: Tile, qty: number | undefined): string[] {
  const out: string[] = [];
  const tier = tierMark(tile, qty ?? tile.initial);
  if (tier) out.push(tier);
  if (tile.badge === "planned" || tile.disabled) out.push("In development");
  else if (tile.badge === "new") out.push("New");
  const rule = ruleFor(tile.id, result);
  if (rule?.on) out.push(rule.text);
  return out;
}

function noteFor(result: Quote, tile: Tile, qty: number | undefined): string {
  const choice = choiceOf(result.selection);
  if (tile.modes && qty !== undefined) return optionNotes(tile, choice)[qty - 1] ?? "";
  return tileNote(tile, choice);
}

function controlsFor(result: Quote, tile: Tile, qty: number): Control[] {
  const tiles = result.selection.tiles;
  const out: Control[] = [];
  if (tile.modes && tile.modes.length > 0) {
    out.push({
      kind: "choice",
      id: tile.id,
      label: tile.label,
      value: String(qty),
      options: tile.modes.map((mode, index) => ({
        value: String(index + 1),
        label: optionLabel(mode),
        ...(mode.disabled ? { disabled: true } : {}),
      })),
    });
  } else if (tile.hourInput) {
    const design = tile.designInput;
    out.push({
      kind: "hours",
      id: tile.id,
      label: design ? "Build hours" : "Hours",
      value: qty,
      max: tile.max,
      missing: !qty && !(design && tiles[design]),
    });
    if (design) {
      out.push({
        kind: "hours",
        id: design,
        label: "Design hours",
        value: tiles[design] ?? 0,
        max: getTile(design).max,
        missing: false,
      });
    }
  } else if (tile.unit && tile.max > tile.min) {
    out.push({
      kind: "stepper",
      id: tile.id,
      label: tile.label,
      value: qty,
      min: tile.min,
      max: tile.max,
      step: tile.step,
      unit: tile.unit,
      ...(tile.includedInBase > 0 ? { included: tile.includedInBase } : {}),
    });
  }
  /* The Blog's templates with more than one blog: how many of each, a small field beside the
     template's options */
  if (tile.countedBy) {
    const owner = Object.entries(partsOf).find(([, parts]) => parts.includes(tile.id))?.[0];
    const blogs = owner ? (tiles[owner] ?? 0) : 0;
    if (blogs > 1) {
      out.push({
        kind: "count",
        id: tile.countedBy,
        label: "How many",
        value: tiles[tile.countedBy] ?? 1,
        min: 1,
        max: blogs,
      });
    }
  }
  return out;
}

function tileRow(result: Quote, tile: Tile): Row {
  const tiles = result.selection.tiles;
  const qty = tiles[tile.id];
  const on = qty !== undefined;
  const owner = Object.entries(partsOf).find(([, parts]) => parts.includes(tile.id))?.[0];
  const required = owner !== undefined && requiredPartsOf(owner).includes(tile.id);
  const parts = (partsOf[tile.id] ?? [])
    .filter((id) => id !== "catalogue-custom")
    .map((id) => tileRow(result, getTile(id)));
  /* Its own hours, its count's, and its parts' (the Blog's templates) */
  const ids = [tile.id, ...(partsOf[tile.id] ?? [])].flatMap((id) => {
    const counter = getTile(id).countedBy;
    return counter ? [id, counter] : [id];
  });
  const split = on ? splitOf(result, ...ids) : noHours();
  return {
    id: tile.id,
    label: rowLabel(tile),
    note: noteFor(result, tile, qty),
    hours: total(split),
    split,
    kind: tile.bucket === "implementation" ? "build" : tile.bucket,
    on,
    switchable: !isAlwaysOn(tile.id) && !required,
    disabled: !!tile.disabled || isBlocked(tiles, tile.id),
    tags: tags(result, tile, qty),
    controls: on ? controlsFor(result, tile, qty) : [],
    parts: on ? parts.map((part) => cued(result, part)) : parts,
    add: null,
  };
}

/** The Product catalogue: its source, the source's option, and its parts. */
function catalogueRow(result: Quote): Row {
  const tiles = result.selection.tiles;
  const source = sourceIn(tiles);
  const sources = catalogueSources();
  const tile = getTile(source ?? catalogueId);
  const qty = source ? tiles[source] : undefined;
  const controls: Control[] = [];
  if (source && sources.length > 1) {
    controls.push({
      kind: "choice",
      id: "source",
      label: "Source",
      value: source,
      options: sources.map((item) => ({
        value: item.id,
        label: item.source ?? item.label,
        ...(item.disabled ? { disabled: true } : {}),
      })),
    });
  }
  /* The source option, named as the estimator names it */
  if (source && qty !== undefined) {
    controls.push(
      ...controlsFor(result, tile, qty).map((control) =>
        control.kind === "choice" ? { ...control, label: "Complexity" } : control,
      ),
    );
  }
  /* The Custom option's hours: an hours field of the catalogue's own */
  if (tiles["catalogue-custom"] !== undefined) {
    controls.push(...controlsFor(result, getTile("catalogue-custom"), tiles["catalogue-custom"]));
  }
  const parts = (partsOf[catalogueId] ?? [])
    .filter((id) => id !== "catalogue-custom")
    .map((id) => tileRow(result, getTile(id)));
  const split = source
    ? splitOf(result, source, "catalogue-custom", ...(partsOf[catalogueId] ?? []))
    : noHours();
  return {
    id: catalogueId,
    label: placeName.catalogue,
    note: noteFor(result, tile, qty),
    hours: total(split),
    split,
    kind: "build",
    on: source !== undefined,
    switchable: true,
    disabled: !sources.some((item) => !item.disabled),
    tags: tags(result, tile, qty),
    controls,
    parts: source ? parts.map((part) => cued(result, part)) : [],
    add: null,
  };
}

/** A part of a row that is on, such as Related products: while it is off, what ticking it would
    add, as the estimator shows it beside the part. */
function cued(result: Quote, part: Row): Row {
  if (part.on || !part.switchable || part.disabled || getTile(part.id).hourInput) return part;
  return { ...part, add: addCue(result, part.id) };
}

/* ---------- The estimator's parts ---------- */

/** Design: the choice, and only extra feedback rounds and variants add hours here. Every other
    design hour sits with its item. */
function designPart(result: Quote): DesignPart {
  const tiles = result.selection.tiles;
  const chosen = designOf(result.selection);
  const options: ChoiceOption[] = designChoices.map((choice) => ({
    value: choice.id,
    label: choice.label,
  }));
  /* As the estimator shows them: only the ones past the included, from 0, and their design hours */
  const extra = (tile: Tile, label: string, lineId: string, note: string): Row => {
    const row = tileRow(result, tile);
    const split = { ...noHours(), design: lineHours(result, lineId) };
    return {
      ...row,
      label,
      note,
      hours: split.design,
      split,
      kind: "design",
      switchable: false,
      controls: row.controls.map((control) =>
        control.kind === "stepper" ? { ...control, label, from: tile.includedInBase } : control,
      ),
    };
  };
  const rows: Row[] = [];
  if (chosen.feedbackId && tiles[chosen.feedbackId] !== undefined) {
    const feedback = getTile(chosen.feedbackId);
    rows.push(
      extra(feedback, "Extra feedback", chosen.feedbackId, noteFor(result, feedback, undefined)),
    );
  }
  if (chosen.kind === "ai") {
    const variants = getTile(chosen.id);
    rows.push(
      extra(
        variants,
        "Extra variants",
        madeLineIds.variants,
        `${variants.includedInBase} included, then ${hoursLabel(aiVariantCost(result))} each`,
      ),
    );
  }
  /* What each design would come to, so the card can show it before the press */
  const totals = Object.fromEntries(
    designChoices.map((choice) => [
      choice.id,
      choice.id === chosen.id
        ? result.totalHours
        : quote(withDesign(result.selection, choice.id)).totalHours,
    ]),
  );
  return {
    choice: { kind: "choice", id: "design", label: "Design", value: chosen.id, options },
    totals,
    note: chosen.note,
    extra: rows.reduce((sum, row) => sum + row.split.design, 0),
    rows,
  };
}

/** Website pages: no hours, and Professional from its cap. */
function pagesRow(result: Quote): Row {
  const over = result.selection.websitePages > starterPageCap;
  const tier = pageEdition(result.selection.websitePages);
  return {
    id: "pages",
    label: "Website pages",
    /* As the estimator says it */
    note: `Adds no hours. ${starterPageCap}+ needs Professional`,
    hours: 0,
    split: noHours(),
    kind: "none",
    on: true,
    switchable: false,
    disabled: false,
    tags: tier ? [tier.edition === "enterprise" ? "Ent" : "Pro"] : [],
    controls: [
      {
        kind: "choice",
        id: "pages",
        label: "Website pages",
        value: over ? "over" : "under",
        options: [
          { value: "under", label: `Up to ${starterPageCap}` },
          { value: "over", label: `${starterPageCap}+` },
        ],
      },
    ],
    parts: [],
    add: null,
  };
}

/** Project management: its hours grow with the estimate, so it has no control. */
function managementRow(result: Quote): Row {
  const line = result.lines.find((item) => item.id === managementLineId);
  const split = { ...noHours(), project: line?.openHours ?? 0 };
  return {
    id: managementLineId,
    label: "Project management",
    note: line?.mode ?? "",
    hours: split.project,
    split,
    kind: "project",
    on: true,
    switchable: false,
    disabled: false,
    tags: [],
    controls: [],
    parts: [],
    add: null,
  };
}

/** Site basics: the rows the estimator lists, then its two folds, always in. Its head: Project,
    Design and Build, Languages' hours in Build. */
function basicsPart(result: Quote): BasicsPart {
  const rows = ["templates", "sections", "menu", "languages"].map((id) =>
    tileRow(result, getTile(id)),
  );
  const projects = projectIds();
  const folds: Fold[] = [
    {
      id: "fixed",
      title: "Header, footer and launch",
      note: "Always in: on every page, and the go-live",
      sums: { ...noHours(), design: designFor(result, ...fixedIds), build: fixedHours(result) },
      rows: fixedIds.map((id) => tileRow(result, getTile(id))),
    },
    {
      id: "project",
      title: projectName,
      note: "Always in: kick-off, training, project management",
      sums: {
        ...noHours(),
        project: projects.reduce((sum, id) => sum + lineHours(result, id), 0),
      },
      rows: [
        ...projects
          .filter((id) => id !== managementLineId)
          .map((id) => tileRow(result, getTile(id))),
        managementRow(result),
      ],
    },
  ];
  return {
    sums: {
      ...noHours(),
      project: stepHours(result, "basics", "project"),
      design: designFor(result, ...basicsTileIds),
      build: stepHours(result, "basics", "implementation") + stepHours(result, "languages"),
    },
    rows: [...rows, pagesRow(result)],
    folds,
  };
}

/** Features in the estimate: the items in it, in the shelf's order. Its head: Content, Design,
    Build, and Project when some. */
function featuresPart(result: Quote): FeaturesPart {
  const tiles = result.selection.tiles;
  const on = laneIds.filter((id) => isIn(tiles, id));
  return {
    count: on.length,
    of: laneIds.length,
    sums: {
      content: stepHours(result, "content"),
      design: designFor(result, ...laneIds, ...partIds),
      build: stepHours(result, "addons", "implementation"),
      project: stepHours(result, "addons", "project"),
    },
    rows: on.map((id) =>
      id === catalogueId ? catalogueRow(result) : tileRow(result, getTile(id)),
    ),
  };
}

const shelfGroups = [
  ["Any package", "Any package"],
  ["Needs Growth", "Growth"],
  ["Needs Platform", "Platform"],
] as const;

/** Not in the estimate: the estimator's shelf, in its groups. What is in development sits at the
    end of its group, and cannot be added. */
function shelfPart(result: Quote): ShelfPart {
  const tiles = result.selection.tiles;
  const off = laneIds.filter((id) => !isIn(tiles, id));
  const shelfRow = (id: string): ShelfRow => {
    const tile = getTile(id);
    const blocked = blockedShelfIds.includes(id);
    const mark = tierMark(tile);
    return {
      id,
      label: rowLabel(tile),
      note: tileNote(tile, choiceOf(result.selection)),
      tags: [...(mark ? [mark] : []), ...(blocked ? ["In development"] : [])],
      add: blocked || tile.hourInput ? null : addCue(result, id),
      blocked,
    };
  };
  const groups = shelfGroups
    .map(([rule, title]) => ({
      title,
      rows: [
        ...off.filter((id) => shelfGroupOf(id) === rule),
        ...blockedShelfIds.filter((id) => shelfGroupOf(id) === rule),
      ].map(shelfRow),
    }))
    .filter((group) => group.rows.length > 0);
  return { count: off.length, groups };
}

/* ---------- The view ---------- */

/** Items in the estimate whose hours are entered, still at 0: the estimator asks for them before
    Copy hours, and the card before a save. */
function missingEntries(result: Quote): string[] {
  const tiles = result.selection.tiles;
  return Object.keys(tiles)
    .map((id) => getTile(id))
    .filter(
      (tile) =>
        tile.hourInput &&
        !tile.designOf &&
        !tiles[tile.id] &&
        !(tile.designInput && tiles[tile.designInput]),
    )
    .map((tile) => (tile.id === "catalogue-custom" ? "Product catalogue (Custom)" : tile.label));
}

function curve(result: Quote): EstimateView["curve"] {
  if (choiceOf(result.selection) !== "ai") return null;
  const bands = aiDiscountBands();
  const last = bands.at(-1)?.from ?? 100;
  const end = Math.max(last * 2, Math.ceil((result.hours * 1.25) / 10) * 10, 50);
  const points: { hours: number; percent: number }[] = [];
  /* discountShare is each band's percent of the hours in it, added up: over the hours, the share */
  for (let hours = 10; hours <= end; hours += 10) {
    points.push({ hours, percent: Math.round((discountShare(hours, bands) / hours) * 10) / 10 });
  }
  return points;
}

export function estimateView(code: string): EstimateView {
  const result = quote(selectionOf(code));
  const summary = hoursSummary(result);
  const finalCode = encodeSelection(result.selection);
  return {
    code: finalCode,
    link: linkFor(finalCode),
    hours: result.hours,
    totalHours: result.totalHours,
    discount: result.discount,
    packageLabel: result.label,
    edition: `Content Hub ${editionLabel[result.edition]}`,
    packageReasons: result.packageReasons,
    editionReasons: result.editionReasons,
    totals: {
      design: result.designHours,
      build: result.implementationHours,
      content: result.contentHours,
      project: result.projectHours,
    },
    design: designPart(result),
    basics: basicsPart(result),
    features: featuresPart(result),
    shelf: shelfPart(result),
    breakdown: {
      title: summary.title,
      groups: summary.groups.map((group) => ({
        heading: group.heading,
        hours: hoursLabel(group.hours),
        lines: group.lines.map((line) => ({
          name: line.name,
          hours:
            line.hours === null
              ? ""
              : line.hours === "included"
                ? "included"
                : hoursLabel(line.hours),
        })),
      })),
      discount: summary.discount
        ? { name: summary.discount.name, hours: minusHours(summary.discount.hours) }
        : null,
      total: hoursLabel(summary.total),
    },
    missing: missingEntries(result),
    curve: curve(result),
  };
}

/* ---------- The quote ---------- */

const groupLabels: readonly string[] = breakdownGroups.map((group) => group.label);
const includedMark = ", included";

/** A quote line's group and its name without it, read from the name the quote gives it. */
function placeOf(name: string): Pick<PreviewLine, "group" | "short" | "included"> {
  const at = name.indexOf(" · ");
  const head = at > 0 ? name.slice(0, at) : name;
  if (!groupLabels.includes(head)) return { group: "", short: name, included: false };
  const rest = at > 0 ? name.slice(at + 3) : name;
  const included = rest.endsWith(includedMark);
  return {
    group: head,
    short: included ? rest.slice(0, -includedMark.length) : rest,
    included,
  };
}

/** The quote's lines for this estimate at the deal's rate and extra discount, before it is made. */
export function previewQuote(
  code: string,
  rate: number | null,
  extraPercent: number | null,
  dealName: string,
  dealLines: readonly DealLine[] = [],
  ownIds: string | null = null,
): QuotePreview {
  const lines = estimateLines({ link: code, rate, extraPercent, dealName, today: new Date() });
  if (!lines.ok) return { ok: false, problem: lines.problem };
  const ours = (line: QuoteLine): PreviewLine => ({
    ...line,
    ...placeOf(line.name),
    discountAmount: 0,
    amount: lineCents(line) / 100,
    byHand: false,
  });
  const added = addedLines(dealLines, ownIds).map(addedLine);
  const byHand = added.map(({ id: _id, ...line }): PreviewLine => ({
    ...line,
    group: "",
    short: line.name,
    included: false,
    amount: lineCents(line) / 100,
    byHand: true,
  }));
  /* The quote's order: the estimate, its discount note, the lines people added, then what
     HubSpot costs */
  const addedTotal = linesTotal(added);
  return {
    ok: true,
    title: lines.title,
    lines: [
      ...lines.lines.map(ours),
      ...(lines.discountNote ? [ours(lines.discountNote)] : []),
      ...byHand,
      ...lines.editionNotes.map(ours),
    ],
    estimateTotal: lines.total,
    addedTotal,
    total: Math.round((lines.total + addedTotal) * 100) / 100,
    aiPercent: lines.aiPercent,
    extraPercent: lines.extraPercent,
  };
}

/** The deal's last save or quote, from its status sentence and its last draft quote. */
export function quoteState(
  status: string | null | undefined,
  quoteId: string | null | undefined,
): QuoteState | null {
  if (!status) return null;
  const { when, what } = statusParts(status);
  const state = (tone: QuoteState["tone"], title: string, short: string): QuoteState => ({
    tone,
    title,
    detail: status,
    short,
  });
  /* Before the sentence lost the quote ID: "Draft quote 123 made" */
  if (status.startsWith(statusStarts.quoted) || /^Draft quote \d+ made /.test(status)) {
    return state("success", "Draft quote ready", when ?? what);
  }
  if (status.startsWith(statusStarts.notDone)) return state("error", "Not done", what);
  if (status.startsWith(statusStarts.saved)) {
    const saved = when ? `Estimate saved ${when}` : what;
    return quoteId
      ? state("warning", "Quote older than the estimate", saved)
      : state("default", "No quote yet", saved);
  }
  return state("default", "Status", status);
}

/** A status sentence, "<start> 1 Dec 2026, 15:10 UTC: <what>", as its time and its what. */
function statusParts(status: string): { when: string | null; what: string } {
  return {
    when: /\d{1,2} [A-Z][a-z]+ \d{4}, \d{2}:\d{2} UTC/.exec(status)?.[0] ?? null,
    what: status.split(/ UTC: /)[1] ?? status,
  };
}

/** What the three step boxes say: the deal's estimate and draft quote, against the estimate on
    screen. The deal keeps only its last action's sentence, so the save's time shows only while
    that action was a save. A quote is made from the estimate on the deal, so it waits for the
    save, and changes on screen don't make it out of date; a new rate, extra discount or deal
    line does, as the deal then gives another total than the quote got. */
export function stepStates(input: {
  status: string | null | undefined;
  quoteId: string | null | undefined;
  /** The hours of the estimate saved on the deal; null when it has none. */
  savedHours: number | null;
  /** The estimate on screen is not the saved one. */
  changed: boolean;
  /** The card saves the estimate itself (the built-in card). Card A's estimator window saves it,
      so there the estimate is the step to do while nothing is saved. */
  savesHere: boolean;
  /** The quote's total that the estimate on the deal gives now, at the deal's rate, extra discount
      and lines (box 3's); null while it is unknown. */
  dealTotal?: number | null;
}): Steps {
  const { status, quoteId, savedHours, changed, savesHere, dealTotal = null } = input;
  const last = status ? statusParts(status) : { when: null, what: "" };
  const savedLast = !!status?.startsWith(statusStarts.saved);
  const quoted =
    !!status && (status.startsWith(statusStarts.quoted) || /^Draft quote \d+ made /.test(status));
  /* The quote's sentence ends with the total the quote got, "…, 19,080.00 EUR.": another total
     now means that someone changed the rate, the extra discount or the deal's lines since */
  const madeTotal = quoted ? quotedTotal(status ?? "") : null;
  const compared = madeTotal !== null && dealTotal !== null;
  const quoteDiffers = compared && Math.abs(madeTotal - dealTotal) >= 0.005;

  /* When the deal's estimate was saved: the day under the hours, the time on hover. The deal keeps
     only its last action's sentence: the save's own time is known only when the save was the last
     action. A quote is made from the estimate on the deal, so it was there by then; once someone
     deleted that quote, nothing says when. After a save, the hover is the save's own sentence;
     after a quote, only when the estimate was saved: the quote's lines and total are box 3's */
  const day = last.when?.split(",")[0] ?? null;
  const known = !!status && !!day && (savedLast || (quoted && !!quoteId));
  const note = !known
    ? "Saved earlier"
    : savedLast
      ? `Saved ${day}`
      : `Used in the draft quote, ${day}`;
  const more = !known ? null : savedLast ? status : `Saved with the draft quote, ${last.when}.`;
  const save: Steps["save"] =
    savedHours === null
      ? {
          tone: "warning",
          title: "Not saved yet",
          why: null,
          note: "Nothing saved yet",
          more: null,
        }
      : {
          ...(changed
            ? { tone: "warning" as const, title: "Unsaved changes", why: null }
            : { tone: "success" as const, title: "Saved", why: null }),
          note,
          more,
        };

  /* Saved since the last quote: the quote has an earlier estimate. Changes on screen alone leave
     the quote as the deal's estimate */
  const failed = !!status?.startsWith(statusStarts.notDone);
  const quoteStep: StepState = failed
    ? { tone: "error", title: "Not done", why: status ?? null }
    : !quoteId
      ? { tone: "default", title: "No quote yet", why: null }
      : savedLast
        ? {
            tone: "warning",
            title: "Out of date",
            why: "Made from an earlier estimate. Create quote makes a new draft quote, and deletes this one if it is still a draft. A quote you sent stays.",
          }
        : quoteDiffers
          ? {
              tone: "warning",
              title: "Out of date",
              why: "The rate, the extra discount or the deal's lines changed since the quote. Create quote makes a new draft quote, and deletes this one if it is still a draft. A quote you sent stays.",
            }
          : quoted && changed
            ? {
                tone: "success",
                title: "Matches the deal",
                why: "Made from the estimate on the deal. Save your changes first, then Create quote makes a new one.",
              }
            : quoted
              ? { tone: "success", title: "Draft quote ready", why: status }
              : { tone: "default", title: "Draft quote", why: status ?? null };

  /* The built-in card always has an estimate on screen, so its step 1 is done; card A has one only
     once it is saved. The quote is next once the deal has the estimate on screen, and done while
     the quote has the deal's estimate */
  const saveMark: Mark = savedHours !== null && !changed ? "done" : savesHere ? "next" : "wait";
  const marks: Steps["marks"] = {
    estimate: savedHours === null && !savesHere ? "next" : "done",
    save: saveMark,
    quote:
      saveMark !== "done"
        ? "wait"
        : failed || !quoteId || savedLast || quoteDiffers
          ? "next"
          : "done",
  };
  return { save, quote: quoteStep, marks, quoteSame: compared && !quoteDiffers };
}

/** The total in a quote's status sentence, "Draft quote made …: 30 lines, …, 19,080.00 EUR."; null
    when the sentence has none. */
export function quotedTotal(status: string): number | null {
  const found = /: \d+ lines(?:, [^,]*)?, ([\d,]+\.\d{2})(?: [A-Z]{3})?\./.exec(status);
  return found?.[1] ? Number(found[1].replaceAll(",", "")) : null;
}
