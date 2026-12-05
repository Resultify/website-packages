/* The app's function on HubSpot's servers. The cards call it with hubspot.serverless and an
   action (see actions.ts); scripts/hubspot-build.ts bundles it, hours.csv inside, into
   hubspot/src/app/functions/estimate.js. HubSpot gives the app's token as
   PRIVATE_APP_ACCESS_TOKEN. */
import { type ActionInput, type ActionResult, runAction } from "./actions.ts";
import { makeApi } from "./api.ts";

type Context = { parameters?: ActionInput };

export async function main(
  context: Context = {},
): Promise<{ statusCode: number; body: ActionResult }> {
  const token = process.env.PRIVATE_APP_ACCESS_TOKEN;
  if (!token) {
    return {
      statusCode: 200,
      body: { ok: false, message: "The function has no HubSpot token. Reinstall the app." },
    };
  }
  const body = await runAction(makeApi(token), context.parameters ?? {}, new Date());
  return { statusCode: 200, body };
}
