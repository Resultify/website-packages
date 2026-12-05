/* Save to deal: the estimator, opened by HubSpot's Website estimate card in a window over a deal,
   sends its estimate back to that deal.

   The card opens the page with ?deal-save=<session>&deal=<id>&portal=<account>&form=<form>. The
   page cannot reach the card, so it sends the estimate through a HubSpot form with no email field
   (no contact is made), and closes the window. The card then asks the app's function for the save
   with its session, and saves the estimate to the deal. Without those parameters, the page has no
   Save to deal. */
import { saveForm, windowParams } from "./hubspot/names.ts";

export type DealSave = { session: string; deal: string; portal: string; form: string };

const token = /^[\w-]{8,64}$/;
const digits = /^\d{1,20}$/;

/** The save the address asks for, or null. */
export function dealSaveFrom(search: string): DealSave | null {
  const params = new URLSearchParams(search);
  const session = params.get(windowParams.session) ?? "";
  const deal = params.get(windowParams.deal) ?? "";
  const portal = params.get(windowParams.portal) ?? "";
  const form = params.get(windowParams.form) ?? "";
  if (!token.test(session) || !digits.test(deal) || !digits.test(portal) || !token.test(form)) {
    return null;
  }
  return { session, deal, portal, form };
}

/** Sends the estimate's link to the form. Throws when HubSpot does not take it. */
export async function sendDealSave(
  save: DealSave,
  link: string,
  fetchFn: typeof fetch = fetch,
): Promise<void> {
  const value = JSON.stringify({ session: save.session, deal: save.deal, link });
  const response = await fetchFn(
    `https://api.hsforms.com/submissions/v3/integration/submit/${save.portal}/${save.form}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      /* No context: no tracking cookie, so the save is never tied to whoever made it */
      body: JSON.stringify({ fields: [{ objectTypeId: "0-1", name: saveForm.field, value }] }),
    },
  );
  if (!response.ok) throw new Error(`HubSpot answered ${response.status}`);
}

/** Asks HubSpot to close the window the card opened. */
export function closeDealWindow(): void {
  window.top?.postMessage(JSON.stringify({ action: "DONE" }), "*");
}
