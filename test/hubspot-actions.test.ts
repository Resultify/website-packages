/* What the app's function does in HubSpot (src/hubspot/actions.ts), against a fake HubSpot that
   keeps deals, line items, quotes, properties and form submissions in memory, and answers the
   calls the function makes as HubSpot's API does. */
import { beforeEach, describe, expect, test } from "bun:test";
import { type ActionInput, noWaits, runAction } from "../src/hubspot/actions.ts";
import { HubSpotError, type HubSpotApi, type Method } from "../src/hubspot/api.ts";
import { estimateLines } from "../src/hubspot/lines.ts";
import { dealPropDefs, dealProps, saveForm } from "../src/hubspot/names.ts";
import { encodeSelection, quote, selectionForShape, withDesign } from "../src/quote.ts";
import { useAiBands } from "./hubspot-fixture.ts";

useAiBands();
noWaits();

type Obj = {
  id: string;
  properties: Record<string, string>;
  assoc: { id: string; type: number }[];
};

class FakeHubSpot {
  next = 1000;
  deals = new Map<string, Obj>();
  lines = new Map<string, Obj>();
  quotes = new Map<string, Obj>();
  dealContacts = new Map<string, string[]>();
  /** The account's deal properties: name → group and type */
  dealPropNames = new Map<string, { groupName: string; type: string }>([
    ["dealname", { groupName: "dealinformation", type: "string" }],
    ["deal_currency_code", { groupName: "dealinformation", type: "enumeration" }],
    ["amount", { groupName: "dealinformation", type: "number" }],
  ]);
  groups = new Set<string>(["dealinformation"]);
  /** Names HubSpot says are taken but doesn't list, as an archived property's. */
  hiddenPropNames = new Set<string>();
  /** Names another setup makes just before this one asks: made as the app's, then 409. */
  racedPropNames = new Set<string>();
  forms: { id: string; name: string }[] = [];
  submissions: { submittedAt: number; values: { name: string; value: string }[] }[] = [];
  calls: string[] = [];
  /** HubSpot refuses the next new quote. */
  failQuote = false;
  /** HubSpot refuses the next delete of a quote. */
  failDelete = false;

  id(): string {
    this.next += 1;
    return String(this.next);
  }

  addDeal(properties: Record<string, string>, contacts = ["501"]): string {
    const id = this.id();
    this.deals.set(id, { id, properties: { ...properties }, assoc: [] });
    this.dealContacts.set(id, contacts);
    return id;
  }

  /** A line someone added to the deal by hand. */
  addLine(dealId: string, properties: Record<string, string>): string {
    const id = this.id();
    this.lines.set(id, { id, properties: { ...properties }, assoc: [{ id: dealId, type: 20 }] });
    return id;
  }

  dealLines(dealId: string): Obj[] {
    return [...this.lines.values()].filter((line) =>
      line.assoc.some((item) => item.id === dealId && item.type === 20),
    );
  }

  setUp(): void {
    for (const def of dealPropDefs) {
      this.dealPropNames.set(def.name, { groupName: "website_estimate", type: def.type });
    }
    this.groups.add("website_estimate");
    this.forms.push({ id: "form-1", name: saveForm.name });
  }

  api: HubSpotApi = async (method: Method, path: string, body?: unknown) => {
    this.calls.push(`${method} ${path.split("?")[0]}`);
    const input = body as Record<string, unknown> | undefined;
    const [route = "", query = ""] = path.split("?");
    const params = new URLSearchParams(query);
    let match: RegExpMatchArray | null;

    if ((match = route.match(/^\/crm\/v3\/objects\/deals\/(\d+)$/))) {
      const deal = this.deals.get(match[1] ?? "");
      if (!deal) throw new HubSpotError(404, { message: "no deal" }, path);
      if (method === "GET") {
        const names = (params.get("properties") ?? "").split(",");
        const properties: Record<string, string | null> = {};
        for (const name of names) {
          if (this.dealPropNames.has(name)) properties[name] = deal.properties[name] ?? null;
        }
        return { id: deal.id, properties };
      }
      if (method === "PATCH") {
        const properties = (input?.properties ?? {}) as Record<string, string>;
        const unknown = Object.keys(properties).filter((name) => !this.dealPropNames.has(name));
        if (unknown.length > 0) {
          throw new HubSpotError(
            400,
            {
              message: "Property values were not valid",
              errors: [{ code: "PROPERTY_DOESNT_EXIST" }],
            },
            path,
          );
        }
        Object.assign(deal.properties, properties);
        return { id: deal.id, properties: deal.properties };
      }
    }
    if ((match = route.match(/^\/crm\/v4\/objects\/deals\/(\d+)\/associations\/(\w+)$/))) {
      const dealId = match[1] ?? "";
      const ids =
        match[2] === "contacts"
          ? (this.dealContacts.get(dealId) ?? [])
          : match[2] === "quotes"
            ? [...this.quotes.values()]
                .filter((found) => found.assoc.some((link) => link.id === dealId))
                .map((found) => found.id)
            : this.dealLines(dealId).map((line) => line.id);
      return { results: ids.map((id) => ({ toObjectId: Number(id) })) };
    }
    if (route === "/crm/v3/objects/line_items/batch/read") {
      const ids = (input?.inputs as { id: string }[]).map((item) => item.id);
      return {
        results: ids.flatMap((id) => {
          const line = this.lines.get(id);
          return line ? [{ id, properties: line.properties }] : [];
        }),
      };
    }
    if (route === "/crm/v3/objects/line_items/batch/archive") {
      for (const item of input?.inputs as { id: string }[]) this.lines.delete(item.id);
      return undefined;
    }
    if (route === "/crm/v3/objects/line_items/batch/create") {
      const made = (
        input?.inputs as { properties: Record<string, string>; associations?: never[] }[]
      ).map((item) => {
        const id = this.id();
        const assoc = (item.associations ?? []).map(
          (link: { to: { id: string }; types: { associationTypeId: number }[] }) => ({
            id: link.to.id,
            type: link.types[0]?.associationTypeId ?? 0,
          }),
        );
        const line = { id, properties: { ...item.properties }, assoc };
        this.lines.set(id, line);
        return { id, properties: line.properties };
      });
      /* HubSpot does not promise the order */
      return { results: made.reverse() };
    }
    if ((match = route.match(/^\/crm\/v3\/objects\/quotes\/(\d+)$/))) {
      const found = this.quotes.get(match[1] ?? "");
      if (!found) throw new HubSpotError(404, { message: "no quote" }, path);
      if (method === "DELETE") {
        if (this.failDelete) {
          this.failDelete = false;
          throw new HubSpotError(500, { message: "down" }, path);
        }
        this.quotes.delete(found.id);
        return undefined;
      }
      return { id: found.id, properties: found.properties };
    }
    if (route === "/crm/v3/objects/quotes" && method === "POST") {
      if (this.failQuote) {
        this.failQuote = false;
        throw new HubSpotError(500, { message: "down" }, path);
      }
      const id = this.id();
      const assoc = (
        input?.associations as { to: { id: string }; types: { associationTypeId: number }[] }[]
      ).map((link) => ({ id: link.to.id, type: link.types[0]?.associationTypeId ?? 0 }));
      this.quotes.set(id, {
        id,
        properties: { hs_status: "DRAFT", ...(input?.properties as Record<string, string>) },
        assoc,
      });
      return { id };
    }
    if (route === "/marketing/v3/forms" && method === "GET") return { results: this.forms };
    if (route === "/marketing/v3/forms" && method === "POST") {
      const form = { id: "form-new", name: String(input?.name) };
      this.forms.push(form);
      return form;
    }
    if ((match = route.match(/^\/form-integrations\/v1\/submissions\/forms\/([\w-]+)$/))) {
      return { results: [...this.submissions].reverse() };
    }
    /* HubSpot says 409 to a property or a group that is already there */
    if (route === "/crm/v3/properties/deals/groups" && method === "POST") {
      const name = String(input?.name);
      if (this.groups.has(name)) throw new HubSpotError(409, { message: "exists" }, path);
      this.groups.add(name);
      return input;
    }
    if (route === "/crm/v3/properties/deals" && method === "GET") {
      return {
        results: [...this.dealPropNames].map(([name, info]) => ({ name, label: name, ...info })),
      };
    }
    if (route === "/crm/v3/properties/deals" && method === "POST") {
      const name = String(input?.name);
      if (this.racedPropNames.has(name)) {
        this.dealPropNames.set(name, { groupName: "website_estimate", type: String(input?.type) });
      }
      if (this.dealPropNames.has(name) || this.hiddenPropNames.has(name)) {
        throw new HubSpotError(409, { message: "exists" }, path);
      }
      this.dealPropNames.set(name, {
        groupName: String(input?.groupName),
        type: String(input?.type),
      });
      return input;
    }
    if (route === "/account-info/v3/details" && method === "GET") {
      return { portalId: 149896402, companyCurrency: "EUR" };
    }
    throw new Error(`The fake has no ${method} ${path}`);
  };
}

const now = new Date("2026-12-01T14:02:00Z");
let hub: FakeHubSpot;
const run = (input: ActionInput) => runAction(hub.api, input, now);
const aiCode = encodeSelection(
  quote(withDesign(selectionForShape("essential"), "ai-design")).selection,
);
const link = `https://resultify.github.io/website-packages/#${aiCode}`;

beforeEach(() => {
  hub = new FakeHubSpot();
});

test("currency: the account's own, for a deal with no currency of its own", async () => {
  expect(await run({ action: "currency" })).toMatchObject({ ok: true, currency: "EUR" });
});

describe("setup", () => {
  test("makes the property group and every deal property; again, nothing", async () => {
    const first = await run({ action: "setup" });
    expect(first.ok).toBe(true);
    expect(hub.groups.has("website_estimate")).toBe(true);
    for (const def of dealPropDefs) expect(hub.dealPropNames.has(def.name)).toBe(true);
    expect(first.report).toHaveLength(1 + dealPropDefs.length);
    const again = await run({ action: "setup" });
    expect(again).toMatchObject({ ok: true, report: ["Everything was already set up."] });
  });

  test("makes no form: only card A needs it, and the app has no forms scope", async () => {
    await run({ action: "setup" });
    expect(hub.calls.filter((call) => call.includes("forms"))).toEqual([]);
    expect(hub.forms).toEqual([]);
  });

  test("some of its properties already there: makes only the others", async () => {
    const [first, ...rest] = dealPropDefs;
    hub.dealPropNames.set(first?.name ?? "", { groupName: "website_estimate", type: "string" });
    const result = await run({ action: "setup" });
    expect(result.ok).toBe(true);
    expect(result.report?.join(" ")).not.toContain(`(${first?.name})`);
    for (const def of rest) expect(result.report?.join(" ")).toContain(`(${def.name})`);
  });

  test("a property with an app's name made for something else: stops, makes nothing", async () => {
    hub.dealPropNames.set(dealProps.hours, { groupName: "sales", type: "enumeration" });
    const before = new Map(hub.dealPropNames);
    const result = await run({ action: "setup" });
    expect(result.ok).toBe(false);
    expect(result.report?.join(" ")).toContain(`${dealProps.hours}, group sales, type enumeration`);
    expect(hub.dealPropNames).toEqual(before);
    expect(hub.groups.has("website_estimate")).toBe(false);
  });

  test("check: a card that opens learns whether the app is set up, and changes nothing", async () => {
    expect(await run({ action: "check" })).toMatchObject({ ok: false, setupNeeded: true });
    hub.setUp();
    expect(await run({ action: "check" })).toMatchObject({ ok: true });
    hub.dealPropNames.set(dealProps.link, { groupName: "sales", type: "string" });
    const clash = await run({ action: "check" });
    expect(clash.ok).toBe(false);
    expect(clash.setupNeeded).toBeUndefined();
    expect(clash.message).toContain(dealProps.link);
    expect(hub.calls.filter((call) => !call.startsWith("GET"))).toEqual([]);
  });

  test("HubSpot says a name is taken that its list lacks: stops and names it", async () => {
    hub.hiddenPropNames.add(dealProps.status);
    const result = await run({ action: "setup" });
    expect(result.ok).toBe(false);
    expect(result.report?.join(" ")).toContain(`doesn't list them: ${dealProps.status}.`);
    expect((await run({ action: "check" })).setupNeeded).toBe(true);
  });

  test("another setup made a property meanwhile: done", async () => {
    hub.racedPropNames.add(dealProps.status);
    const result = await run({ action: "setup" });
    expect(result.ok).toBe(true);
    expect(result.report?.join(" ")).not.toContain(`(${dealProps.status})`);
    expect((await run({ action: "check" })).ok).toBe(true);
  });

  test("the same name and group but another type is not the app's either", async () => {
    hub.setUp();
    hub.dealPropNames.set(dealProps.rate, { groupName: "website_estimate", type: "string" });
    expect((await run({ action: "setup" })).ok).toBe(false);
  });

  test("another refusal than 'already there' stops the setup with HubSpot's words", async () => {
    hub.api = async (_method, path) => {
      throw new HubSpotError(
        403,
        { message: "This app hasn't been granted all required scopes" },
        path,
      );
    };
    const result = await run({ action: "setup" });
    expect(result.ok).toBe(false);
    expect(result.message).toContain("403");
  });
});

describe("save", () => {
  test("writes the link, hours, package and a status", async () => {
    hub.setUp();
    const deal = hub.addDeal({ dealname: "Acme" });
    const result = await run({ action: "save", dealId: deal, link: aiCode });
    expect(result.ok).toBe(true);
    const saved = hub.deals.get(deal)?.properties ?? {};
    expect(saved[dealProps.link]).toBe(link);
    expect(saved[dealProps.hours]).toBe(
      String(quote(withDesign(selectionForShape("essential"), "ai-design")).totalHours),
    );
    expect(saved[dealProps.package]).toBe("Essential");
    expect(saved[dealProps.status]).toStartWith(
      "Estimate saved 1 Dec 2026, 14:02 UTC: Essential package",
    );
  });

  test("the same estimate again: the deal keeps its sentence", async () => {
    hub.setUp();
    const deal = hub.addDeal({ dealname: "Acme" });
    await run({ action: "save", dealId: deal, link: aiCode });
    const saved = hub.deals.get(deal)?.properties ?? {};
    saved[dealProps.status] = "Draft quote made 1 Dec 2026, 14:00 UTC: 30 lines.";
    const again = await run({ action: "save", dealId: deal, link: aiCode });
    expect(again).toMatchObject({ ok: true, message: "The deal already has this estimate." });
    expect(saved[dealProps.status]).toBe("Draft quote made 1 Dec 2026, 14:00 UTC: 30 lines.");
  });

  test("before the setup: the card is told to run it", async () => {
    const deal = hub.addDeal({ dealname: "Acme" });
    const result = await run({ action: "save", dealId: deal, link: aiCode });
    expect(result).toMatchObject({ ok: false, setupNeeded: true });
  });

  test("a property with an app's name made for something else: save and quote write nothing", async () => {
    hub.setUp();
    hub.dealPropNames.set(dealProps.status, { groupName: "sales", type: "string" });
    const deal = hub.addDeal({ dealname: "Acme", [dealProps.status]: "theirs" });
    for (const input of [
      { action: "save", dealId: deal, link: aiCode },
      { action: "quote", dealId: deal },
    ]) {
      const result = await run(input);
      expect(result.ok).toBe(false);
      expect(result.message).toContain(dealProps.status);
    }
    expect(hub.deals.get(deal)?.properties).toEqual({
      dealname: "Acme",
      [dealProps.status]: "theirs",
    });
    expect(hub.calls.filter((call) => !call.startsWith("GET"))).toEqual([]);
  });

  test("a link that opens nothing changes nothing", async () => {
    hub.setUp();
    const deal = hub.addDeal({ dealname: "Acme" });
    const result = await run({ action: "save", dealId: deal, link: "nope!" });
    expect(result.ok).toBe(false);
    expect(hub.deals.get(deal)?.properties[dealProps.link]).toBeUndefined();
  });
});

describe("the estimator window's save", () => {
  test("prepare makes card A's form the first time, then finds it", async () => {
    const first = await run({ action: "prepare" });
    expect(first).toMatchObject({ ok: true, formId: "form-new" });
    expect(hub.forms.map((form) => form.name)).toEqual([saveForm.name]);
    expect(await run({ action: "prepare" })).toMatchObject({ ok: true, formId: "form-new" });
    expect(hub.forms).toHaveLength(1);
  });

  test("the save with this card's session is saved to the deal", async () => {
    hub.setUp();
    const deal = hub.addDeal({ dealname: "Acme" });
    hub.submissions.push(
      {
        submittedAt: 1,
        values: [
          {
            name: "message",
            value: JSON.stringify({ session: "other-session-1", deal, link: "x" }),
          },
        ],
      },
      {
        submittedAt: 2,
        values: [
          { name: "message", value: JSON.stringify({ session: "card-session-1", deal, link }) },
        ],
      },
    );
    expect((await run({ action: "prepare" })).formId).toBe("form-1");
    const result = await run({
      action: "window",
      dealId: deal,
      session: "card-session-1",
      formId: "form-1",
    });
    expect(result.ok).toBe(true);
    expect(hub.deals.get(deal)?.properties[dealProps.link]).toBe(link);
  });

  test("no save, or one for another deal: nothing changes", async () => {
    hub.setUp();
    const deal = hub.addDeal({ dealname: "Acme" });
    hub.submissions.push({
      submittedAt: 1,
      values: [
        {
          name: "message",
          value: JSON.stringify({ session: "card-session-1", deal: "999", link }),
        },
      ],
    });
    const result = await run({ action: "window", dealId: deal, session: "card-session-1" });
    expect(result).toMatchObject({ ok: false, quiet: true });
    expect(hub.deals.get(deal)?.properties[dealProps.link]).toBeUndefined();
  });
});

describe("quote", () => {
  const ready = (extra: Record<string, string> = {}) => {
    hub.setUp();
    return hub.addDeal({
      dealname: "Acme website",
      deal_currency_code: "EUR",
      [dealProps.link]: link,
      [dealProps.rate]: "100",
      ...extra,
    });
  };

  test("a first quote: the deal's lines, a draft quote with its own copies, the status", async () => {
    const deal = ready({ [dealProps.extra]: "10" });
    const result = await run({ action: "quote", dealId: deal });
    expect(result.ok).toBe(true);
    const lines = estimateLines({
      link,
      rate: 100,
      extraPercent: 10,
      dealName: "Acme website",
      today: now,
    });
    if (!lines.ok) throw new Error(lines.problem);
    const own = lines.lines.length + 1 + lines.editionNotes.length;
    expect(hub.dealLines(deal)).toHaveLength(own);

    const made = hub.quotes.get(result.quoteId ?? "");
    expect(made?.properties).toMatchObject({
      hs_title: "Acme website · Essential package",
      hs_expiration_date: "2026-12-31",
      hs_template_type: "CPQ_QUOTE",
      hs_currency: "EUR",
    });
    const types = (type: number) => made?.assoc.filter((item) => item.type === type) ?? [];
    expect(types(64).map((item) => item.id)).toEqual([deal]);
    expect(types(69).map((item) => item.id)).toEqual(["501"]);
    const copies = types(67).map((item) => hub.lines.get(item.id));
    expect(copies).toHaveLength(own);
    /* Copies, not the deal's own lines, in the quote's order */
    expect(copies.every((line) => line?.assoc.length === 0)).toBe(true);
    const ordered = [...copies].sort(
      (a, b) =>
        Number(a?.properties.hs_position_on_quote) - Number(b?.properties.hs_position_on_quote),
    );
    expect(ordered.map((line) => line?.properties.name)).toEqual([
      ...lines.lines.map((line) => line.name),
      lines.discountNote?.name,
      ...lines.editionNotes.map((line) => line.name),
    ]);
    expect(ordered[0]?.properties.hs_discount_percentage).toBe(String(lines.aiPercent + 10));

    const deal1 = hub.deals.get(deal)?.properties ?? {};
    expect(deal1[dealProps.quoteId]).toBe(result.quoteId);
    expect(deal1[dealProps.lineIds]?.split(",")).toHaveLength(own);
    expect(deal1[dealProps.status]).toBe(
      `Draft quote made 1 Dec 2026, 14:02 UTC: ${own} lines, ${lines.aiPercent}% AI design + 10% extra, ${lines.total.toLocaleString("en-GB", { minimumFractionDigits: 2 })} EUR.`,
    );
  });

  test("again: the old estimate lines and the old draft go, a line added by hand stays and is copied as it is", async () => {
    const deal = ready();
    const first = await run({ action: "quote", dealId: deal });
    const oldLines = hub.deals.get(deal)?.properties[dealProps.lineIds]?.split(",") ?? [];
    const hand = hub.addLine(deal, {
      name: "Hosting, 1 year",
      quantity: "1",
      price: "240",
      hs_discount_percentage: "5",
    });
    const second = await run({ action: "quote", dealId: deal });
    expect(second.ok).toBe(true);
    expect(hub.quotes.has(first.quoteId ?? "")).toBe(false);
    for (const id of oldLines) expect(hub.lines.has(id)).toBe(false);
    expect(hub.lines.has(hand)).toBe(true);
    const copies = (hub.quotes.get(second.quoteId ?? "")?.assoc ?? [])
      .filter((item) => item.type === 67)
      .map((item) => hub.lines.get(item.id)?.properties ?? {});
    const copy = copies.find((line) => line.name === "Hosting, 1 year");
    expect(copy).toMatchObject({ price: "240", hs_discount_percentage: "5", quantity: "1" });
    /* After the estimate and its note, before the edition note */
    const order = [...copies].sort(
      (a, b) => Number(a.hs_position_on_quote) - Number(b.hs_position_on_quote),
    );
    expect(order.at(-2)?.name).toBe("Hosting, 1 year");
  });

  test("the status's total counts the lines added by hand, with their own discounts", async () => {
    const deal = ready();
    hub.addLine(deal, {
      name: "Hosting",
      quantity: "1",
      price: "240",
      hs_discount_percentage: "5",
    });
    hub.addLine(deal, { name: "Support", quantity: "2", price: "50", discount: "5" });
    const result = await run({ action: "quote", dealId: deal });
    const lines = estimateLines({
      link,
      rate: 100,
      extraPercent: 0,
      dealName: "Acme website",
      today: now,
    });
    if (!lines.ok) throw new Error(lines.problem);
    const total = (lines.total + 228 + 90).toLocaleString("en-GB", { minimumFractionDigits: 2 });
    expect(result.message).toEndWith(`, ${total} EUR.`);
  });

  test("a quote that was sent stays, and the status says so", async () => {
    const deal = ready();
    const first = await run({ action: "quote", dealId: deal });
    const sent = hub.quotes.get(first.quoteId ?? "");
    if (sent) sent.properties.hs_status = "APPROVED";
    const second = await run({ action: "quote", dealId: deal });
    expect(hub.quotes.has(first.quoteId ?? "")).toBe(true);
    expect(second.message).toEndWith(`Quote ${first.quoteId} was already sent, so it stays.`);
  });

  test("a new quote that fails: the last draft stays, and so does the deal's quote ID", async () => {
    const deal = ready();
    const first = await run({ action: "quote", dealId: deal });
    hub.failQuote = true;
    const second = await run({ action: "quote", dealId: deal });
    expect(second.ok).toBe(false);
    expect(hub.quotes.has(first.quoteId ?? "")).toBe(true);
    expect(hub.deals.get(deal)?.properties[dealProps.quoteId]).toBe(first.quoteId);
  });

  test("an old draft that can't be deleted: the new quote is the deal's, and the status says so", async () => {
    const deal = ready();
    const first = await run({ action: "quote", dealId: deal });
    hub.failDelete = true;
    const second = await run({ action: "quote", dealId: deal });
    expect(second.ok).toBe(true);
    expect(hub.quotes.has(first.quoteId ?? "")).toBe(true);
    expect(hub.deals.get(deal)?.properties[dealProps.quoteId]).toBe(second.quoteId);
    expect(second.message).toEndWith(
      `Quote ${first.quoteId} could not be deleted: delete it by hand.`,
    );
  });

  test("a quote ID of another deal: that quote stays", async () => {
    const other = ready();
    const theirs = await run({ action: "quote", dealId: other });
    const deal = hub.addDeal({
      dealname: "Acme website",
      deal_currency_code: "EUR",
      [dealProps.link]: link,
      [dealProps.rate]: "100",
      [dealProps.quoteId]: theirs.quoteId ?? "",
    });
    const result = await run({ action: "quote", dealId: deal });
    expect(result.ok).toBe(true);
    expect(hub.quotes.has(theirs.quoteId ?? "")).toBe(true);
  });

  test("a link in the call: not saved, the quote comes from the deal's estimate", async () => {
    const deal = ready({ [dealProps.link]: "" });
    const result = await run({ action: "quote", dealId: deal, link: aiCode });
    expect(result.ok).toBe(false);
    expect(hub.deals.get(deal)?.properties[dealProps.link]).toBe("");
  });

  for (const [name, extra, contacts, problem] of [
    ["no rate", { [dealProps.rate]: "" }, ["501"], "Hourly rate is empty."],
    ["no contact", {}, [], "the deal has no contact, and a quote needs one."],
    [
      "no estimate",
      { [dealProps.link]: "" },
      ["501"],
      "the deal has no estimate yet. Save one first.",
    ],
  ] as const) {
    test(`${name}: the status says so, nothing else changes`, async () => {
      hub.setUp();
      const deal = hub.addDeal(
        { dealname: "Acme", [dealProps.link]: link, [dealProps.rate]: "100", ...extra },
        [...contacts],
      );
      const result = await run({ action: "quote", dealId: deal });
      expect(result.ok).toBe(false);
      expect(hub.deals.get(deal)?.properties[dealProps.status]).toBe(
        `Not done 1 Dec 2026, 14:02 UTC: ${problem}`,
      );
      expect(hub.lines.size).toBe(0);
      expect(hub.quotes.size).toBe(0);
    });
  }
});

test("an action without a deal, or unknown", async () => {
  expect(await run({ action: "save" })).toMatchObject({
    ok: false,
    message: "The card sent no deal.",
  });
  expect((await run({ action: "fly", dealId: "1" })).message).toBe("Unknown action: fly.");
});
