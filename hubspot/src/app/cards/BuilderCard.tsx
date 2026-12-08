/* Card B, the estimator built into HubSpot. The top (shared with card A): the last action's
   message, the hours by kind, then three boxes in the order of the work (change the estimate, save
   it to the deal, make the draft quote from the saved one), each with a mark for done, next or
   waiting, its state and its buttons, and how far the screen is from the deal; then the design, as
   a button for each with the total it gives. Then a tab for each of the estimator's parts: Design,
   Site basics, Features, and Add (what is not in the estimate yet); then Hours and Quote. It prices
   with the estimator's code (generated/engine.js), keeps the estimate as a link code, saves it to
   the deal, and makes the draft quote. Rows show their hours as the estimator does: Design over
   Build. */
import { type ReactNode, useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Alert,
  AutoGrid,
  Box,
  Button,
  Checkbox,
  Divider,
  Flex,
  LineChart,
  LoadingSpinner,
  NumberInput,
  Icon,
  Select,
  Spacer,
  StepperInput,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Tabs,
  Tag,
  Text,
  Tile,
  ToggleGroup,
  Tooltip,
  hubspot,
} from "@hubspot/ui-extensions";
import type { CrmContext, ExtensionPointApiActions } from "@hubspot/ui-extensions";
import {
  applyAction,
  codeFromLink,
  type Control,
  dealProps,
  type EstimateAction,
  type EstimateView,
  estimateView,
  type Row,
  savedCodeOf,
  type ShelfGroup,
  type Split,
  stepStates,
} from "./generated/engine.js";
import {
  type ActionResult,
  Breakdown,
  CardFoot,
  callFunction,
  dealTotal,
  Hours,
  HoursLegend,
  hoursText,
  KindStrip,
  MessageTag,
  NoteMore,
  PackageTag,
  QuoteStep,
  QuoteTab,
  ResultAlert,
  SetupButton,
  SinceSave,
  StepBox,
  StepRow,
  sumsText,
  Total,
  useDeal,
  useSetupCheck,
} from "./shared.tsx";

type Props = {
  context: CrmContext;
  actions: ExtensionPointApiActions<"crm.record.tab">;
};

hubspot.extend<"crm.record.tab">(({ context, actions }: Props) => (
  <BuilderCard context={context} actions={actions} />
));

type Act = (action: EstimateAction) => void;
type TabId = "design" | "basics" | "features" | "add" | "hours" | "quote";

function BuilderCard({ context, actions }: Props) {
  const deal = useDeal(actions);
  const dealId = String(context.crm.objectId);
  const savedLink = deal.properties[dealProps.link] ?? null;
  const savedCode = savedCodeOf(savedLink);
  const [code, setCode] = useState<string | null>(null);
  const [busy, setBusy] = useState<"" | "save" | "quote">("");
  const [result, setResult] = useState<ActionResult | null>(null);
  const [setupNeeded, setSetupNeeded] = useSetupCheck(setResult);
  /* Site basics first: the design above the tabs changes its hours */
  const [tab, setTab] = useState<TabId>("basics");
  /* The estimator's starting estimate: what Reset goes back to */
  const startCode = useMemo(() => codeFromLink(null), []);

  /* The deal's estimate, once it has loaded; the estimator's starting estimate without one */
  useEffect(() => {
    if (!deal.isLoading && code === null) setCode(codeFromLink(savedLink));
  }, [deal.isLoading, code, savedLink]);

  const view = useMemo(() => (code ? estimateView(code) : null), [code]);
  /* The estimate saved on the deal: what "since the save" compares with */
  const savedView = useMemo(() => (savedCode ? estimateView(savedCode) : null), [savedCode]);
  /* The last item added from the open Add tab greys it out: show Features, where it went */
  const shelfEmpty = view !== null && view.shelf.count === 0;
  useEffect(() => {
    if (shelfEmpty && tab === "add") setTab("features");
  }, [shelfEmpty, tab]);
  if (deal.isLoading || !view || code === null) return <LoadingSpinner label="Reading the deal" />;

  const act: Act = (action) => setCode((current) => applyAction(current ?? view.code, action));
  const changed = view.code !== savedCode;

  const done = (answer: ActionResult) => {
    setResult(answer);
    if (answer.setupNeeded) setSetupNeeded(true);
  };
  /* The quote is made from the estimate on the deal: Create quote waits for the save */
  const run = async (kind: "save" | "quote") => {
    setBusy(kind);
    const answer = await callFunction(
      kind === "save" ? { action: "save", dealId, link: view.link } : { action: "quote", dealId },
    );
    setBusy("");
    done(answer);
    if (answer.ok) await deal.refetch();
  };

  /* No hours in the titles: the total at the top has them. Counts for the two lists: the features
     in the estimate, and the items left to add */
  const titles = {
    features: `Features · ${view.features.count}`,
    add: `Add · ${view.shelf.count}`,
  };

  const steps = stepStates({
    status: deal.properties[dealProps.status],
    quoteId: deal.quoteId,
    savedHours: savedView ? savedView.totalHours : null,
    changed,
    savesHere: true,
    dealTotal: dealTotal(savedView, deal),
  });
  const blocked = busy !== "" || view.missing.length > 0;
  /* The draft quote has the deal's estimate and its total now: a new one would be the same.
     Left as is: only the total is compared, so a new currency, deal name or contact with the
     same total keeps Create quote greyed out until the rate or the estimate changes. */
  const upToDate = steps.marks.quote === "done" && steps.quoteSame;

  return (
    <Flex direction="column" gap="sm">
      {/* Messages first, above what they are about */}
      {view.missing.length > 0 ? (
        <Alert title="Hours missing" variant="warning">
          Add hours to {view.missing.join(", ")}, or take it out, before you save.
        </Alert>
      ) : null}
      <ResultAlert result={result} />
      <KindStrip view={view} savedView={savedView} />
      {/* Every button always shows, greyed out when it has nothing to do: a press never moves them.
          The filled button is the next step's */}
      <StepRow>
        <StepBox
          step={1}
          title="Estimate"
          mark={steps.marks.estimate}
          message={<PackageTag view={view} />}
          figure={
            <Total label="On screen" value={hoursText(view.totalHours)}>
              <SinceSave
                change={savedView ? view.totalHours - savedView.totalHours : null}
                text={hoursText}
              />
            </Total>
          }
          buttons={
            /* Both change the estimate on screen and save nothing: back to the saved one, or to
               the public estimator's starting estimate, as its Reset */
            <Flex direction="row" gap="sm" wrap="wrap">
              <Button
                size="sm"
                disabled={busy !== "" || !changed || !savedCode}
                onClick={() => setCode(savedCode)}
              >
                Undo changes
              </Button>
              <Button
                size="sm"
                disabled={busy !== "" || view.code === startCode}
                onClick={() => setCode(startCode)}
              >
                Reset
              </Button>
            </Flex>
          }
        />
        <StepBox
          step={2}
          title="Save to deal"
          mark={steps.marks.save}
          message={<MessageTag state={steps.save} />}
          figure={
            <Total label="On the deal" value={savedView ? hoursText(savedView.totalHours) : "—"}>
              <NoteMore note={steps.save.note} more={steps.save.more} />
            </Total>
          }
          buttons={
            /* In a row: a button alone in a column would stretch to the box's width */
            <Flex direction="row">
              <Button
                size="sm"
                variant={steps.marks.save === "next" ? "primary" : "secondary"}
                disabled={blocked || !changed}
                onClick={() => void run("save")}
              >
                {busy === "save" ? "Saving…" : "Save estimate"}
              </Button>
            </Flex>
          }
        />
        <QuoteStep
          estimate={savedView}
          deal={deal}
          state={steps.quote}
          mark={steps.marks.quote}
          busy={busy === "quote"}
          disabled={blocked || changed || !savedView || upToDate}
          why={changed || !savedView ? "Save first" : upToDate ? "Up to date" : null}
          onQuote={() => void run("quote")}
        />
      </StepRow>
      <DesignBox view={view} act={act} />

      {/* HubSpot draws a tab's title once, so a new key draws the tabs again when a title
          changes. The tabs are only the bar: the open tab's content sits under it, outside, so
          drawing the bar again leaves the content, and the page's scroll, where they are. No gap:
          the empty tab panel already leaves space under the bar. Add is greyed out with nothing
          left to add */}
      <Flex direction="column" gap="flush">
        <Tabs
          key={Object.values(titles).join(" | ")}
          variant="enclosed"
          selected={tab}
          onSelectedChange={(id: string | number) => setTab(String(id) as TabId)}
        >
          <Tab tabId="design" title="Design" />
          <Tab tabId="basics" title="Site basics" />
          <Tab tabId="features" title={titles.features} />
          <Tab tabId="add" title={titles.add} disabled={shelfEmpty} />
          <Tab tabId="hours" title="Hours" />
          <Tab tabId="quote" title="Quote" />
        </Tabs>
        {tab === "design" ? <DesignTab view={view} act={act} /> : null}
        {tab === "basics" ? <BasicsTab view={view} act={act} /> : null}
        {tab === "features" ? <FeaturesTab view={view} act={act} /> : null}
        {tab === "add" ? <AddTab view={view} act={act} /> : null}
        {tab === "hours" ? <Breakdown view={view} /> : null}
        {tab === "quote" ? <QuoteTab code={view.code} deal={deal} unsaved={changed} /> : null}
      </Flex>

      <Divider />
      <CardFoot link={view.link}>
        <SetupButton
          needed={setupNeeded}
          onDone={(answer) => {
            setResult(answer);
            setSetupNeeded(!answer.ok);
          }}
        />
      </CardFoot>
    </Flex>
  );
}

/* ---------- The design, under the three steps ---------- */

/** The design, in a box of its own under the three steps, above the tabs: a button for each, with
    the total it would give, the chosen one filled and ticked, and its note under them. Choosing
    one changes the hours of every part, so its effect shows in the total at the top and the open
    tab under it. */
function DesignBox({ view, act }: { view: EstimateView; act: Act }) {
  const { design } = view;
  return (
    <Tile compact>
      <Flex direction="column" gap="sm">
        <Flex direction="row" justify="between" align="center" gap="sm" wrap="wrap">
          <Text inline format={{ fontWeight: "demibold" }}>
            Design
          </Text>
          <Text inline variant="microcopy">
            Changes the hours of every part below
          </Text>
        </Flex>
        <Flex direction="row" gap="sm" wrap="wrap">
          {design.choice.options.map((option) => {
            const chosen = option.value === design.choice.value;
            return (
              <Button
                key={option.value}
                size="sm"
                variant={chosen ? "primary" : "secondary"}
                onClick={() => act({ type: "choose", id: "design", value: option.value })}
              >
                {chosen ? <Icon name="checkCircle" size="sm" screenReaderText="Chosen:" /> : null}
                {`${option.label} · ${hoursText(design.totals[option.value] ?? 0)}`}
              </Button>
            );
          })}
        </Flex>
        <Text inline variant="microcopy">
          {design.note}
        </Text>
      </Flex>
    </Tile>
  );
}

/* ---------- The estimator's parts, a tab each ---------- */

/** Design: the extra feedback rounds and variants, and the AI discount's curve. The choice itself
    sits above the tabs. */
function DesignTab({ view, act }: { view: EstimateView; act: Act }) {
  const { design } = view;
  if (design.rows.length === 0 && !view.curve) {
    return <Text>This design has no extra rounds or variants to add.</Text>;
  }
  return (
    <Flex direction="column" gap="sm">
      {design.rows.length > 0 ? <RowsTable rows={design.rows} act={act} /> : null}
      <Discount view={view} />
    </Flex>
  );
}

/** Site basics: every estimate has them; then the folds that are always in. */
function BasicsTab({ view, act }: { view: EstimateView; act: Act }) {
  const { basics } = view;
  return (
    <Flex direction="column" gap="sm">
      <TabHead title="Site basics" sums={basics.sums} />
      <RowsTable rows={basics.rows} act={act} />
      {basics.folds.map((fold) => (
        <Accordion
          key={fold.id}
          size="sm"
          defaultOpen
          title={`${fold.title} · ${
            fold.id === "project"
              ? sumsText(fold.sums, ["project"])
              : sumsText(fold.sums, ["design", "build"])
          }`}
        >
          <Text variant="microcopy">{fold.note}</Text>
          <RowsTable rows={fold.rows} act={act} />
        </Accordion>
      ))}
    </Flex>
  );
}

/** A tab's first line: its title, and its hours by kind at the right. A card can't know its
    width, so the kinds keep their names: when both don't fit on one line, the hours go under the
    title. */
function TabHead({ title, sums }: { title: string; sums: Split }) {
  return (
    <Flex direction="row" align="center" gap="sm" wrap="wrap">
      <Box flex="auto">
        <Text inline format={{ fontWeight: "demibold" }}>
          {title}
        </Text>
      </Box>
      <Box flex="initial">
        <HoursLegend totals={sums} />
      </Box>
    </Flex>
  );
}

/** Features: the ones in the estimate, then the shelf, always open, as the estimator's is. */
function FeaturesTab({ view, act }: { view: EstimateView; act: Act }) {
  const { features, shelf } = view;
  return (
    <Flex direction="column" gap="sm">
      <TabHead
        title={`Features in the estimate · ${features.count} of ${features.of}`}
        sums={features.sums}
      />
      {features.rows.length > 0 ? (
        <FeatureBoxes rows={features.rows} act={act} />
      ) : (
        <Text>Nothing in the estimate yet. Add what the site needs in the Add tab.</Text>
      )}
      {shelf.count > 0 ? (
        <Text>
          <Text inline format={{ fontWeight: "demibold" }}>
            {shelf.count} more in Add.
          </Text>{" "}
          Check that the site needs none of them.
        </Text>
      ) : null}
    </Flex>
  );
}

/** Add: what is not in the estimate yet, as the estimator's shelf, with what adding each one would
    cost. A tab of its own keeps Features short. */
function AddTab({ view, act }: { view: EstimateView; act: Act }) {
  const { features, shelf } = view;
  if (shelf.count === 0) return <Text>Everything is in the estimate.</Text>;
  return (
    <Flex direction="column" gap="sm">
      {/* As the Features tab's head: the two counts add up to the same total */}
      <Text format={{ fontWeight: "demibold" }}>
        Not in the estimate · {shelf.count} of {features.of}
      </Text>
      <ShelfTable groups={shelf.groups} act={act} />
    </Flex>
  );
}

/** The AI design discount, and its curve: the bigger the estimate, the bigger its share off. */
function Discount({ view }: { view: EstimateView }) {
  if (!view.curve) return null;
  const title = view.discount
    ? `AI design discount · ${view.discount.percent}% of ${hoursText(view.hours)} = −${hoursText(view.discount.hours)}`
    : "AI design discount: none yet";
  return (
    <Flex direction="column" gap="xs">
      <Flex direction="column" gap="flush">
        <Text format={{ fontWeight: "demibold" }}>{title}</Text>
        <Text variant="microcopy">The bigger the estimate, the bigger its share off.</Text>
      </Flex>
      <LineChart
        data={view.curve.map((point) => ({
          hours: `${point.hours}h`,
          percent: point.percent,
        }))}
        axes={{
          x: { field: "hours", fieldType: "category", label: "Hours of the estimate" },
          y: { field: "percent", fieldType: "linear", label: "Discount %" },
        }}
        options={{ showTooltips: true }}
      />
    </Flex>
  );
}

/* ---------- Rows ---------- */

/** A part's rows, a table row each, as the estimator lists them: the name and its note, the
    controls beside or under them, and at the right the hours. A control in a column of its own
    left the name about 90px in a card of 536px (a 1440px window with the right sidebar open), as
    each table cell has 24px padding on each side. One cell, not two: a cell's content sits in the
    middle of the row, and only in the same cell the hours stay level with the name. */
function RowsTable({ rows, act }: { rows: readonly Row[]; act: Act }) {
  const lines = rows.flatMap((row) => [
    { row, part: false },
    ...(row.on ? row.parts.map((part) => ({ row: part, part: true })) : []),
  ]);
  return (
    <Table bordered={false} density="condensed">
      <TableBody>
        {lines.map(({ row, part }) => (
          <TableRow key={row.id}>
            <TableCell>
              <RowLine row={row} act={act} part={part} removable={false} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Features: a box for each feature with its parts (the Blog's templates, the catalogue's
    sections), 12px apart, so a feature's group stands apart from the next one. No lines inside
    a box: a table draws a line under each row, so the rows are a column. HubSpot can't colour
    a row's background. */
function FeatureBoxes({ rows, act }: { rows: readonly Row[]; act: Act }) {
  return (
    <Flex direction="column" gap="sm">
      {rows.map((row) => (
        <Tile key={row.id} compact>
          <Flex direction="column" gap="sm">
            <RowLine row={row} act={act} part={false} removable />
            {row.on
              ? row.parts.map((part) => (
                  <RowLine key={part.id} row={part} act={act} part removable />
                ))
              : null}
          </Flex>
        </Tile>
      ))}
    </Flex>
  );
}

/** A row's hours: its own while it is on, or what ticking it would add while it is off. Design
    and Build line up at their dots, so the hours of all rows start at the same place. */
function RowHours({ row }: { row: Row }) {
  if (row.on || !row.switchable) return <Hours split={row.split} kind={row.kind} align="start" />;
  if (!row.add) return null;
  return <Hours split={{ ...row.split, ...row.add }} kind="build" plus align="start" />;
}

/* A StepperInput is 200px wide, and the name's column is as wide as the controls' column */
const controlColumn = 200;

/* A row's second control fits beside its first: a template count beside Simple and Advanced
   (177px), Design hours beside Build hours. Each field fills its box. The controls have 211px in a
   card of 612px (a 1440px window with the right sidebar open): two fields of 100px and the 12px
   gap took 212px, so Design hours went under Build hours. Its label is 87px wide */
const countField = 80;
const hoursField = 92;

/* The hours' column holds "● +10h", or "Enter hours" on two lines; the button follows it, 8px
   off: the trash button is 42px wide, Add 54px */
const hoursColumn = 64;
const trashColumn = 50;
const addColumn = 62;

/** One row: the name and its note, the controls, and at the right the hours. The controls sit
    beside the name while the name and the controls each have 200px (a card from about 600px),
    else under it. The whole row decides it, so all rows of a table switch at the same width and
    the controls of a feature and of its parts (↳) start at the same place. A part's arrow is
    part of its name. `removable`: the Features tab, where a feature's own row has the trash
    button; a part has none. With more than one control (the catalogue's Source and Complexity,
    the Blog's templates with their counts, build and design hours), each control has its label,
    except one that repeats the row's name (a template's options), and counts and hours are
    narrow fields, so two controls sit side by side. The caller puts the row in a table row or a
    box. */
function RowLine({
  row,
  act,
  part,
  removable,
}: {
  row: Row;
  act: Act;
  part: boolean;
  removable: boolean;
}) {
  const shown = row.on || !row.switchable;
  /* All grey, "In development" too: yellow means something to do */
  const tags = row.tags.map((tag) => <Tag key={tag}>{tag}</Tag>);
  const labelled = row.controls.length > 1;
  /* Radio buttons bring 13px of space of their own above them, a stepper 6px: a stepper gets 8px
     more, so both sit about as far under the note */
  const radios =
    !labelled &&
    row.controls.every((control) => control.kind === "choice" && control.options.length <= 4);
  const name =
    part && row.switchable ? (
      /* A part added on its own, such as Related products: a checkbox with its note */
      <Flex direction="row" gap="xs" align="start" wrap="wrap">
        <Checkbox
          size="sm"
          name={row.id}
          checked={row.on}
          readOnly={row.disabled && !row.on}
          description={row.note || undefined}
          onChange={(on) => act({ type: "toggle", id: row.id, on })}
        >
          {row.label}
        </Checkbox>
        {tags}
      </Flex>
    ) : (
      /* In a Flex, a Text has no bottom margin: the row keeps its height to its text */
      <Flex direction="column" gap="flush">
        <Flex direction="row" gap="xs" align="center" wrap="wrap">
          <Text format={part ? undefined : { fontWeight: "demibold" }}>{row.label}</Text>
          {tags}
        </Flex>
        {row.note ? <Text variant="microcopy">{row.note}</Text> : null}
      </Flex>
    );
  const named = part ? (
    <Flex direction="row" gap="xs" align="start">
      <Text>↳</Text>
      <Box flex={1}>{name}</Box>
    </Flex>
  ) : (
    name
  );
  /* Beside the name, the controls sit in the middle of its height, and at the bottom of their
     line: a count's field is level with the options it goes with. No Flex around each one: a
     Flex takes 4px, and the radio buttons need 177px side by side */
  const controls =
    shown && row.controls.length > 0 ? (
      <Flex direction="row" gap="sm" align="end" alignSelf="center" wrap="wrap">
        {row.controls.map((control) => (
          <ControlView
            key={control.id}
            control={control}
            act={act}
            labelled={labelled && control.label !== row.label}
            narrow={labelled}
          />
        ))}
      </Flex>
    ) : null;
  return (
    <RowFlex
      main={
        controls ? (
          /* The grid has no gap: one gap would set both the space under the name and the space
               beside it. The empty box keeps the controls 12px off the name, the spacer puts a
               stepper as far under the note as radio buttons */
          <AutoGrid columnWidth={controlColumn} flexible gap="flush">
            <Flex direction="row" gap="sm">
              <Box flex={1}>
                {named}
                {radios ? null : <Spacer size="extra-small" />}
              </Box>
              <Box>{null}</Box>
            </Flex>
            {controls}
          </AutoGrid>
        ) : (
          named
        )
      }
      side={
        <FixedSide
          width={hoursColumn + (removable ? trashColumn : 0)}
          hours={<RowHours row={row} />}
          button={
            /* An icon, its name on hover: the word took the name's room in a narrow card */
            removable && row.switchable && !part ? (
              <Button
                size="xs"
                variant="secondary"
                overlay={<Tooltip placement="left">Remove from the estimate</Tooltip>}
                onClick={() => act({ type: "toggle", id: row.id, on: false })}
              >
                <Icon name="delete" size="sm" screenReaderText="Remove" />
              </Button>
            ) : null
          }
        />
      }
    />
  );
}

/** A row: the text at the left, and at the right its side, the hours and the row's button. 12px
    between them: with 24px, radio buttons went one under the other in a card of 374px (a 1064px
    window with the right sidebar open). */
function RowFlex({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <Flex direction="row" gap="sm" align="start">
      <Box flex={1}>{main}</Box>
      {side}
    </Flex>
  );
}

/** A row in a table's one cell. */
function RowCell({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <TableCell>
      <RowFlex main={main} side={side} />
    </TableCell>
  );
}

/** A field of a fixed width, which it fills: a grid of one column gives the box its width, as in
    FixedSide. */
function FieldBox({ width, children }: { width: number; children: ReactNode }) {
  return (
    <Box flex="none">
      <AutoGrid columnWidth={width} gap="flush">
        {children}
      </AutoGrid>
    </Box>
  );
}

/** A side of the same width in every row of a table, so the hours start at the same place, the
    trash button follows them, and the name and the controls have the same room in every row. A
    grid of one column of `width` gives the box its width: HubSpot has no width for a box, and a
    Flex is 4px narrower than a box as wide as its content, which cut a figure short ("6" for
    "6h"). */
function FixedSide({
  width,
  hours,
  button,
}: {
  width: number;
  hours: ReactNode;
  button: ReactNode;
}) {
  /* The hours' box takes the room the button leaves: a Flex as wide as the side squeezed the
     button */
  return (
    <Box flex="none">
      <AutoGrid columnWidth={width} gap="flush">
        <Flex direction="row" gap="xs" align="center">
          <Box flex={1}>{hours}</Box>
          {button}
        </Flex>
      </AutoGrid>
    </Box>
  );
}

/** Not in the estimate: the name and its tags, the note, and at the right what it would add with
    Add beside it, as a feature's row in Features has its hours and the trash button. */
function ShelfTable({ groups, act }: { groups: readonly ShelfGroup[]; act: Act }) {
  return (
    <Table bordered={false} density="condensed">
      <TableBody>
        {groups.flatMap((group) => [
          <TableRow key={group.title}>
            <TableCell>
              <Text
                inline
                variant="microcopy"
                format={{ fontWeight: "bold", textTransform: "uppercase" }}
              >
                {group.title}
              </Text>
            </TableCell>
          </TableRow>,
          ...group.rows.map((item) => (
            <TableRow key={item.id}>
              <RowCell
                main={
                  <Flex direction="column" gap="flush">
                    <Flex direction="row" gap="xs" align="center" wrap="wrap">
                      <Text>{item.label}</Text>
                      {item.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </Flex>
                    {item.note ? <Text variant="microcopy">{item.note}</Text> : null}
                  </Flex>
                }
                side={
                  <FixedSide
                    width={hoursColumn + addColumn}
                    hours={
                      item.add ? (
                        <Hours
                          split={{
                            design: item.add.design,
                            build: item.add.build,
                            content: 0,
                            project: 0,
                          }}
                          kind="build"
                          plus
                        />
                      ) : item.blocked ? null : (
                        <Text variant="microcopy">Enter hours</Text>
                      )
                    }
                    button={
                      /* In development: a grey Add, with HubSpot's "not allowed" cursor on hover */
                      <Button
                        size="xs"
                        variant="secondary"
                        disabled={item.blocked}
                        onClick={() => act({ type: "toggle", id: item.id, on: true })}
                      >
                        Add
                      </Button>
                    }
                  />
                }
              />
            </TableRow>
          )),
        ])}
      </TableBody>
    </Table>
  );
}

/* ---------- Controls: each with no label of its own, its row names it ---------- */

/** `labelled`: the row has more than one control, so each says what it sets, unless the row's
    name already says it. */
function ChoiceView({
  control,
  act,
  labelled,
}: {
  control: Extract<Control, { kind: "choice" }>;
  act: Act;
  labelled: boolean;
}) {
  /* A few options as radio buttons, side by side: under the name they have the row's width. A
     long list in a select */
  return control.options.length <= 4 ? (
    <ToggleGroup
      name={control.id}
      label={labelled ? control.label : ""}
      toggleType="radioButtonList"
      inline
      size="sm"
      value={control.value}
      options={control.options.map((option) => ({
        label: option.label,
        value: option.value,
        readOnly: option.disabled ?? false,
      }))}
      onChange={(value) => act({ type: "choose", id: control.id, value })}
    />
  ) : (
    <Select
      name={control.id}
      label={labelled ? control.label : ""}
      value={control.value}
      options={control.options
        .filter((option) => !option.disabled)
        .map((option) => ({ label: option.label, value: option.value }))}
      onChange={(value) => act({ type: "choose", id: control.id, value: String(value) })}
    />
  );
}

/** `narrow`: the row has two controls, so its hours are a narrow field. Then an empty field keeps
    its red border but has no message, which would take four lines: the Hours missing message
    above the tabs says what to do. */
function ControlView({
  control,
  act,
  labelled,
  narrow,
}: {
  control: Control;
  act: Act;
  labelled: boolean;
  narrow: boolean;
}) {
  switch (control.kind) {
    case "count":
      /* A field to type in, not a stepper: HubSpot's stepper is 200px wide. Only whole numbers
         from 1 to the number of blogs */
      return (
        <FieldBox width={countField}>
          <NumberInput
            label={control.label}
            name={control.id}
            value={control.value}
            min={control.min}
            max={control.max}
            onChange={(value) =>
              act({
                type: "number",
                id: control.id,
                value: Math.min(control.max, Math.max(control.min, Math.round(value))),
              })
            }
          />
        </FieldBox>
      );
    case "stepper": {
      /* Extra feedback and Extra variants count from 0, past the included ones */
      const from = control.from ?? 0;
      return (
        <StepperInput
          label={labelled ? control.label : ""}
          name={control.id}
          value={control.value - from}
          min={control.min - from}
          max={control.max - from}
          stepSize={control.step}
          onChange={(value) => act({ type: "number", id: control.id, value: value + from })}
        />
      );
    }
    case "hours": {
      const field = (
        <NumberInput
          label={control.label === "Hours" ? "" : control.label}
          name={control.id}
          value={control.value}
          min={0}
          max={control.max}
          error={control.missing}
          validationMessage={
            control.missing && !narrow ? "Enter the hours, or take it out." : undefined
          }
          onChange={(value) => act({ type: "number", id: control.id, value })}
        />
      );
      return narrow ? <FieldBox width={hoursField}>{field}</FieldBox> : field;
    }
    case "choice":
      return <ChoiceView control={control} act={act} labelled={labelled} />;
  }
}
