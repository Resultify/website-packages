/* Card A, the estimator window: opens the public estimator over the deal. Its "Save to deal" sends
   the estimate through the app's form; when the window closes, the card asks the app's function
   for that save and the deal gets the estimate. Its top is the built-in card's, for the saved
   estimate: the hours by kind, then the work's three boxes (the estimate, its save to the deal,
   the draft quote). Under them the saved estimate's hours and the draft quote's lines, in tabs. */
import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Divider,
  Flex,
  Link,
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
  stepStates,
  windowParams,
} from "./generated/engine.js";
import {
  type ActionResult,
  type Actions,
  Breakdown,
  callFunction,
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
  const [setupNeeded, setSetupNeeded] = useState(false);
  const [tab, setTab] = useState<"hours" | "quote">("quote");

  /* The form the window saves through, found once, before the first press */
  useEffect(() => {
    void callFunction({ action: "prepare" }).then((answer) => {
      if (answer.ok && answer.formId) setFormId(answer.formId);
    });
  }, []);

  const props = deal.properties;
  const saved = props[dealProps.link];
  /* The saved estimate, as the card draws it: its hours and its quote */
  const view = useMemo(() => (saved ? estimateView(codeFromLink(saved)) : null), [saved]);

  const run = async (kind: Busy, parameters: Record<string, string>) => {
    setBusy(kind);
    const answer = await callFunction(parameters);
    setBusy("");
    setResult(answer);
    setSetupNeeded(!!answer.setupNeeded);
    if (answer.ok) await deal.refetch();
    return answer;
  };

  const openWindow = async () => {
    let form = formId;
    if (!form) {
      setBusy("open");
      const answer = await callFunction({ action: "prepare" });
      setBusy("");
      if (!answer.ok || !answer.formId) {
        setResult(answer);
        /* No form yet: the message points at Set up, so show it */
        if (answer.setupNeeded) setSetupNeeded(true);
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
    quoteId: props[dealProps.quoteId],
    savedHours: view ? view.totalHours : null,
    changed: false,
  });

  return (
    <Flex direction="column" gap="sm">
      {/* As the built-in card: the hours by kind, then the three steps. No moves since the save:
          the card shows the save itself */}
      {view ? <KindStrip view={view} savedView={null} /> : null}
      {/* What the card is doing shows on its button, not as a line that comes and goes: a press
          never moves the boxes */}
      <StepRow>
        <StepBox
          step={1}
          title="Estimate"
          message={view ? <PackageTag view={view} /> : <Tag>No estimate yet</Tag>}
          figure={
            <Total label="Total hours" value={view ? hoursText(view.totalHours) : "—"}>
              <Text inline variant="microcopy">
                {view ? "Change it in the estimator" : "Make it in the estimator"}
              </Text>
            </Total>
          }
          buttons={
            <Flex direction="row" justify="between" align="center" gap="sm" wrap="wrap">
              <Button
                size="sm"
                variant="primary"
                disabled={busy !== ""}
                onClick={() => void openWindow()}
              >
                {busy === "open"
                  ? "Opening…"
                  : busy === "read"
                    ? "Reading the save…"
                    : "Open estimator"}
              </Button>
              {view ? (
                <Link href={{ url: view.link, external: true }}>Public estimator</Link>
              ) : null}
            </Flex>
          }
        />
        <StepBox
          step={2}
          title="Save to deal"
          message={<MessageTag state={steps.save} />}
          figure={
            <Total label="On the deal" value={view ? hoursText(view.totalHours) : "—"}>
              <NoteMore note={steps.save.note} more={steps.save.more} />
            </Total>
          }
          buttons={
            /* The save is the estimator's: its Save to deal button, in the window */
            <Text inline variant="microcopy">
              Save to deal in the estimator saves it here
            </Text>
          }
        />
        <QuoteStep
          view={view}
          savedView={null}
          deal={deal}
          state={steps.quote}
          busy={busy === "quote"}
          disabled={busy !== "" || !saved}
          onQuote={() => void run("quote", { action: "quote", dealId })}
          note="From the estimate on the deal"
        />
      </StepRow>
      <ResultAlert result={result} />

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
      <SetupButton
        needed={setupNeeded}
        onDone={(answer) => {
          setResult(answer);
          setSetupNeeded(!!answer.setupNeeded);
          if (answer.formId) setFormId(answer.formId);
        }}
      />
    </Flex>
  );
}
