/* Card A, the estimator window: opens the public estimator over the deal. Its "Save to deal" sends
   the estimate through the app's form; when the window closes, the card asks the app's function
   for that save and the deal gets the estimate. Its top is the built-in card's, for the saved
   estimate: the hours by kind, then the work's three boxes (the estimate, its save to the deal,
   the draft quote). Under them the saved estimate's hours and the draft quote's lines, in tabs. */
import { useMemo, useState } from "react";
import {
  Button,
  Divider,
  Flex,
  LoadingSpinner,
  Tab,
  Tabs,
  Tag,
  Text,
  hubspot,
} from "@hubspot/ui-extensions";
import type { CrmContext } from "@hubspot/ui-extensions";
import {
  codeFromLink,
  dealProps,
  estimateView,
  estimatorUrl,
  savedCodeOf,
  stepStates,
  windowParams,
} from "./generated/engine.js";
import {
  type ActionResult,
  type Actions,
  Breakdown,
  CardFoot,
  callFunction,
  dealTotal,
  hoursText,
  KindStrip,
  MessageTag,
  newSession,
  NoteMore,
  PackageTag,
  QuoteStep,
  QuoteTab,
  ResultAlert,
  SetupButton,
  StepBox,
  StepRow,
  Total,
  useDeal,
  useSetupCheck,
} from "./shared.tsx";

type Props = {
  context: CrmContext;
  actions: Actions;
};

hubspot.extend<"crm.record.tab">(({ context, actions }: Props) => (
  <WindowCard context={context} actions={actions} />
));

type Busy = "" | "open" | "read" | "quote";

function WindowCard({ context, actions }: Props) {
  const deal = useDeal(actions);
  const dealId = String(context.crm.objectId);
  const [formId, setFormId] = useState<string | null>(null);
  const [busy, setBusy] = useState<Busy>("");
  const [result, setResult] = useState<ActionResult | null>(null);
  const [setupNeeded, setSetupNeeded] = useSetupCheck(setResult);
  const [tab, setTab] = useState<"hours" | "quote">("quote");

  const props = deal.properties;
  const saved = props[dealProps.link];
  /* The saved estimate, as the card draws it: its hours and its quote */
  const view = useMemo(() => {
    const code = savedCodeOf(saved);
    return code ? estimateView(code) : null;
  }, [saved]);

  const run = async (kind: Busy, parameters: Record<string, string>) => {
    setBusy(kind);
    const answer = await callFunction(parameters);
    setBusy("");
    setResult(answer);
    if (answer.setupNeeded) setSetupNeeded(true);
    if (answer.ok) await deal.refetch();
    return answer;
  };

  /* The form the window saves through: found, or made, on the first press only, as prepare may
     write. The button waits while busy, so one card asks once. */
  const openWindow = async () => {
    let form = formId;
    if (!form) {
      setBusy("open");
      const answer = await callFunction({ action: "prepare" });
      setBusy("");
      if (!answer.ok || !answer.formId) {
        /* The form could not be found or made: the message says why */
        setResult(answer);
        return;
      }
      form = answer.formId;
      setFormId(form);
    }
    const session = newSession();
    const query = new URLSearchParams({
      [windowParams.session]: session,
      [windowParams.deal]: dealId,
      [windowParams.portal]: String(context.portal.id),
      [windowParams.form]: form,
    });
    const code = codeFromLink(saved);
    setResult(null);
    actions.openIframeModal(
      {
        uri: `${estimatorUrl}?${query.toString()}#${code}`,
        width: 1440,
        height: 960,
        title: "Website estimate",
        flush: true,
      },
      () => {
        void run("read", { action: "window", dealId, session, formId: form ?? "" });
      },
    );
  };

  if (deal.isLoading) return <LoadingSpinner label="Reading the deal" />;

  /* The card shows only the saved estimate: nothing on screen differs from the save */
  const steps = stepStates({
    status: props[dealProps.status],
    quoteId: deal.quoteId,
    savedHours: view ? view.totalHours : null,
    changed: false,
    savesHere: false,
    dealTotal: dealTotal(view, deal),
  });
  /* The draft quote has the deal's estimate and its total now: a new one would be the same.
     Left as is: only the total is compared, so a new currency, deal name or contact with the
     same total keeps Create quote greyed out until the rate or the estimate changes. */
  const upToDate = steps.marks.quote === "done" && steps.quoteSame;

  return (
    <Flex direction="column" gap="sm">
      {/* As the built-in card: the last action's message, the hours by kind, then the three
          steps. No moves since the save: the card shows the save itself */}
      <ResultAlert result={result} />
      {view ? <KindStrip view={view} savedView={null} /> : null}
      {/* What the card is doing shows on its button. The filled button is the next step's */}
      <StepRow>
        <StepBox
          step={1}
          title="Estimate"
          mark={steps.marks.estimate}
          message={view ? <PackageTag view={view} /> : <Tag>No estimate yet</Tag>}
          figure={
            /* One short line under the hours, as in the other boxes, so the lines between the
               zones meet: "Change it in the estimator" took two lines in a box of 147px */
            <Total label="Total hours" value={view ? hoursText(view.totalHours) : "—"}>
              <Text inline variant="microcopy">
                {view ? "Edit in the estimator" : "Not made yet"}
              </Text>
            </Total>
          }
          buttons={
            /* In a row: a button alone in a column would stretch to the box's width */
            <Flex direction="row">
              <Button
                size="sm"
                variant={steps.marks.estimate === "next" ? "primary" : "secondary"}
                disabled={busy !== ""}
                onClick={() => void openWindow()}
              >
                {busy === "open"
                  ? "Opening…"
                  : busy === "read"
                    ? "Reading the save…"
                    : "Open estimator"}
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
            <Total label="On the deal" value={view ? hoursText(view.totalHours) : "—"}>
              <NoteMore note={steps.save.note} more={steps.save.more} />
            </Total>
          }
          buttons={
            /* The save is the estimator's: its Save to deal button, in the window. At most two
               lines in a narrow box, as high as a button: a third line made every box taller */
            <Text inline variant="microcopy">
              The estimator saves it here
            </Text>
          }
        />
        <QuoteStep
          estimate={view}
          deal={deal}
          state={steps.quote}
          mark={steps.marks.quote}
          busy={busy === "quote"}
          disabled={busy !== "" || !view || upToDate}
          why={!view ? "Save first" : upToDate ? "Up to date" : null}
          onQuote={() => void run("quote", { action: "quote", dealId })}
        />
      </StepRow>

      {/* As in the built-in card, the tabs are only the bar, and the open tab's content sits under
          it: as wide as the card, not inside the tab panel's padding. HubSpot keeps a tab title as
          first drawn: no figures in them */}
      {view ? (
        <Flex direction="column" gap="flush">
          <Tabs
            variant="enclosed"
            selected={tab}
            onSelectedChange={(id: string | number) => setTab(id === "hours" ? "hours" : "quote")}
          >
            <Tab tabId="hours" title="Hours" />
            <Tab tabId="quote" title="Quote" />
          </Tabs>
          {tab === "hours" ? <Breakdown view={view} /> : <QuoteTab code={view.code} deal={deal} />}
        </Flex>
      ) : null}

      <Divider />
      <CardFoot link={view ? view.link : null}>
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
