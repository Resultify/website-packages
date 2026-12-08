/* What both cards share: the call to the app's function, the deal and its line items, the result
   of the last action, hours by kind, the hours breakdown, the quote's preview with the deal's rate
   and extra discount, the top (the hours by kind and the work's three boxes), and the setup. */
import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  Alert,
  AutoGrid,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Icon,
  Inline,
  Link,
  List,
  StatusTag,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  Text,
  Tile,
  Tooltip,
  hubspot,
} from "@hubspot/ui-extensions";
import type { ExtensionPointApiActions } from "@hubspot/ui-extensions";
import {
  CrmPropertyList,
  useRecordAssociationsCurrent,
  useRecordPropertiesCurrent,
} from "@hubspot/ui-extensions/crm";
import {
  type DealLine,
  dealProps,
  type EstimateView,
  lineItemProps,
  type Mark,
  previewQuote,
  type PreviewLine,
  type Split,
  type Steps,
  type StepState,
} from "./generated/engine.js";

/** What the app's function answers (src/hubspot/actions.ts). */
export type ActionResult = {
  ok: boolean;
  message: string;
  setupNeeded?: boolean;
  formId?: string;
  link?: string;
  quoteId?: string;
  report?: string[];
  /** Not an error: nothing happened, such as a window closed without a save. */
  quiet?: boolean;
  /** The account's own currency, such as "USD". */
  currency?: string;
};

/** Runs an action of the app's function. Never throws: a failure is a result too. */
export async function callFunction(parameters: Record<string, string>): Promise<ActionResult> {
  try {
    const answer: unknown = await hubspot.serverless("estimate_actions", { parameters });
    /* The function returns { statusCode, body }: HubSpot may hand over either */
    const body =
      answer !== null && typeof answer === "object" && "body" in answer
        ? (answer as { body: unknown }).body
        : answer;
    if (body !== null && typeof body === "object" && "ok" in body) return body as ActionResult;
    return { ok: false, message: "The app's function gave no answer." };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : String(error) };
  }
}

export type Actions = ExtensionPointApiActions<"crm.record.tab">;

export const dealPropNames = ["dealname", "deal_currency_code", ...Object.values(dealProps)];

/* What people change elsewhere on the deal's page that the cards show: the rate and the extra
   discount, and the line items, which change the deal's amount and line count */
const watchedProps = [dealProps.rate, dealProps.extra, "amount", "hs_num_of_associated_line_items"];

/** The deal's own and the app's properties, its line items and its quotes. Read again after each
    action, and when someone changes them elsewhere on the deal's page. */
export function useDeal(actions: Actions) {
  const record = useRecordPropertiesCurrent({ properties: dealPropNames });
  const items = useRecordAssociationsCurrent({
    toObjectType: "0-8",
    properties: lineItemProps,
    pageSize: 100,
  });
  /* The deal keeps the ID of the app's last draft quote, also after someone deletes that quote:
     only a quote the deal still has counts */
  const quotes = useRecordAssociationsCurrent({
    toObjectType: "0-14",
    properties: ["hs_status"],
    pageSize: 100,
  });
  const refetch = async () => {
    await Promise.all([record.refetch(), items.refetch(), quotes.refetch()]);
  };
  const latest = useRef(refetch);
  latest.current = refetch;
  /* Once: HubSpot has no way to take a listener back */
  const listening = useRef(false);
  useEffect(() => {
    if (listening.current) return;
    listening.current = true;
    actions.onCrmPropertiesUpdate(watchedProps, () => void latest.current());
  }, [actions]);
  /* A deal with no currency of its own has the account's, and so does its quote: ask the function
     for it once */
  const own = record.properties.deal_currency_code || null;
  const [accountCurrency, setAccountCurrency] = useState<string | null>(null);
  const asked = useRef(false);
  useEffect(() => {
    if (record.isLoading || own || asked.current) return;
    asked.current = true;
    void callFunction({ action: "currency" }).then((answer) => {
      if (answer.ok && answer.currency) setAccountCurrency(answer.currency);
    });
  }, [record.isLoading, own]);
  const lines: DealLine[] = items.results.map((item) => ({
    id: String(item.toObjectId),
    properties: item.properties,
  }));
  const savedQuote = record.properties[dealProps.quoteId] || null;
  /* While the quotes load, or past the first 100, the deal's word stands */
  const quoteId =
    savedQuote &&
    (quotes.isLoading ||
      quotes.pagination.hasNextPage ||
      quotes.results.some((quote) => String(quote.toObjectId) === savedQuote))
      ? savedQuote
      : null;
  return {
    properties: record.properties,
    /** The app's last draft quote, while the deal still has it; null when it has none. */
    quoteId,
    /** The deal's currency, or the account's when the deal has none; null until known. */
    currency: own ?? accountCurrency,
    isLoading: record.isLoading,
    lines,
    linesLoading: items.isLoading,
    /** More than 100 line items: the preview shows the first 100. */
    moreLines: items.pagination.hasNextPage,
    refetch,
  };
}

export type Deal = ReturnType<typeof useDeal>;

export function number(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/** "6,839.00 USD"; with cents false, "6,839 USD", for a narrow box. */
export function money(value: number, currency: string | null | undefined, cents = true): string {
  const digits = cents ? 2 : 0;
  const amount = value.toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  /* A no-break space: in a narrow column, "6,839.00 USD" stays on one line */
  return currency ? `${amount} ${currency}` : amount;
}

export const hoursText = (hours: number) => `${Math.round(hours * 100) / 100}h`;

/** The deal's quote preview, with its rate, extra discount and the lines added by hand. */
export function dealPreview(code: string, deal: Deal) {
  const props = deal.properties;
  return previewQuote(
    code,
    number(props[dealProps.rate]),
    number(props[dealProps.extra]),
    props.dealname ?? "",
    deal.lines,
    props[dealProps.lineIds] ?? null,
  );
}

/** The quote's total that an estimate gives at the deal's rate, extra discount and lines; null
    while the deal's lines load, past its first 100 lines, or when it can't be priced. */
export function dealTotal(estimate: EstimateView | null, deal: Deal): number | null {
  if (!estimate || deal.linesLoading || deal.moreLines) return null;
  const preview = dealPreview(estimate.code, deal);
  return preview.ok ? preview.total : null;
}

/** A new session for the estimator window: the save it sends carries it back. */
export function newSession(): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  return `s-${random}`;
}

/** The last action's result: green when done, red when not, with the setup's report. */
export function ResultAlert({ result }: { result: ActionResult | null }) {
  if (!result) return null;
  return (
    <Alert
      title={result.ok ? "Done" : result.quiet ? "Nothing saved" : "Not done"}
      variant={result.ok ? "success" : result.quiet ? "info" : "danger"}
    >
      {result.message}
      {result.report && result.report.length > 0 ? (
        <List variant="unordered">
          {result.report.map((line) => (
            <Text key={line}>{line}</Text>
          ))}
        </List>
      ) : null}
    </Alert>
  );
}

/** The deal's Hourly rate and Extra discount %: people type them here, HubSpot saves them. */
export function DealInputs() {
  return <CrmPropertyList properties={[dealProps.rate, dealProps.extra]} direction="row" />;
}

/* ---------- Hours by kind ----------
   As the estimator shows them: Design over Build in one narrow column, or one kind alone. A card
   can't colour text, so each figure is a status tag, and its dot says the kind. */

export type HoursKind = "design" | "build" | "content" | "project";

/** The kinds in the order the estimator's total lists them. */
export const hoursKinds = ["design", "build", "content", "project"] as const;

const kindVariant = {
  design: "warning",
  build: "default",
  content: "success",
  project: "info",
} as const;

export const kindName: Record<HoursKind, string> = {
  design: "Design",
  build: "Build",
  content: "Content",
  project: "Project",
};

/** One figure, with its kind's dot. */
export function Figure({ kind, text }: { kind: HoursKind; text: string }) {
  return <StatusTag variant={kindVariant[kind]}>{text}</StatusTag>;
}

/** A row's hours: Design over Build, or its one kind. `plus`: what adding it would add.
    `align`: where Design and Build line up, at their end or at their dots. */
export function Hours({
  split,
  kind,
  plus = false,
  align = "end",
}: {
  split: Split;
  kind: HoursKind | "none";
  plus?: boolean;
  align?: "start" | "end";
}) {
  const text = (hours: number) => `${plus ? "+" : ""}${hoursText(hours)}`;
  if (kind === "none") return null;
  if (kind === "design") {
    return split.design > 0 ? <Figure kind="design" text={text(split.design)} /> : null;
  }
  if (kind !== "build") return <Figure kind={kind} text={text(split[kind])} />;
  /* What adding it would add leaves out a kind it adds nothing to, as the estimator does */
  return (
    <Flex direction="column" align={align} gap="flush">
      {split.design > 0 ? <Figure kind="design" text={text(split.design)} /> : null}
      {!plus || split.build > 0 ? <Figure kind="build" text={text(split.build)} /> : null}
    </Flex>
  );
}

/** "Project 16h · Design 18h · Build 26h": a head's sums, in the estimator's order for it. */
export function sumsText(sums: Split, kinds: readonly HoursKind[]): string {
  return kinds.map((kind) => `${kindName[kind]} ${hoursText(sums[kind])}`).join(" · ");
}

/** Hours by kind, such as the estimate's before the AI discount, as the estimator's total lists
    them. A kind with no hours stays out. */
export function HoursLegend({ totals }: { totals: Split }) {
  return (
    <Inline gap="md" align="center">
      {hoursKinds
        .filter((kind) => totals[kind] > 0)
        .map((kind) => (
          <Figure key={kind} kind={kind} text={`${kindName[kind]} ${hoursText(totals[kind])}`} />
        ))}
    </Inline>
  );
}

/* ---------- The hours breakdown ---------- */

const groupKind = (heading: string): HoursKind => {
  const name = heading.toLowerCase();
  if (name.startsWith("design")) return "design";
  if (name.startsWith("content")) return "content";
  if (name.startsWith("project")) return "project";
  return "build";
};

/* A group's lines start under its heading's name, after the dot. A cell has no padding of its
   own to set, so the indent is an em space and a quarter em space, which HTML keeps at the start
   of a line, where it drops ordinary spaces */
const lineIndent = "  ";

/** The estimate's hours, line by line, as the estimator's Hours breakdown. */
export function Breakdown({ view }: { view: EstimateView }) {
  const { breakdown } = view;
  /* Inline: a Text on its own is a paragraph, and its bottom margin makes a table row taller */
  const bold = (text: string) => (
    <Text inline format={{ fontWeight: "bold" }}>
      {text}
    </Text>
  );
  return (
    <Box>
      <Text format={{ fontWeight: "bold" }}>{breakdown.title}</Text>
      <Table bordered={false} density="condensed">
        <TableBody>
          {breakdown.groups.flatMap((group) => [
            <TableRow key={group.heading}>
              <TableCell>
                <Figure kind={groupKind(group.heading)} text={group.heading} />
              </TableCell>
              <TableCell align="right" width="min">
                {bold(group.hours)}
              </TableCell>
            </TableRow>,
            ...group.lines.map((line) => (
              <TableRow key={`${group.heading} ${line.name}`}>
                <TableCell>{`${lineIndent}${line.name}`}</TableCell>
                <TableCell align="right" width="min">
                  {line.hours === "included" ? (
                    <Text inline variant="microcopy">
                      included
                    </Text>
                  ) : (
                    line.hours
                  )}
                </TableCell>
              </TableRow>
            )),
          ])}
          {breakdown.discount ? (
            <>
              <TableRow>
                <TableCell>Before the AI discount</TableCell>
                <TableCell align="right" width="min">
                  {hoursText(view.hours)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>{breakdown.discount.name}</TableCell>
                <TableCell align="right" width="min">
                  {breakdown.discount.hours}
                </TableCell>
              </TableRow>
            </>
          ) : null}
          <TableRow>
            <TableCell>{bold("Total")}</TableCell>
            <TableCell align="right" width="min">
              {bold(breakdown.total)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Box>
  );
}

/* ---------- The quote's preview ---------- */

/* Each Text in a table cell is inline: as a paragraph, its bottom margin makes the row taller and
   lifts the text off the row's middle */
const TotalRow = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
  <TableRow>
    <TableCell colSpan={4}>
      {bold ? (
        <Text inline format={{ fontWeight: "bold" }}>
          {label}
        </Text>
      ) : (
        label
      )}
    </TableCell>
    <TableCell align="right">
      {bold ? (
        <Text inline format={{ fontWeight: "bold" }}>
          {value}
        </Text>
      ) : (
        value
      )}
    </TableCell>
  </TableRow>
);

/** The preview's rows: a heading where a group starts, notes across the table, lines with their
    figures right-aligned. */
function previewRows(lines: readonly PreviewLine[]) {
  const rows: JSX.Element[] = [];
  let group = "";
  let byHand = false;
  lines.forEach((line, index) => {
    const key = `${index} ${line.name}`;
    const heading = line.byHand ? "Added to the deal by hand" : line.group;
    if (heading && heading !== group && !(line.byHand && byHand)) {
      rows.push(
        <TableRow key={`${key} head`}>
          <TableCell colSpan={5}>
            <Text
              inline
              format={{ fontWeight: "bold", textTransform: "uppercase" }}
              variant="microcopy"
            >
              {heading}
            </Text>
          </TableCell>
        </TableRow>,
      );
    }
    group = heading;
    byHand = line.byHand;
    const note = !line.byHand && !line.included && line.price === 0;
    if (note) {
      rows.push(
        <TableRow key={key}>
          <TableCell colSpan={5}>
            <Text inline variant="microcopy">
              {line.short}
            </Text>
          </TableCell>
        </TableRow>,
      );
      return;
    }
    rows.push(
      <TableRow key={key}>
        <TableCell>{line.short}</TableCell>
        <TableCell align="right" width="min">
          {line.included ? "" : String(line.quantity)}
        </TableCell>
        <TableCell align="right" width="min">
          {line.included ? "" : money(line.price, null)}
        </TableCell>
        <TableCell align="right" width="min">
          {line.discountPercent
            ? `${line.discountPercent}%`
            : line.discountAmount
              ? `${money(line.discountAmount, null)} each`
              : ""}
        </TableCell>
        <TableCell align="right" width="min">
          {line.included ? (
            <Text inline variant="microcopy">
              included
            </Text>
          ) : (
            money(line.amount, null)
          )}
        </TableCell>
      </TableRow>,
    );
  });
  return rows;
}

/** The deal's rate and extra discount, and the draft quote's lines before it is made: the
    estimate's by group, then the ones people added to the deal, as the quote will list them. */
/** The quote's preview, from the estimate it is given. `unsaved`: the built-in card gives the
    estimate on screen, which Create quote doesn't use until it is saved; the tab says so. */
export function QuoteTab({
  code,
  deal,
  unsaved = false,
}: {
  code: string;
  deal: Deal;
  unsaved?: boolean;
}) {
  const currency = deal.currency;
  const [refreshing, setRefreshing] = useState(false);
  const preview = dealPreview(code, deal);
  const byHand = preview.ok ? preview.lines.filter((line) => line.byHand).length : 0;
  return (
    <Flex direction="column" gap="sm">
      {unsaved ? (
        <Text>
          The estimate on screen, not saved yet. Create quote uses the estimate on the deal: save
          first.
        </Text>
      ) : null}
      <DealInputs />
      {!preview.ok ? (
        <Alert title="No quote yet" variant="info">
          {preview.problem}
        </Alert>
      ) : (
        <>
          <Flex direction="row" justify="between" align="center" gap="sm" wrap="wrap">
            <Box>
              <Text format={{ fontWeight: "bold" }}>{preview.title}</Text>
              <Text variant="microcopy">
                The draft quote's lines, before it is made.{" "}
                {deal.linesLoading
                  ? "Reading the deal's line items…"
                  : byHand === 1
                    ? "1 line added to the deal by hand goes in as it is."
                    : byHand > 1
                      ? `${byHand} lines added to the deal by hand go in as they are.`
                      : "No lines added to the deal by hand."}
                {deal.moreLines
                  ? " The deal has over 100 line items: this shows the first 100."
                  : ""}
              </Text>
            </Box>
            <Button
              size="xs"
              variant="secondary"
              disabled={refreshing}
              onClick={async () => {
                setRefreshing(true);
                await deal.refetch();
                setRefreshing(false);
              }}
            >
              {refreshing ? "Reading…" : "Read the deal again"}
            </Button>
          </Flex>
          <Table bordered={false} density="condensed">
            <TableHead>
              <TableRow>
                <TableHeader>Line</TableHeader>
                <TableHeader align="right" width="min">
                  Qty
                </TableHeader>
                <TableHeader align="right" width="min">
                  Price
                </TableHeader>
                <TableHeader align="right" width="min">
                  Discount
                </TableHeader>
                <TableHeader align="right" width="min">
                  Amount
                </TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {previewRows(preview.lines)}
              {byHand > 0 ? (
                <>
                  <TotalRow label="The estimate" value={money(preview.estimateTotal, null)} />
                  <TotalRow label="Added by hand" value={money(preview.addedTotal, null)} />
                </>
              ) : null}
              {/* The currency in the label: in the figure, it would widen the Amount column,
                  and the table would scroll in a card of 540px */}
              <TotalRow
                label={currency ? `Total (${currency})` : "Total"}
                value={money(preview.total, null)}
                bold
              />
            </TableBody>
          </Table>
        </>
      )}
    </Flex>
  );
}

/* ---------- Status and setup ---------- */

/** A message as a coloured tag: green done, yellow to do, red failed; why on hover. Dots are for
    kinds of hours only, so a message never looks like one. */
export function MessageTag({ state }: { state: StepState }) {
  return state.why ? (
    /* A Tooltip takes one child: one string */
    <Tag variant={state.tone} overlay={<Tooltip placement="bottom">{state.why}</Tooltip>}>
      {`${state.title} ⓘ`}
    </Tag>
  ) : (
    <Tag variant={state.tone}>{state.title}</Tag>
  );
}

/* ---------- The top of both cards: the hours by kind, and the work's three steps ---------- */

/** A step's box, in zones split by lines: its mark and name with a tag, its figure with one line
    under it, then its buttons. The same zones in all three boxes, so their lines meet. Every box
    has a tag, always under its name (box 1 the package): beside it, a short tag would fit in one
    box and a long one wrap in the next, and the first lines would not meet. A Tile's content
    can't fill the Tile's height, so the buttons follow the content, not the box's bottom. */
export function StepBox({
  step,
  title,
  mark,
  message,
  figure,
  buttons,
}: {
  step: number;
  title: string;
  mark: Mark;
  message?: ReactNode;
  figure: ReactNode;
  buttons: ReactNode;
}) {
  return (
    <Tile compact>
      <Flex direction="column" gap="md">
        <Flex direction="column" gap="sm">
          <Flex direction="column" gap="xs" align="start">
            <StepHead step={step} title={title} mark={mark} />
            {message}
          </Flex>
          <Divider size="extra-small" />
          {figure}
          <Divider size="extra-small" />
        </Flex>
        {buttons}
      </Flex>
    </Tile>
  );
}

/** The three step boxes, in equal columns of at least 180px, the room a box's widest button,
    tag and quote total need: three in a row from a card of 564px (a 1440px window gives 817px,
    536px with the right sidebar open), else two, and the third under the first. */
export function StepRow({ children }: { children: ReactNode }) {
  return (
    <AutoGrid columnWidth={180} flexible gap="sm">
      {children}
    </AutoGrid>
  );
}

/** "✓ 1. Estimate": the steps are done in this order, and the mark says which are done (a green
    circle with a tick), which is next (a filled circle) and which wait for an earlier one (an
    empty circle). Three circles of one size: HubSpot's "success" icon is a thin tick, lighter
    than the filled circle. */
function StepHead({ step, title, mark }: { step: number; title: string; mark: Mark }) {
  return (
    <Flex direction="row" gap="xs" align="center">
      {mark === "done" ? (
        <Icon name="checkCircle" color="success" size="sm" screenReaderText="Done:" />
      ) : mark === "next" ? (
        <Icon name="circleFilled" size="sm" screenReaderText="Next:" />
      ) : (
        <Icon name="circleHollow" size="sm" screenReaderText="Waiting:" />
      )}
      <Text inline format={{ fontWeight: "demibold" }}>{`${step}. ${title}`}</Text>
    </Flex>
  );
}

/** A total: its label, the figure, and its change since the save under it. Left-aligned as the
    rest of the box: HubSpot's Statistics centres its figures and adds space under them. */
export function Total({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children?: ReactNode;
}) {
  return (
    <Flex direction="column" gap="flush" align="start">
      <Text inline variant="microcopy">
        {label}
      </Text>
      <Heading inline>{value}</Heading>
      {children}
    </Flex>
  );
}

/** How far the estimate on screen is from the one saved on the deal, "170h less", always one
    line, so the box keeps its height: the text has about 118px in a card of 612px (a 1440px
    window with the right sidebar open), and "170h less than the deal" took two lines there. Box
    2 beside it shows the deal's hours. Text can't take a colour, an icon can: a yellow
    arrow while the change is not saved (yellow: something to do, as the "Unsaved changes" tag), a
    green tick when the deal has it. HubSpot's StatisticsTrend outside Statistics puts its arrow on
    a line of its own. */
export function SinceSave({
  change,
  text,
}: {
  change: number | null;
  text: (amount: number) => string;
}) {
  const rounded = change === null ? null : Math.round(change * 100) / 100;
  if (rounded === null) {
    return (
      <Text inline variant="microcopy">
        Not saved yet
      </Text>
    );
  }
  const icon =
    rounded === 0 ? (
      <Icon name="checkCircle" color="success" size="sm" screenReaderText="Saved:" />
    ) : (
      <UnsavedArrow up={rounded > 0} />
    );
  return (
    <Flex direction="row" gap="xs" align="center">
      {icon}
      <Text inline variant="microcopy">
        {rounded === 0
          ? "Same hours"
          : `${text(Math.abs(rounded))} ${rounded > 0 ? "more" : "less"}`}
      </Text>
    </Flex>
  );
}

/** A short note, at most two lines in a narrow box, such as "Used in the draft quote, 4 Dec 2026",
    and an ⓘ with the whole sentence on hover. A Text can't take a hover; a Link can, so the ⓘ is
    a link that goes nowhere. */
export function NoteMore({ note, more }: { note: string; more: string | null }) {
  return (
    <Text inline variant="microcopy">
      {note}
      {more ? " " : null}
      {more ? (
        <Link
          href=""
          preventDefault
          variant="dark"
          overlay={<Tooltip placement="bottom">{more}</Tooltip>}
        >
          ⓘ
        </Link>
      ) : null}
    </Text>
  );
}

/** A change the save doesn't have yet: a yellow arrow, up or down. */
function UnsavedArrow({ up }: { up: boolean }) {
  return (
    <Icon
      name={up ? "upCarat" : "downCarat"}
      color="warning"
      size="sm"
      screenReaderText={up ? "Up" : "Down"}
    />
  );
}

/** At the top, above the three steps, in a box as wide as the card: the estimate's hours by kind
    before the AI discount, then the AI discount, each with how far it moved since the save: the
    moves add up to the total's. No save to compare with (savedView null): no moves, as in card A,
    which shows only the saved estimate. Every kind shows, 0h too, so the strip keeps its place
    when a kind gets hours. Equal columns of at least 86px: five in a row from a card of 528px
    (a 1440px window with the right sidebar open gives 536px), else four or three, and the rest
    on a second row. Not cells as wide as their content: HubSpot's status tag says it needs 4px
    less than it draws, so a cell at that width cut the name short ("Desig"). */
export function KindStrip({
  view,
  savedView,
}: {
  view: EstimateView;
  savedView: EstimateView | null;
}) {
  const off = (of: EstimateView) => of.discount?.hours ?? 0;
  const cell = (key: string, name: ReactNode, hours: string, change: number | null) => (
    <Flex key={key} direction="column" gap="flush">
      {name}
      <Flex direction="row" align="center" gap="xs">
        <Text inline variant="microcopy">
          {hours}
        </Text>
        <Move change={change} />
      </Flex>
    </Flex>
  );
  return (
    <Tile compact>
      <AutoGrid columnWidth={86} flexible gap="sm">
        {hoursKinds.map((kind) =>
          cell(
            kind,
            <Figure kind={kind} text={kindName[kind]} />,
            hoursText(view.totals[kind]),
            savedView ? view.totals[kind] - savedView.totals[kind] : null,
          ),
        )}
        {cell(
          "discount",
          <Text inline variant="microcopy">
            {view.discount ? `AI discount, ${view.discount.percent}%` : "AI discount"}
          </Text>,
          view.discount ? `−${hoursText(view.discount.hours)}` : "0h",
          /* Less discount, more hours */
          savedView ? off(savedView) - off(view) : null,
        )}
      </AutoGrid>
    </Tile>
  );
}

/** One move since the save, after the hours: "+12h" or "−12h" in a yellow tag, as yellow means
    not saved yet in the whole card; a dash for none, nothing when nothing is saved. Signs, not
    the arrow: an icon inside a tag may not show. */
function Move({ change }: { change: number | null }) {
  if (change === null) return null;
  const rounded = Math.round(change * 100) / 100;
  if (rounded === 0) {
    return (
      <Text inline variant="microcopy">
        —
      </Text>
    );
  }
  return <Tag variant="warning">{`${rounded > 0 ? "+" : "−"}${hoursText(Math.abs(rounded))}`}</Tag>;
}

/** Step 3: the draft quote's state, the total that Create quote gives (the deal's estimate at the
    deal's rate and extra discount), and Create quote, with why it is greyed out beside it. Whole
    amounts: with cents, "14,920.00 USD" is wider than the box at 1440px; the Quote tab keeps the
    cents. */
export function QuoteStep({
  estimate,
  deal,
  state,
  mark,
  busy,
  disabled,
  why,
  onQuote,
}: {
  /** The estimate on the deal, which the quote is made from; null when the deal has none. */
  estimate: EstimateView | null;
  deal: Deal;
  state: Steps["quote"];
  mark: Mark;
  busy: boolean;
  disabled: boolean;
  /** Why Create quote is greyed out, such as "Save first"; null when it isn't. */
  why: string | null;
  onQuote: () => void;
}) {
  const props = deal.properties;
  const currency = deal.currency;
  const preview = estimate ? dealPreview(estimate.code, deal) : null;
  const rate = number(props[dealProps.rate]);
  const extra = number(props[dealProps.extra]);
  /* One short line under the total, as the other boxes' line under their hours, so the lines
     between the zones meet: "100 USD an hour", or "100 USD/h, 10% off" with an extra discount.
     That fits the narrowest box, 147px of text at 1440px with the record's sidebar open */
  const perHour = rate ? `${rate.toLocaleString("en-GB")}${currency ? ` ${currency}` : ""}` : null;
  const terms =
    perHour && extra
      ? `${perHour}/h, ${extra}% off`
      : perHour
        ? `${perHour} an hour`
        : extra
          ? `No rate yet, ${extra}% off`
          : "No rate yet";
  return (
    <StepBox
      step={3}
      title="Draft quote"
      mark={mark}
      message={<MessageTag state={state} />}
      figure={
        <Total
          label="Quote total"
          value={preview?.ok ? money(preview.total, currency, false) : "—"}
        >
          {!preview ? (
            <Text inline variant="microcopy">
              No estimate on the deal yet
            </Text>
          ) : !preview.ok ? (
            <Text inline variant="microcopy">
              {/* The rate, or an Extra discount % above what the AI discount leaves */}
              {preview.problem} See the Quote tab.
            </Text>
          ) : (
            <Text inline variant="microcopy">
              {terms}
            </Text>
          )}
        </Total>
      }
      buttons={
        /* In a row: a button alone in a column would stretch to the box's width. Primary while
           the quote is the next step */
        <Flex direction="row" gap="sm" align="center" wrap="wrap">
          <Button
            size="sm"
            variant={mark === "next" ? "primary" : "secondary"}
            disabled={disabled}
            onClick={onQuote}
          >
            {busy ? "Making the quote…" : "Create quote"}
          </Button>
          {why ? (
            <Text inline variant="microcopy">
              {why}
            </Text>
          ) : null}
        </Flex>
      }
    />
  );
}

/** "Platform package ⓘ": why, on hover. */
export function PackageTag({ view }: { view: EstimateView }) {
  return <WhyTag text={`${view.packageLabel} package`} why={view.packageReasons} />;
}

/** "Content Hub Professional ⓘ": why, on hover. */
export function EditionTag({ view }: { view: EstimateView }) {
  return <WhyTag text={view.edition} why={view.editionReasons} />;
}

/** A grey tag; with reasons, an ⓘ and on hover "Why:", then each reason on a line of its own. */
function WhyTag({ text, why }: { text: string; why: readonly string[] }) {
  if (why.length === 0) return <Tag>{text}</Tag>;
  const tip = (
    <Tooltip placement="bottom">
      <Flex direction="column" gap="flush">
        {["Why:", ...why.map((reason) => `• ${reason}`)].map((line) => (
          <Text inline key={line}>
            {line}
          </Text>
        ))}
      </Flex>
    </Tooltip>
  );
  return <Tag overlay={tip}>{`${text} ⓘ`}</Tag>;
}

/** Whether the app is set up in this account, asked once when the card opens: null until the
    function answers. A property of the app's name that the app didn't make comes back as a
    message for onProblem, and the setup stays needed. */
export function useSetupCheck(onProblem: (answer: ActionResult) => void) {
  const [needed, setNeeded] = useState<boolean | null>(null);
  const asked = useRef(false);
  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    void callFunction({ action: "check" }).then((answer) => {
      setNeeded(!answer.ok);
      if (!answer.ok && !answer.setupNeeded) onProblem(answer);
    });
  }, [onProblem]);
  return [needed, setNeeded] as const;
}

/** Set up: makes the deal properties. Safe to run again. A button when the function says
    something is missing, a small link once it is set up, a word while the card asks. */
export function SetupButton({
  needed,
  onDone,
}: {
  needed: boolean | null;
  onDone: (result: ActionResult) => void;
}) {
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    const result = await callFunction({ action: "setup" });
    setBusy(false);
    onDone(result);
  };
  if (needed === null) return <Text variant="microcopy">Checking the setup…</Text>;
  /* Inline, not Flex, as in CardFoot: a Flex takes the whole line and pushes the link under it */
  return needed ? (
    <Inline gap="sm" align="center">
      <Button size="sm" variant="primary" disabled={busy} onClick={run}>
        {busy ? "Setting up…" : "Set up"}
      </Button>
      <Text variant="microcopy">
        Makes the deal properties the card saves to. Safe to run again.
      </Text>
    </Inline>
  ) : (
    <Inline gap="xs" align="center">
      <Text variant="microcopy">App set up.</Text>
      <Button size="xs" variant="secondary" disabled={busy} onClick={run}>
        {busy ? "Setting up…" : "Run setup again"}
      </Button>
    </Inline>
  );
}

/** The card's last line: the setup, then a link to the estimate in the public estimator (none
    while there is no estimate). The link is no step of the work, so it is not in the boxes.
    Inline, not Flex: a Flex grows to the whole line and pushed the link under it. */
export function CardFoot({ link, children }: { link: string | null; children: ReactNode }) {
  return (
    <Inline gap="md" align="center">
      {children}
      {link ? <Link href={{ url: link, external: true }}>Public estimator</Link> : null}
    </Inline>
  );
}
