/* Builds the repo's code into the HubSpot app in hubspot/, before `hs project upload`:

   - hubspot/src/app/functions/estimate.js: the app's function (src/hubspot/function.ts), for Node,
     with hours.csv inside;
   - hubspot/src/app/cards/generated/: the pricing code the cards use (src/hubspot/card-engine.ts),
     its types, and the declarations the cards are checked with.

   Run it again after a change of src/: hours.csv, the rules, the mappings.

   --estimator=<address> makes card A open another estimator than the published one, such as
   http://localhost:4173/ while `bun run dev` runs: to try Save to deal before it is published.
   The app's permittedUrls.iframe must list that address's origin too. */
import { mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { siteUrl } from "../src/config.ts";
import { dealProps, windowParams } from "../src/hubspot/names.ts";
import csvText from "./csv-text.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, "hubspot/src/app");
const generated = join(app, "cards/generated");
const header = "/* Made by scripts/hubspot-build.ts from src/. Don't edit: build it again. */\n";

const given = process.argv.find((arg) => arg.startsWith("--estimator="))?.slice(12);
const estimator = given ? new URL(given).href : siteUrl;
if (given) {
  const config = (await Bun.file(join(app, "app-hsmeta.json")).json()) as {
    config: { permittedUrls: { iframe: string[] } };
  };
  const origin = new URL(estimator).origin;
  if (!config.config.permittedUrls.iframe.includes(origin)) {
    console.error(`Add "${origin}" to permittedUrls.iframe in hubspot/src/app/app-hsmeta.json.`);
    process.exit(1);
  }
}

async function bundle(options: {
  entry: string;
  outdir: string;
  name: string;
  target: "node" | "browser";
  format: "cjs" | "esm";
}): Promise<void> {
  const result = await Bun.build({
    entrypoints: [join(root, options.entry)],
    outdir: options.outdir,
    naming: options.name,
    target: options.target,
    format: options.format,
    plugins: [csvText],
    banner: header,
    define: { "process.env.ESTIMATOR_URL": JSON.stringify(given ? estimator : "") },
  });
  if (!result.success) {
    for (const log of result.logs) console.error(log);
    process.exit(1);
  }
}

await bundle({
  entry: "src/hubspot/function.ts",
  outdir: join(app, "functions"),
  name: "estimate.js",
  target: "node",
  format: "cjs",
});

await rm(generated, { recursive: true, force: true });
await mkdir(generated, { recursive: true });
await bundle({
  entry: "src/hubspot/card-engine.ts",
  outdir: generated,
  name: "engine.js",
  target: "browser",
  format: "esm",
});

/* The cards run in a web worker with no page: the bundle must not touch one */
const engine = await Bun.file(join(generated, "engine.js")).text();
const pageUse = engine.match(/\b(document|window|localStorage|location)\./);
if (pageUse) {
  console.error(`engine.js uses ${pageUse[0]}: the cards have no page. Keep it out of view.ts.`);
  process.exit(1);
}

const types = await Bun.file(join(root, "src/hubspot/view-types.ts")).text();
await Bun.write(join(generated, "engine-types.ts"), header + types);
await Bun.write(
  join(generated, "engine.d.ts"),
  `${header}import type {
  DealLine,
  EstimateAction,
  EstimateView,
  QuotePreview,
  QuoteState,
  Steps,
} from "./engine-types.ts";
export type * from "./engine-types.ts";
export declare const estimatorUrl: string;
export declare const dealProps: ${JSON.stringify(dealProps)};
export declare const windowParams: ${JSON.stringify(windowParams)};
export declare const lineItemProps: string[];
export declare function estimateView(code: string): EstimateView;
export declare function applyAction(code: string, action: EstimateAction): string;
export declare function codeFromLink(link: string | null | undefined): string;
export declare function savedCodeOf(link: string | null | undefined): string | null;
export declare function linkFor(code: string): string;
export declare function previewQuote(
  code: string,
  rate: number | null,
  extraPercent: number | null,
  dealName: string,
  dealLines?: readonly DealLine[],
  ownIds?: string | null,
): QuotePreview;
export declare function quoteState(
  status: string | null | undefined,
  quoteId: string | null | undefined,
): QuoteState | null;
export declare function stepStates(input: {
  status: string | null | undefined;
  quoteId: string | null | undefined;
  savedHours: number | null;
  changed: boolean;
  savesHere: boolean;
  dealTotal?: number | null;
}): Steps;
`,
);

console.log(
  `Wrote hubspot/src/app/functions/estimate.js and hubspot/src/app/cards/generated/. Card A opens ${estimator}`,
);
