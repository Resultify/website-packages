/* Made by scripts/hubspot-build.ts from src/. Don't edit: build it again. */
import type {
  DealLine,
  EstimateAction,
  EstimateView,
  QuotePreview,
  QuoteState,
  Steps,
} from "./engine-types.ts";
export type * from "./engine-types.ts";
export declare const estimatorUrl: string;
export declare const dealProps: {"link":"website_estimate_link","rate":"website_estimate_hourly_rate","extra":"website_estimate_extra_discount","status":"website_estimate_status","hours":"website_estimate_hours","package":"website_estimate_package","quoteId":"website_estimate_quote_id","lineIds":"website_estimate_line_ids"};
export declare const windowParams: {"session":"deal-save","deal":"deal","portal":"portal","form":"form"};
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
