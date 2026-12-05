/* What the HubSpot cards take from the repo's code. scripts/hubspot-build.ts bundles it, hours.csv
   inside, into hubspot/src/app/cards/generated/engine.js. */
import { siteUrl } from "../config.ts";
import { hubspotProps } from "./names.ts";

export { dealProps, windowParams } from "./names.ts";

/** The line item properties the quote preview reads from the deal's lines. */
export const lineItemProps: string[] = [
  hubspotProps.lineName,
  hubspotProps.quantity,
  hubspotProps.price,
  hubspotProps.discountPercent,
  hubspotProps.discountAmount,
  hubspotProps.position,
];
export {
  applyAction,
  codeFromLink,
  estimateView,
  linkFor,
  previewQuote,
  quoteState,
  savedCodeOf,
  stepStates,
} from "./view.ts";

/** The estimator card A opens: the published site, or the address the build was given with
    --estimator (a local server, to try Save to deal before the site is published). */
export const estimatorUrl: string = process.env.ESTIMATOR_URL || siteUrl;
