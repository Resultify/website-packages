/* The names the HubSpot app shares between its cards and its function: deal properties, the
   form that carries a save from the estimator window, and the texts of the quote's notes. Each
   name is here once. */

/** The deal property group the setup makes, and every deal property in it. Every internal name
    starts with the group's name, and every label with "Estimate: ", so they don't meet the
    properties an account already has for something else. */
export const propertyGroup = { name: "website_estimate", label: "Website estimate" } as const;

export const dealProps = {
  /** The estimator's share link: the estimate itself. People may paste it too. */
  link: "website_estimate_link",
  /** The price of an hour. Required before a quote. */
  rate: "website_estimate_hourly_rate",
  /** A discount in percent on top of the AI design discount. */
  extra: "website_estimate_extra_discount",
  /** What the last save or quote did, in a sentence. */
  status: "website_estimate_status",
  /** The estimate's hours after the AI discount. */
  hours: "website_estimate_hours",
  /** Essential, Growth or Platform. */
  package: "website_estimate_package",
  /** The last draft quote the app made. */
  quoteId: "website_estimate_quote_id",
  /** The deal's line items the app made, comma separated: the next quote replaces only these. */
  lineIds: "website_estimate_line_ids",
} as const;

export type DealPropName = (typeof dealProps)[keyof typeof dealProps];

/** The deal properties the setup makes: label, type and HubSpot's field type. */
export const dealPropDefs: readonly {
  name: DealPropName;
  label: string;
  type: "string" | "number";
  fieldType: "text" | "textarea" | "number";
  description: string;
  numberDisplayHint?: "currency" | "unformatted";
}[] = [
  {
    name: dealProps.link,
    label: "Estimate: Link",
    type: "string",
    fieldType: "text",
    description: "The website estimator's share link. Saved by the Website estimate cards.",
  },
  {
    name: dealProps.rate,
    label: "Estimate: Hourly rate",
    type: "number",
    fieldType: "number",
    numberDisplayHint: "currency",
    description: "The price of one hour in the estimate's quote, in the deal's currency.",
  },
  {
    name: dealProps.extra,
    label: "Estimate: Extra discount %",
    type: "number",
    fieldType: "number",
    description: "Added to the AI design discount on every line of the estimate's quote.",
  },
  {
    name: dealProps.status,
    label: "Estimate: Status",
    type: "string",
    fieldType: "textarea",
    description: "What the last save or quote of the estimate did.",
  },
  {
    name: dealProps.hours,
    label: "Estimate: Hours",
    type: "number",
    fieldType: "number",
    numberDisplayHint: "unformatted",
    description: "The estimate's hours after the AI design discount.",
  },
  {
    name: dealProps.package,
    label: "Estimate: Package",
    type: "string",
    fieldType: "text",
    description: "Essential, Growth or Platform.",
  },
  {
    name: dealProps.quoteId,
    label: "Estimate: Quote ID",
    type: "string",
    fieldType: "text",
    description: "The last draft quote the Website estimate app made.",
  },
  {
    name: dealProps.lineIds,
    label: "Estimate: Line item IDs",
    type: "string",
    fieldType: "textarea",
    description: "The deal's line items the Website estimate app made. Don't edit.",
  },
];

/** The form the estimator window sends a save through. It has one field, the contact property
    `message`, and no email, so a save makes no contact. */
export const saveForm = {
  name: "Website estimate saves",
  field: "message",
} as const;

/** The query the card opens the estimator with: the save's session, the deal, the account and the
    form. */
export const windowParams = {
  session: "deal-save",
  deal: "deal",
  portal: "portal",
  form: "form",
} as const;

/** HubSpot's own deal and line item properties the app reads or writes. */
export const hubspotProps = {
  dealName: "dealname",
  currency: "deal_currency_code",
  lineName: "name",
  quantity: "quantity",
  price: "price",
  discountPercent: "hs_discount_percentage",
  /** An amount off each unit, the other kind of line discount. */
  discountAmount: "discount",
  position: "hs_position_on_quote",
  lineCurrency: "hs_line_item_currency_code",
} as const;

/** The line item properties copied into a quote from a line someone added to the deal. */
export const copiedLineProps = [
  hubspotProps.lineName,
  hubspotProps.quantity,
  hubspotProps.price,
  hubspotProps.discountPercent,
  hubspotProps.discountAmount,
  "description",
  "hs_sku",
  "hs_product_id",
  "hs_tax_rate_group_id",
  "recurringbillingfrequency",
  "hs_recurring_billing_period",
] as const;

/** How long a draft quote is valid, in days. */
export const quoteDays = 30;

/** How the deal's status sentence starts after each action. The cards read the state from it. */
export const statusStarts = {
  saved: "Estimate saved",
  quoted: "Draft quote made",
  notDone: "Not done",
} as const;

/** The note after the estimate's lines, by which discounts it has. Null: no note. */
export function discountNote(ai: number, extra: number): string | null {
  if (ai > 0 && extra > 0)
    return `Discount on every line above: ${ai}% AI design + ${extra}% extra`;
  if (ai > 0) return `AI design discount: ${ai}% on every line above`;
  if (extra > 0) return `Extra discount: ${extra}% on every line above`;
  return null;
}

/** The last note: what HubSpot itself costs, which the price leaves out. */
export function editionNote(product: string): string {
  return `Needs HubSpot ${product}: paid to HubSpot, not in this price`;
}
