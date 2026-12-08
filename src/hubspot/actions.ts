/* What the app's function does for the cards. Each action is one call from a card:

   prepare  finds the form the estimator window saves through, or makes it (card A opens the
            window with it)
   window   finds the save the estimator window sent for this deal, and saves that estimate
   save     saves an estimate to the deal: its link, hours and package
   quote    makes the line items and a new draft quote from the estimate saved on the deal
   setup    makes the deal properties; stops if the account has one with the app's name that the
            app didn't make. save, window and quote check the same before they write.
   check    the same check alone, when a card opens: is the app set up in this account?
   currency the account's own currency: a deal with none of its own gets it in its quote

   HubSpot's API comes in as `api`, so the tests run every action against a fake. */
import { siteUrl } from "../config.ts";
import { type HubSpotApi, HubSpotError, isNotFound } from "./api.ts";
import {
  addedLine,
  addedLines,
  estimateLines,
  linesTotal,
  ownLineIds,
  type QuoteLine,
  selectionOf,
} from "./lines.ts";
import {
  copiedLineProps,
  dealPropDefs,
  dealProps,
  hubspotProps,
  propertyGroup,
  saveForm,
  statusStarts,
} from "./names.ts";
import { encodeSelection, quote } from "../quote.ts";

export type ActionName = "prepare" | "window" | "save" | "quote" | "setup" | "check" | "currency";

export type ActionInput = {
  action?: string;
  dealId?: string | number;
  link?: string;
  session?: string;
  formId?: string;
};

export type ActionResult = {
  ok: boolean;
  /** One plain sentence for the card. */
  message: string;
  /** The setup has not run yet: the card offers it. */
  setupNeeded?: boolean;
  formId?: string;
  link?: string;
  quoteId?: string;
  /** Not an error: nothing happened, such as a window closed without a save. */
  quiet?: boolean;
  /** Setup: what it found and made, one line each. */
  report?: string[];
  /** Currency: the account's own, such as "USD". */
  currency?: string;
};

type Props = Record<string, string | null | undefined>;
type CrmObject = { id: string; properties: Props };

/* HubSpot's association types used here */
const lineToDeal = 20;
const quoteToDeal = 64;
const quoteToContact = 69;
const quoteToLine = 67;
const defined = (typeId: number) => [
  { associationCategory: "HUBSPOT_DEFINED", associationTypeId: typeId },
];

const setupHint = "Press Set up in the card first: the deal has no Website estimate properties.";

export async function runAction(
  api: HubSpotApi,
  input: ActionInput,
  now: Date,
): Promise<ActionResult> {
  try {
    switch (input.action) {
      case "setup":
        return await setup(api);
      case "check":
        return (await propsProblem(api)) ?? { ok: true, message: "Set up." };
      case "prepare":
        return await prepare(api, now);
      case "currency":
        return await accountCurrency(api);
      default:
        break;
    }
    const dealId = String(input.dealId ?? "").trim();
    if (!/^\d+$/.test(dealId)) return { ok: false, message: "The card sent no deal." };
    if (input.action !== "save" && input.action !== "window" && input.action !== "quote") {
      return { ok: false, message: `Unknown action: ${String(input.action)}.` };
    }
    /* Each of these writes to the deal: only to the app's own properties */
    const problem = await propsProblem(api);
    if (problem) return problem;
    switch (input.action) {
      case "save":
        return await save(api, dealId, input.link ?? "", now);
      case "window":
        return await fromWindow(api, dealId, input.session ?? "", input.formId, now);
      case "quote":
        return await makeQuote(api, dealId, now);
    }
  } catch (error) {
    if (missingProperty(error)) return { ok: false, message: setupHint, setupNeeded: true };
    return { ok: false, message: error instanceof Error ? error.message : String(error) };
  }
}

/** HubSpot says a property the app writes does not exist: the setup has not run. */
function missingProperty(error: unknown): boolean {
  return (
    error instanceof HubSpotError &&
    error.status === 400 &&
    JSON.stringify(error.body ?? "").includes("PROPERTY_DOESNT_EXIST")
  );
}

/* ---------- Words ---------- */

/** "1 Dec 2026, 14:02 UTC" */
export function stamp(now: Date): string {
  const day = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return `${day}, ${time} UTC`;
}

export function money(value: number, currency: string | null | undefined): string {
  const amount = value.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency ? `${amount} ${currency}` : amount;
}

const hoursText = (hours: number) => `${Math.round(hours * 100) / 100}h`;

function number(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

const fullLink = (code: string) => `${siteUrl}#${code}`;

/* ---------- Deal ---------- */

async function readDeal(api: HubSpotApi, dealId: string): Promise<Props> {
  const names = [hubspotProps.dealName, hubspotProps.currency, ...Object.values(dealProps)];
  const deal = (await api(
    "GET",
    `/crm/v3/objects/deals/${dealId}?properties=${names.join(",")}`,
  )) as CrmObject;
  return deal.properties ?? {};
}

async function writeDeal(api: HubSpotApi, dealId: string, properties: Props): Promise<void> {
  await api("PATCH", `/crm/v3/objects/deals/${dealId}`, { properties });
}

async function associated(api: HubSpotApi, dealId: string, toType: string): Promise<string[]> {
  const ids: string[] = [];
  let after: string | undefined;
  do {
    const page = (await api(
      "GET",
      `/crm/v4/objects/deals/${dealId}/associations/${toType}?limit=500${after ? `&after=${after}` : ""}`,
    )) as { results?: { toObjectId: string | number }[]; paging?: { next?: { after?: string } } };
    for (const item of page.results ?? []) ids.push(String(item.toObjectId));
    after = page.paging?.next?.after;
  } while (after);
  return ids;
}

/* ---------- save ---------- */

async function save(
  api: HubSpotApi,
  dealId: string,
  link: string,
  now: Date,
): Promise<ActionResult> {
  const selection = selectionOf(link);
  if (!selection) {
    return { ok: false, message: "That link opens no estimate. Copy it again from the estimator." };
  }
  const result = quote(selection);
  const code = encodeSelection(result.selection);
  /* The same estimate again, such as the window card's Save to deal with nothing changed: the
     deal keeps its sentence, so a draft quote made from this estimate doesn't look out of date */
  const deal = await readDeal(api, dealId);
  if (
    deal[dealProps.link] === fullLink(code) &&
    deal[dealProps.hours] === String(result.totalHours)
  ) {
    return { ok: true, message: "The deal already has this estimate.", link: fullLink(code) };
  }
  const message = `${statusStarts.saved} ${stamp(now)}: ${result.label} package, ${hoursText(result.totalHours)}.`;
  await writeDeal(api, dealId, {
    [dealProps.link]: fullLink(code),
    [dealProps.hours]: String(result.totalHours),
    [dealProps.package]: result.label,
    [dealProps.status]: message,
  });
  return { ok: true, message, link: fullLink(code) };
}

/* ---------- The estimator window's save ---------- */

type Submission = { submittedAt?: number; values?: { name: string; value: string }[] };

async function findForm(api: HubSpotApi): Promise<string | null> {
  let after: string | undefined;
  for (let page = 0; page < 10; page++) {
    const list = (await api(
      "GET",
      `/marketing/v3/forms?limit=100${after ? `&after=${after}` : ""}`,
    )) as { results?: { id: string; name: string }[]; paging?: { next?: { after?: string } } };
    const found = list.results?.find((form) => form.name === saveForm.name);
    if (found) return found.id;
    after = list.paging?.next?.after;
    if (!after) break;
  }
  return null;
}

const noForm = `There is no form named "${saveForm.name}" yet. Open the estimator again: that makes it.`;

/** The account's own currency, which HubSpot gives a deal and a quote with no currency of their
    own. The account details need no scope of their own. */
async function accountCurrency(api: HubSpotApi): Promise<ActionResult> {
  const details = (await api("GET", "/account-info/v3/details")) as { companyCurrency?: string };
  const currency = details?.companyCurrency;
  if (!currency) return { ok: false, message: "HubSpot gave no currency for the account." };
  return { ok: true, message: currency, currency };
}

/** Card A's form: found, or made the first time. Only card A uses forms, so the setup leaves the
    form to this action, and the app needs the forms scope only while card A is on. */
async function prepare(api: HubSpotApi, now: Date): Promise<ActionResult> {
  const found = await findForm(api);
  if (found) return { ok: true, message: "Ready.", formId: found };
  try {
    const made = (await api("POST", "/marketing/v3/forms", formBody(now))) as { id: string };
    return { ok: true, message: `Made the form "${saveForm.name}".`, formId: made.id };
  } catch (error) {
    return {
      ok: false,
      message:
        `Could not make the form "${saveForm.name}" (${error instanceof Error ? error.message : error}). ` +
        `Make it by hand in Marketing, Forms: one field, Message, and no email field.`,
    };
  }
}

/** What the window sends: the session the card opened it with, the deal and the link. */
export type WindowSave = { session: string; deal: string; link: string };

export function readWindowSave(text: string): WindowSave | null {
  try {
    const value = JSON.parse(text) as Partial<WindowSave>;
    if (typeof value.session !== "string" || typeof value.link !== "string") return null;
    return { session: value.session, deal: String(value.deal ?? ""), link: value.link };
  } catch {
    return null;
  }
}

async function fromWindow(
  api: HubSpotApi,
  dealId: string,
  session: string,
  formId: string | undefined,
  now: Date,
): Promise<ActionResult> {
  if (!/^[\w-]{8,}$/.test(session)) return { ok: false, message: "The card sent no session." };
  /* The ID goes into the path */
  if (formId && !/^[\w-]+$/.test(formId)) {
    return { ok: false, message: "The card sent a wrong form ID." };
  }
  const form = formId || (await findForm(api));
  if (!form) return { ok: false, message: noForm };
  /* A submission can take a moment to show in HubSpot's list: look again a few times */
  for (const delay of windowRetryDelays) {
    if (delay > 0) await sleep(delay);
    const page = (await api("GET", `/form-integrations/v1/submissions/forms/${form}?limit=50`)) as {
      results?: Submission[];
    };
    for (const submission of page.results ?? []) {
      const text = submission.values?.find((value) => value.name === saveForm.field)?.value;
      const sent = text ? readWindowSave(text) : null;
      if (sent?.session === session && sent.deal === dealId) {
        return save(api, dealId, sent.link, now);
      }
    }
  }
  return { ok: false, quiet: true, message: "The estimator window sent no save. Nothing changed." };
}

/** How long to wait before each look at the form's submissions, in ms: 7.5 s in all, inside the
    function's 15 s. Tests set it to no waits. */
export const windowRetryDelays: number[] = [0, 1500, 2500, 3500];

let sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** For the tests: wait for nothing. */
export function noWaits(): void {
  windowRetryDelays.splice(0, windowRetryDelays.length, 0, 0);
  sleep = async () => {};
}

/* ---------- quote ---------- */

/** HubSpot merges equal inputs of a batch, so each line carries its place too. */
function lineInput(line: QuoteLine, position: number, currency: string | null | undefined) {
  return {
    [hubspotProps.lineName]: line.name,
    [hubspotProps.quantity]: String(line.quantity),
    [hubspotProps.price]: String(line.price),
    [hubspotProps.discountPercent]: String(line.discountPercent),
    [hubspotProps.position]: String(position),
    ...(currency ? { [hubspotProps.lineCurrency]: currency } : {}),
  };
}

async function createLines(
  api: HubSpotApi,
  inputs: { properties: Props; associations?: unknown[] }[],
): Promise<string[]> {
  const ids: string[] = [];
  for (let at = 0; at < inputs.length; at += 100) {
    const batch = inputs.slice(at, at + 100);
    const answer = (await api("POST", "/crm/v3/objects/line_items/batch/create", {
      inputs: batch,
    })) as { results?: CrmObject[] };
    const made = answer.results ?? [];
    if (made.length !== batch.length) {
      throw new Error(`HubSpot made ${made.length} of ${batch.length} line items.`);
    }
    /* The answer's order is not promised: match each by its place, else take the answer's order */
    const byPosition = new Map(
      made.map((item) => [item.properties?.[hubspotProps.position], item.id]),
    );
    batch.forEach((input, index) => {
      const id = byPosition.get(input.properties[hubspotProps.position]) ?? made[index]?.id;
      if (id) ids.push(id);
    });
  }
  return ids;
}

async function archiveLines(api: HubSpotApi, ids: readonly string[]): Promise<void> {
  for (let at = 0; at < ids.length; at += 100) {
    await api("POST", "/crm/v3/objects/line_items/batch/archive", {
      inputs: ids.slice(at, at + 100).map((id) => ({ id })),
    });
  }
}

async function readLines(api: HubSpotApi, ids: readonly string[]): Promise<CrmObject[]> {
  const out: CrmObject[] = [];
  for (let at = 0; at < ids.length; at += 100) {
    const answer = (await api("POST", "/crm/v3/objects/line_items/batch/read", {
      properties: [...copiedLineProps, hubspotProps.position],
      inputs: ids.slice(at, at + 100).map((id) => ({ id })),
    })) as { results?: CrmObject[] };
    out.push(...(answer.results ?? []));
  }
  return out;
}

/** A line someone added to the deal, as the quote's copy of it: as it is, with no discount added. */
function copyOf(line: CrmObject, position: number, currency: string | null | undefined): Props {
  const properties: Props = {};
  for (const name of copiedLineProps) {
    const value = line.properties[name];
    if (value !== null && value !== undefined && value !== "") properties[name] = value;
  }
  properties[hubspotProps.position] = String(position);
  if (currency) properties[hubspotProps.lineCurrency] = currency;
  return properties;
}

/** Deletes the deal's last draft quote, once the new one is made: a new quote that fails leaves
    the old one. A quote that was sent stays. */
async function oldQuote(api: HubSpotApi, dealId: string, quoteId: string): Promise<string> {
  /* Only a quote's own ID: people can edit the property on the deal, and it goes into the path
     ("../deals/555" would reach a deal) */
  if (!/^\d+$/.test(quoteId)) return "";
  /* Only a quote of this deal: the property could name another deal's quote */
  if (!(await associated(api, dealId, "quotes")).includes(quoteId)) return "";
  try {
    const found = (await api(
      "GET",
      `/crm/v3/objects/quotes/${quoteId}?properties=hs_status`,
    )) as CrmObject;
    if ((found.properties.hs_status ?? "DRAFT") === "DRAFT") {
      await api("DELETE", `/crm/v3/objects/quotes/${quoteId}`);
      return "";
    }
    return ` Quote ${quoteId} was already sent, so it stays.`;
  } catch (error) {
    if (isNotFound(error)) return "";
    throw error;
  }
}

/** Only from the estimate saved on the deal: the cards save it first, with Save estimate or the
    estimator's Save to deal. */
async function makeQuote(api: HubSpotApi, dealId: string, now: Date): Promise<ActionResult> {
  const deal = await readDeal(api, dealId);
  const notDone = async (problem: string): Promise<ActionResult> => {
    const message = `${statusStarts.notDone} ${stamp(now)}: ${problem}`;
    await writeDeal(api, dealId, { [dealProps.status]: message });
    return { ok: false, message };
  };
  if (!deal[dealProps.link]) {
    return notDone("the deal has no estimate yet. Save one first.");
  }
  const lines = estimateLines({
    link: deal[dealProps.link] ?? "",
    rate: number(deal[dealProps.rate]),
    extraPercent: number(deal[dealProps.extra]),
    dealName: deal[hubspotProps.dealName] ?? "",
    today: now,
  });
  if (!lines.ok) return notDone(lines.problem);
  const [contactIds, lineIds] = await Promise.all([
    associated(api, dealId, "contacts"),
    associated(api, dealId, "line_items"),
  ]);
  const contactId = contactIds[0];
  if (!contactId) return notDone("the deal has no contact, and a quote needs one.");
  const currency = deal[hubspotProps.currency];

  /* The deal's lines: the app's own are replaced, the ones people added stay */
  const ours = ownLineIds(deal[dealProps.lineIds]);
  const oldOurs = lineIds.filter((id) => ours.has(id));
  const added = addedLines(
    await readLines(
      api,
      lineIds.filter((id) => !ours.has(id)),
    ),
    deal[dealProps.lineIds],
  );
  const own = [
    ...lines.lines,
    ...(lines.discountNote ? [lines.discountNote] : []),
    ...lines.editionNotes,
  ];
  await archiveLines(api, oldOurs);
  const dealLineIds = await createLines(
    api,
    own.map((line, index) => ({
      properties: lineInput(line, index + 1, currency),
      associations: [{ to: { id: dealId }, types: defined(lineToDeal) }],
    })),
  );
  /* Kept on the deal at once: if a later step fails, the next quote still knows these lines are the
     app's, and doesn't copy them as lines added by hand */
  await writeDeal(api, dealId, { [dealProps.lineIds]: dealLineIds.join(",") });

  /* The quote's own copies, in its order: the estimate, its discount note, the lines people
     added, then what HubSpot costs */
  const copies: Props[] = [];
  for (const line of lines.lines) copies.push(lineInput(line, copies.length + 1, currency));
  if (lines.discountNote) copies.push(lineInput(lines.discountNote, copies.length + 1, currency));
  for (const line of added) copies.push(copyOf(line, copies.length + 1, currency));
  for (const line of lines.editionNotes) copies.push(lineInput(line, copies.length + 1, currency));
  const copyIds = await createLines(
    api,
    copies.map((properties) => ({ properties })),
  );

  let quoteId: string;
  try {
    const made = (await api("POST", "/crm/v3/objects/quotes", {
      properties: {
        hs_title: lines.title,
        hs_expiration_date: lines.endDate,
        hs_template_type: "CPQ_QUOTE",
        ...(currency ? { hs_currency: currency } : {}),
      },
      associations: [
        { to: { id: dealId }, types: defined(quoteToDeal) },
        { to: { id: contactId }, types: defined(quoteToContact) },
        ...copyIds.map((id) => ({ to: { id }, types: defined(quoteToLine) })),
      ],
    })) as CrmObject;
    quoteId = made.id;
  } catch (error) {
    /* No quote: its copies would be left over */
    await archiveLines(api, copyIds).catch(() => undefined);
    throw error;
  }
  /* The new quote is made: an old one that can't be deleted must not keep the deal from it */
  const oldId = deal[dealProps.quoteId] ?? "";
  const kept = await oldQuote(api, dealId, oldId).catch(
    () => ` Quote ${oldId} could not be deleted: delete it by hand.`,
  );

  const addedTotal = linesTotal(added.map(addedLine));
  const discounts = [
    lines.aiPercent > 0 ? `${lines.aiPercent}% AI design` : "",
    lines.extraPercent > 0 ? `${lines.extraPercent}% extra` : "",
  ]
    .filter(Boolean)
    .join(" + ");
  const message =
    `${statusStarts.quoted} ${stamp(now)}: ${copies.length} lines` +
    `${discounts ? `, ${discounts}` : ""}, ${money(lines.total + addedTotal, currency)}.${kept}`;
  await writeDeal(api, dealId, {
    [dealProps.status]: message,
    [dealProps.hours]: String(lines.hours),
    [dealProps.package]: lines.packageLabel,
    [dealProps.quoteId]: quoteId,
  });
  return { ok: true, message, quoteId };
}

/* ---------- setup ---------- */

/** The form's fields and settings, as HubSpot's forms API takes them. */
function formBody(now: Date) {
  return {
    name: saveForm.name,
    formType: "hubspot",
    archived: false,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    fieldGroups: [
      {
        groupType: "default_group",
        richTextType: "text",
        fields: [
          {
            objectTypeId: "0-1",
            name: saveForm.field,
            label: "Estimate",
            fieldType: "multi_line_text",
            required: false,
            hidden: false,
            dependentFields: [],
          },
        ],
      },
    ],
    configuration: {
      allowLinkToResetKnownValues: false,
      archivable: true,
      cloneable: true,
      createNewContactForNewEmail: false,
      editable: true,
      language: "en",
      lifecycleStages: [],
      notifyContactOwner: false,
      notifyRecipients: [],
      postSubmitAction: { type: "thank_you", value: "Saved" },
      prePopulateKnownValues: false,
      recaptchaEnabled: false,
    },
    displayOptions: {
      renderRawHtml: false,
      submitButtonText: "Save",
      theme: "default_style",
      style: {
        backgroundWidth: "100%",
        fontFamily: "arial, helvetica, sans-serif",
        helpTextColor: "#7C98B6",
        helpTextSize: "11px",
        labelTextColor: "#33475B",
        labelTextSize: "13px",
        legalConsentTextColor: "#33475B",
        legalConsentTextSize: "14px",
        submitAlignment: "left",
        submitColor: "#FF7A59",
        submitFontColor: "#FFFFFF",
        submitSize: "12px",
      },
    },
    legalConsentOptions: { type: "none" },
  };
}

/** HubSpot answers 409 to a property or a group that is already there. */
const alreadyThere = (error: unknown) => error instanceof HubSpotError && error.status === 409;

/** Makes one property or group; false when it was already there. */
async function make(api: HubSpotApi, path: string, body: unknown): Promise<boolean> {
  try {
    await api("POST", path, body);
    return true;
  } catch (error) {
    if (alreadyThere(error)) return false;
    throw error;
  }
}

type PropInfo = { name: string; label?: string; groupName?: string; type?: string };

/** The app's deal properties as the account has them. Missing: setup makes them. Foreign: a
    property with one of the app's names that the app didn't make (another group or type), so it
    belongs to something else and the app must never write to it. */
export async function ownProps(api: HubSpotApi): Promise<{
  missing: (typeof dealPropDefs)[number][];
  foreign: string[];
}> {
  const list = (await api("GET", "/crm/v3/properties/deals")) as { results?: PropInfo[] };
  const byName = new Map((list.results ?? []).map((prop) => [prop.name, prop]));
  const missing: (typeof dealPropDefs)[number][] = [];
  const foreign: string[] = [];
  for (const def of dealPropDefs) {
    const have = byName.get(def.name);
    if (!have) missing.push(def);
    else if (have.groupName !== propertyGroup.name || have.type !== def.type) {
      foreign.push(
        `"${have.label ?? def.name}" (${def.name}, group ${have.groupName ?? "none"}, type ${have.type ?? "none"})`,
      );
    }
  }
  return { missing, foreign };
}

const foreignMessage = (foreign: string[]) =>
  `The app stopped: the account already has deal properties with its names, made for something ` +
  `else: ${foreign.join(", ")}. The app won't write to them. Tell the developer.`;

/** Before an action writes to the deal: the app's properties must all be there, and be its own. */
async function propsProblem(api: HubSpotApi): Promise<ActionResult | null> {
  const { missing, foreign } = await ownProps(api);
  if (foreign.length > 0) return { ok: false, message: foreignMessage(foreign) };
  if (missing.length > 0) return { ok: false, message: setupHint, setupNeeded: true };
  return null;
}

/** Makes the property group and the deal properties that are missing. It first checks the ones
    already there: one with an app's name that the app didn't make stops the setup, before it
    makes anything. */
async function setup(api: HubSpotApi): Promise<ActionResult> {
  const { missing, foreign } = await ownProps(api);
  if (foreign.length > 0) {
    return {
      ok: false,
      message: "Set up stopped. Nothing was made.",
      report: [foreignMessage(foreign)],
    };
  }
  const report: string[] = [];
  const group = { name: propertyGroup.name, label: propertyGroup.label, displayOrder: -1 };
  if (await make(api, "/crm/v3/properties/deals/groups", group)) {
    report.push(`Made the deal property group "${propertyGroup.label}".`);
  }
  let refused = false;
  for (const def of missing) {
    const made = await make(api, "/crm/v3/properties/deals", {
      name: def.name,
      label: def.label,
      type: def.type,
      fieldType: def.fieldType,
      groupName: propertyGroup.name,
      description: def.description,
      ...(def.numberDisplayHint ? { numberDisplayHint: def.numberDisplayHint } : {}),
    });
    if (made) report.push(`Made the deal property "${def.label}" (${def.name}).`);
    else refused = true;
  }
  /* "Already there" for a property the list didn't have: another setup made it meanwhile, or
     HubSpot keeps the name for something the list doesn't show. Only the first is done. */
  if (refused) {
    const after = await ownProps(api);
    if (after.foreign.length > 0) {
      return {
        ok: false,
        message: "Set up stopped.",
        report: [...report, foreignMessage(after.foreign)],
      };
    }
    if (after.missing.length > 0) {
      const names = after.missing.map((def) => def.name).join(", ");
      return {
        ok: false,
        message: "Set up stopped.",
        report: [
          ...report,
          `HubSpot says these names are taken, but doesn't list them: ${names}. An archived ` +
            `deal property may have one: look in Settings, Properties, Archived properties.`,
        ],
      };
    }
  }
  if (report.length === 0) report.push("Everything was already set up.");
  return { ok: true, message: "Set up.", report };
}
