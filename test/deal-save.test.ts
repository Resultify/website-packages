/* Save to deal (src/deal-save.ts): only with the whole query the HubSpot card opens the page with,
   and the save goes to the form as the app's function reads it. */
import { describe, expect, test } from "bun:test";
import { readWindowSave } from "../src/hubspot/actions.ts";
import { dealSaveFrom, sendDealSave } from "../src/deal-save.ts";

const query = "?deal-save=card-session-1&deal=42&portal=149896&form=0a1b2c3d-form";

describe("the address", () => {
  test("the card's query: a save to that deal", () => {
    expect(dealSaveFrom(query)).toEqual({
      session: "card-session-1",
      deal: "42",
      portal: "149896",
      form: "0a1b2c3d-form",
    });
  });

  test("a part missing or odd: no Save to deal", () => {
    expect(dealSaveFrom("")).toBeNull();
    expect(dealSaveFrom("?deal-save=card-session-1&deal=42&portal=149896")).toBeNull();
    expect(dealSaveFrom(query.replace("deal=42", "deal=4x2"))).toBeNull();
    expect(dealSaveFrom(query.replace("card-session-1", "short"))).toBeNull();
    expect(dealSaveFrom(query.replace("0a1b2c3d-form", "../../evil"))).toBeNull();
  });
});

describe("the save", () => {
  test("posts the session, the deal and the link to the form, with no tracking context", async () => {
    const sent: { url: string; init: RequestInit }[] = [];
    const fake = (async (url: string, init: RequestInit) => {
      sent.push({ url, init });
      return new Response("{}", { status: 200 });
    }) as unknown as typeof fetch;
    const save = dealSaveFrom(query);
    if (!save) throw new Error("no save");
    await sendDealSave(save, "https://example.com/#abc", fake);
    expect(sent[0]?.url).toBe(
      "https://api.hsforms.com/submissions/v3/integration/submit/149896/0a1b2c3d-form",
    );
    const body = JSON.parse(String(sent[0]?.init.body)) as {
      fields: { name: string; value: string }[];
      context?: unknown;
    };
    expect(body.context).toBeUndefined();
    expect(body.fields[0]?.name).toBe("message");
    expect(readWindowSave(body.fields[0]?.value ?? "")).toEqual({
      session: "card-session-1",
      deal: "42",
      link: "https://example.com/#abc",
    });
  });

  test("HubSpot says no: it throws", async () => {
    const fake = (async () => new Response("no", { status: 400 })) as unknown as typeof fetch;
    const save = dealSaveFrom(query);
    if (!save) throw new Error("no save");
    await expect(sendDealSave(save, "x", fake)).rejects.toThrow("HubSpot answered 400");
  });
});
