/* Made by scripts/hubspot-build.ts from src/. Don't edit: build it again. */

// src/config.ts
var siteUrl = "https://resultify.github.io/website-packages/";
var config = {
  items: {
    templates: { place: "basics", unit: "templates", start: 3, max: 50 },
    sections: { place: "basics", unit: "sections", start: 10, max: 100 },
    menu: { place: "basics", options: { Simple: { start: 1 } } },
    header: { place: "basics" },
    footer: { place: "basics" },
    setup: { place: "basics" },
    kickoff: { place: "basics", type: "project" },
    training: { place: "basics", type: "project", unit: "sessions", start: 2, max: 40 },
    "blog-setups": {
      place: "blog",
      unit: "blogs",
      start: 1,
      max: 100,
      tier: "professional from 2"
    },
    "blog-list": { place: "blog" },
    "blog-post": { place: "blog" },
    "blog-recent": { place: "blog" },
    "custom-forms": { place: "shelf", unit: "forms", start: 1, max: 20 },
    search: { place: "shelf" },
    "landing-templates": { place: "shelf", unit: "templates", start: 1, max: 50 },
    "content-hours": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
    "migrate-posts": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
    "migrate-pages": { place: "shelf", type: "content", unit: "hours", start: 0, max: 900 },
    system: { place: "shelf" },
    "external-forms": {
      place: "shelf",
      status: "soon",
      options: { HubDB: { tier: "professional" }, "External API": { tier: "enterprise" } }
    },
    hubdb: { place: "shelf", unit: "modules", start: 1, max: 50, tier: "professional" },
    "crm-section": {
      place: "shelf",
      status: "soon",
      unit: "modules",
      start: 1,
      max: 50,
      tier: "professional"
    },
    "crm-custom-section": {
      place: "shelf",
      status: "soon",
      unit: "modules",
      start: 1,
      max: 50,
      tier: "enterprise"
    },
    "cookie-banner": { place: "shelf" },
    "product-catalogue": {
      place: "catalogue",
      tier: "professional",
      options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
    },
    "catalogue-custom": { place: "catalogue", unit: "hours", start: 0, max: 900 },
    "catalogue-crm": {
      place: "catalogue",
      status: "soon",
      tier: "professional",
      options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
    },
    "catalogue-objects": {
      place: "catalogue",
      status: "soon",
      tier: "enterprise",
      options: { "Dynamic pages: Simple": { start: 1 }, Custom: { unit: "hours" } }
    },
    "favorite-products": { place: "catalogue", unit: "sections", start: 1, max: 50 },
    "related-products": { place: "catalogue" },
    "custom-integration": {
      place: "shelf",
      unit: "build and design hours",
      start: 0,
      max: 900,
      tier: "professional"
    },
    membership: {
      place: "membership",
      status: "soon",
      tier: "professional",
      options: { Invitation: { start: 1 } }
    },
    "membership-groups": {
      place: "membership",
      unit: "access groups",
      start: 1,
      max: 100,
      tier: "enterprise from 3"
    },
    "membership-social": { place: "membership", status: "soon", tier: "enterprise" },
    "membership-area": {
      place: "membership",
      status: "soon",
      unit: "build and design hours",
      start: 0,
      max: 900
    }
  },
  rules: {
    "ai-variants-included": 5,
    "ai-variants-max": 20,
    "ai-variant-percent": 50,
    "ai-discount-percent": 20,
    "ai-discount-band-2-from": 50,
    "ai-discount-band-2-percent": 25,
    "ai-discount-band-3-from": 100,
    "ai-discount-band-3-percent": 30,
    "ai-feedback-included": 3,
    "ai-feedback-each": 3,
    "ai-feedback-max": 20,
    "nimbly-feedback-included": 3,
    "nimbly-feedback-each": 3,
    "nimbly-feedback-max": 20,
    "custom-feedback-included": 3,
    "custom-feedback-each": 5,
    "custom-feedback-max": 20,
    "ai-package": "",
    "nimbly-package": "",
    "custom-package": "growth",
    "none-package": "growth",
    "pm-percent": 15,
    "pm-none-design-percent": 50,
    "languages-included": 1,
    "languages-second": 14,
    "languages-each": 6,
    "languages-max": 60,
    "languages-growth-from": 2,
    "languages-professional-from": 51,
    "pages-start": 25,
    "pages-max": 200,
    "pages-professional-from": 31
  },
  linkCodes: [
    { id: "blog-setups", code: 1, options: [] },
    { id: "blog-list", code: 2, options: ["Simple", "Advanced"] },
    { id: "blog-list-count", code: 3, options: [] },
    { id: "blog-post", code: 4, options: ["Simple", "Advanced"] },
    { id: "blog-post-count", code: 5, options: [] },
    { id: "blog-recent", code: 6, options: [] },
    { id: "blog-recent-count", code: 7, options: [] },
    { id: "custom-forms", code: 8, options: [] },
    { id: "search", code: 9, options: ["Simple", "Advanced"] },
    { id: "landing-templates", code: 10, options: [] },
    { id: "content-hours", code: 11, options: [] },
    { id: "migrate-posts", code: 12, options: [] },
    { id: "migrate-pages", code: 13, options: [] },
    { id: "system", code: 14, options: [] },
    { id: "external-forms", code: 15, options: ["HubDB", "External API"] },
    { id: "hubdb", code: 16, options: [] },
    { id: "crm-section", code: 17, options: [] },
    { id: "crm-custom-section", code: 18, options: [] },
    { id: "cookie-banner", code: 19, options: [] },
    {
      id: "product-catalogue",
      code: 20,
      options: [
        "Module based",
        "Dynamic pages: Simple",
        "Dynamic pages: Filtered",
        "Dynamic pages: Multi-level",
        "Custom"
      ]
    },
    { id: "catalogue-custom", code: 21, options: [] },
    {
      id: "catalogue-crm",
      code: 22,
      options: [
        "Module based",
        "Dynamic pages: Simple",
        "Dynamic pages: Filtered",
        "Dynamic pages: Multi-level",
        "Custom"
      ]
    },
    {
      id: "catalogue-objects",
      code: 23,
      options: [
        "Module based",
        "Dynamic pages: Simple",
        "Dynamic pages: Filtered",
        "Dynamic pages: Multi-level",
        "Custom"
      ]
    },
    { id: "favorite-products", code: 24, options: [] },
    { id: "related-products", code: 25, options: [] },
    { id: "custom-integration", code: 26, options: [] },
    { id: "custom-integration-design", code: 27, options: [] },
    { id: "membership", code: 28, options: ["Invitation", "Self-registration", "SSO"] },
    { id: "membership-groups", code: 29, options: [] },
    { id: "membership-social", code: 30, options: [] },
    { id: "membership-area", code: 31, options: [] },
    { id: "membership-area-design", code: 32, options: [] },
    { id: "ai-design", code: 33, options: [] },
    { id: "ai-feedback", code: 34, options: [] },
    { id: "nimbly-design", code: 35, options: [] },
    { id: "nimbly-feedback", code: 36, options: [] },
    { id: "custom-design", code: 37, options: [] },
    { id: "custom-feedback", code: 38, options: [] },
    { id: "no-design", code: 39, options: [] },
    { id: "languages", code: 40, options: [] },
    { id: "templates", code: 41, options: [] },
    { id: "sections", code: 42, options: [] },
    { id: "menu", code: 43, options: ["Simple", "Advanced"] },
    { id: "header", code: 44, options: [] },
    { id: "footer", code: 45, options: [] },
    { id: "setup", code: 46, options: [] },
    { id: "kickoff", code: 47, options: [] },
    { id: "training", code: 48, options: [] }
  ],
  calcEstimates: [
    { title: "Starting estimate", link: "ELYrS" },
    { title: "Blog", link: "qLIK0Pr4" },
    { title: "Blog, Forms and Search", link: "brYrQVq_w" },
    { title: "Advanced Blog, Search and Menu", link: "WrIEFQVq6VI" },
    { title: "Products", link: "2rKElUVpKLJpWng" }
  ]
};

// src/hubspot/names.ts
var dealProps = {
  link: "website_estimate_link",
  rate: "website_estimate_hourly_rate",
  extra: "website_estimate_extra_discount",
  status: "website_estimate_status",
  hours: "website_estimate_hours",
  package: "website_estimate_package",
  quoteId: "website_estimate_quote_id",
  lineIds: "website_estimate_line_ids"
};
var dealPropDefs = [
  {
    name: dealProps.link,
    label: "Estimate: Link",
    type: "string",
    fieldType: "text",
    description: "The website estimator's share link. Saved by the Website estimate cards."
  },
  {
    name: dealProps.rate,
    label: "Estimate: Hourly rate",
    type: "number",
    fieldType: "number",
    numberDisplayHint: "currency",
    description: "The price of one hour in the estimate's quote, in the deal's currency."
  },
  {
    name: dealProps.extra,
    label: "Estimate: Extra discount %",
    type: "number",
    fieldType: "number",
    description: "Added to the AI design discount on every line of the estimate's quote."
  },
  {
    name: dealProps.status,
    label: "Estimate: Status",
    type: "string",
    fieldType: "textarea",
    description: "What the last save or quote of the estimate did."
  },
  {
    name: dealProps.hours,
    label: "Estimate: Hours",
    type: "number",
    fieldType: "number",
    numberDisplayHint: "unformatted",
    description: "The estimate's hours after the AI design discount."
  },
  {
    name: dealProps.package,
    label: "Estimate: Package",
    type: "string",
    fieldType: "text",
    description: "Essential, Growth or Platform."
  },
  {
    name: dealProps.quoteId,
    label: "Estimate: Quote ID",
    type: "string",
    fieldType: "text",
    description: "The last draft quote the Website estimate app made."
  },
  {
    name: dealProps.lineIds,
    label: "Estimate: Line item IDs",
    type: "string",
    fieldType: "textarea",
    description: "The deal's line items the Website estimate app made. Don't edit."
  }
];
var windowParams = {
  session: "deal-save",
  deal: "deal",
  portal: "portal",
  form: "form"
};
var hubspotProps = {
  dealName: "dealname",
  currency: "deal_currency_code",
  lineName: "name",
  quantity: "quantity",
  price: "price",
  discountPercent: "hs_discount_percentage",
  discountAmount: "discount",
  position: "hs_position_on_quote",
  lineCurrency: "hs_line_item_currency_code"
};
var copiedLineProps = [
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
  "hs_recurring_billing_period"
];
var quoteDays = 30;
var statusStarts = {
  saved: "Estimate saved",
  quoted: "Draft quote made",
  notDone: "Not done"
};
function discountNote(ai, extra) {
  if (ai > 0 && extra > 0)
    return `Discount on every line above: ${ai}% AI design + ${extra}% extra`;
  if (ai > 0)
    return `AI design discount: ${ai}% on every line above`;
  if (extra > 0)
    return `Extra discount: ${extra}% on every line above`;
  return null;
}
function editionNote(product) {
  return `Needs HubSpot ${product}: paid to HubSpot, not in this price`;
}
// src/hours.csv
var hours_default = `id,item,option,help,ai-design,ai-build,nimbly-design,nimbly-build,custom-design,custom-build,package
templates,Page templates,,{build}h each to build,1,1,2,2,4,3,growth from 5
sections,Sections,,"Hero, cards, quote, FAQ and more. {build}h each",1,1,2,2,4,3,growth from 11
menu,Menu,Simple,"One level, touch-friendly on mobile",1,1,2,2,3,3,
menu,Menu,Advanced,"Multi-level mega menu, touch-friendly on mobile",3,4,4,6,8,12,growth
header,Global header,,"Logo, navigation and buttons",1,1,1,1,2,2,
footer,Global footer,,"Links, contact and legal",1,1,2,2,3,3,
setup,Setup and launch,,"Deploy, go-live checks, handover, DNS",2,10,2,10,4,12,
kickoff,Kick-off meeting,,"Starts the project with the client: goals, scope and plan",,3,,3,,3,
training,Training,,"Training for the client's editors, {build}h a session",,2,,2,,2,
blog-setups,Blogs,,With list and post templates,0,0,0,0,0,0,growth from 2
blog-list,List template,Simple,List with pagination,1,1,2,2,4,4,
blog-list,List template,Advanced,"Grid, favorites, filters, paging",2,2,3,3,6,6,growth
blog-post,Post template,Simple,Standard post template,1,1,2,2,4,4,
blog-post,Post template,Advanced,"Simple, plus related posts",2,2,3,3,6,6,growth
blog-recent,Recent blog posts,,Lists the latest posts,1,1,2,2,3,3,
custom-forms,Custom forms,,"HubSpot form with custom styling, faster loading. {build}h each",1,2,2,3,4,4,
search,Search,Simple,Search field and results page,1,1,2,2,4,3,
search,Search,Advanced,"Dialog with favorites, suggestions, results page",2,2,3,3,6,4,growth
landing-templates,Landing templates,,{build}h each to build,1,1,3,3,5,5,growth from 3
content-hours,Content,,Estimate for content work,,,,,,,
migrate-posts,Blog import,,Importing the old blog's posts,,,,,,,
migrate-pages,Page migration,,Moving the old site's pages,,,,,,,
system,Custom system templates,,Custom error and subscription pages,2,2,3,3,5,5,growth
external-forms,Forms with external data,HubDB,"A custom form filled from HubDB, or from an external API through a serverless function",0,0,0,0,0,0,growth
external-forms,Forms with external data,External API,,0,0,0,0,0,0,growth
hubdb,HubDB section,,"Library, directory, filterable list",3,3,5,5,8,12,growth
crm-section,CRM Object section,,,0,0,0,0,0,0,growth
crm-custom-section,Custom Object section,,,0,0,0,0,0,0,growth
cookie-banner,Custom cookie banner,,"A cookie banner built to the site's design, instead of HubSpot's",3,5,4,5,6,6,growth
product-catalogue,HubDB,Module based,"One product with sub-levels, no listing page",6,8,14,16,28,32,platform
product-catalogue,HubDB,Dynamic pages: Simple,"Listing page, pagination, product detail pages",4,6,10,12,20,26,platform
product-catalogue,HubDB,Dynamic pages: Filtered,"Simple, plus filters and sorting",6,8,14,16,28,34,platform
product-catalogue,HubDB,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",10,14,20,24,36,48,platform
product-catalogue,HubDB,Custom,Hours entered by hand,,,,,,,platform
catalogue-custom,Custom catalogue,,,,,,,,,
catalogue-crm,CRM Object,Module based,"One product with sub-levels, no listing page",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Simple,"Listing page, pagination, product detail pages",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Filtered,"Simple, plus filters and sorting",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",0,0,0,0,0,0,platform
catalogue-crm,CRM Object,Custom,Hours entered by hand,,,,,,,platform
catalogue-objects,Custom Object,Module based,"One product with sub-levels, no listing page",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Simple,"Listing page, pagination, product detail pages",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Filtered,"Simple, plus filters and sorting",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Dynamic pages: Multi-level,"Filtered, plus SEO category pages, breadcrumbs",0,0,0,0,0,0,platform
catalogue-objects,Custom Object,Custom,Hours entered by hand,,,,,,,platform
favorite-products,Favorite products,,Section on a static page,3,3,4,4,8,8,platform
related-products,Related products,,On the product detail page,3,3,4,4,8,8,platform
custom-integration,Custom integration,,"A connection to another system, with its build and design hours entered",,,,,,,platform
membership,Memberships,Invitation,"Members are invited by email and set a password. The theme's sign-in, password and access pages, and the emails in the site's style",0,0,0,0,0,0,platform
membership,Memberships,Self-registration,"Visitors sign up themselves and confirm their email. Invitation's pages, plus sign-up, verification and consent",0,0,0,0,0,0,platform
membership,Memberships,SSO,"Members sign in with the client's identity provider (SAML or OpenID Connect), set up with their IT. It runs the sign-in pages and emails",0,0,0,0,0,0,platform
membership-groups,Access groups,,"Who sees what: a list or filter, the content it opens, a test as a member. {build}h each",0,0,0,0,0,0,platform
membership-social,Social sign-in,,Google or Microsoft on the sign-in page. The client gives the app keys,0,0,0,0,0,0,platform
membership-area,Member area,,"Pages with the member's own CRM data, such as their company, deals or tickets",,,,,,,platform
`;

// src/table.ts
var designKinds = ["ai", "nimbly", "custom"];
function buildKind(choice) {
  return choice === "none" ? "custom" : choice;
}
var liveHoursText = hours_default;
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let wasQuoted = false;
  const endField = () => {
    row.push(field);
    field = "";
    wasQuoted = false;
  };
  const endRow = () => {
    endField();
    if (row.some((cell) => cell !== ""))
      rows.push(row);
    row = [];
  };
  const start = text.startsWith("\uFEFF") ? 1 : 0;
  for (let index = start;index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char !== '"')
        field += char;
      else if (text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else
        quoted = false;
    } else if (char === '"' && field === "" && !wasQuoted) {
      quoted = true;
      wasQuoted = true;
    } else if (char === ",")
      endField();
    else if (char === `
`)
      endRow();
    else if (char !== "\r")
      field += char;
  }
  if (quoted)
    throw new Error("The table has a quote that never closes");
  if (field !== "" || row.length > 0)
    endRow();
  return rows;
}
function readTable(text, names, what) {
  const [head, ...body] = parseCsv(text);
  if (!head)
    throw new Error(`${what} is empty`);
  if (head.length !== names.length || head.some((name, index) => name.trim() !== names[index])) {
    throw new Error(`${what}'s columns must be: ${names.join(", ")}`);
  }
  return body.map((cells, index) => {
    if (cells.length > names.length) {
      throw new Error(`${what}, line ${index + 2} (${cells[0]}) has ${cells.length} cells, not ${names.length}`);
    }
    const row = {};
    names.forEach((name, at) => {
      row[name] = (cells[at] ?? "").trim();
    });
    return row;
  });
}
var ruleNames = [
  "ai-variants-included",
  "ai-variants-max",
  "ai-variant-percent",
  "ai-discount-percent",
  "ai-discount-band-2-from",
  "ai-discount-band-2-percent",
  "ai-discount-band-3-from",
  "ai-discount-band-3-percent",
  "ai-feedback-included",
  "ai-feedback-each",
  "ai-feedback-max",
  "nimbly-feedback-included",
  "nimbly-feedback-each",
  "nimbly-feedback-max",
  "custom-feedback-included",
  "custom-feedback-each",
  "custom-feedback-max",
  "ai-package",
  "nimbly-package",
  "custom-package",
  "none-package",
  "pm-percent",
  "pm-none-design-percent",
  "languages-included",
  "languages-second",
  "languages-each",
  "languages-max",
  "languages-growth-from",
  "languages-professional-from",
  "pages-start",
  "pages-max",
  "pages-professional-from"
];
function withCodes(entries, items) {
  const out = entries.map((entry) => ({ ...entry, options: [...entry.options] }));
  const byId = new Map(out.map((entry) => [entry.id, entry]));
  let highest = Math.max(0, ...out.map((entry) => entry.code));
  for (const { id, option } of items) {
    let entry = byId.get(id);
    if (!entry) {
      highest += 1;
      entry = { id, code: highest, options: [] };
      out.push(entry);
      byId.set(id, entry);
    }
    if (option && !entry.options.includes(option))
      entry.options.push(option);
  }
  return out;
}
var hoursColumns = [
  "id",
  "item",
  "option",
  "help",
  "ai-design",
  "ai-build",
  "nimbly-design",
  "nimbly-build",
  "custom-design",
  "custom-build",
  "package"
];
function parseHours(text) {
  return readTable(text, hoursColumns, "hours.csv");
}
function rowsFrom(rows, config) {
  return rows.map((row) => {
    const item = config.items[row.id];
    if (!item)
      throw new Error(`config.ts has no item ${row.id}: every row of hours.csv needs one`);
    const own = row.option ? item.options?.[row.option] : undefined;
    const value = (field) => String(own?.[field] ?? item[field] ?? "");
    return {
      id: row.id,
      item: row.item,
      option: row.option,
      place: item.place,
      type: item.type ?? "",
      status: value("status"),
      unit: value("unit"),
      start: value("start"),
      max: value("max"),
      "build-ai": row["ai-build"],
      "build-nimbly": row["nimbly-build"],
      "build-custom": row["custom-build"],
      "design-ai": row["ai-design"],
      "design-nimbly": row["nimbly-design"],
      "design-custom": row["custom-design"],
      package: row.package,
      tier: value("tier"),
      note: row.help
    };
  });
}
function rulesFrom(config) {
  const rules = {};
  for (const name of ruleNames) {
    const value = config.rules[name];
    if (value === undefined)
      throw new Error(`config.ts has no rule ${name}`);
    rules[name] = String(value);
  }
  return rules;
}

// src/catalog.ts
var packageName = {
  essential: "Essential",
  growth: "Growth",
  platform: "Platform"
};
var editionLabel = {
  free: "Free tools",
  starter: "Starter",
  professional: "Professional",
  enterprise: "Enterprise"
};
var editionRank = {
  free: 0,
  starter: 1,
  professional: 2,
  enterprise: 3
};
var alwaysOnTileIds = [
  "templates",
  "sections",
  "menu",
  "languages",
  "header",
  "footer",
  "setup",
  "kickoff",
  "training"
];
function isAlwaysOn(id) {
  return alwaysOnTileIds.some((item) => item === id);
}
var inclusionPopovers = {
  Unicard: {
    text: "The most flexible and editor-friendly module in the HubSpot CMS ecosystem. " + "One module gives editors up to 30 content variants.",
    demo: "https://www.nimbly.tech/unicard-variations1"
  },
  "Unicard Duo": {
    text: "Unicard as a pair, side by side. The most flexible and editor-friendly module in the " + "HubSpot CMS ecosystem, with up to 30 content variants from a single module.",
    demo: true
  },
  "Content modules": {
    items: [
      "Audio Player",
      "Button",
      "Call-to-Action (CTA)",
      "Form",
      "Heading",
      "Image",
      "Main CTA",
      "Meetings",
      "One Line of Text",
      "Payment",
      "Rich Text",
      "RSS Listing",
      "Simple Menu",
      "Video",
      "WhatsApp Link"
    ]
  },
  "System pages": {
    text: "404 and 500 error pages, subscription page, backup unsubscribe page, and subscriptions update page."
  },
  "HubSpot CTAs": {
    text: "HubSpot calls-to-action for the site, and for emails.",
    items: [
      "Banner: fixed to the top or bottom, and it stays while the visitor scrolls.",
      "Pop-up box: appears on a schedule you set.",
      "Slide-in: slides in from a corner and stays while the visitor scrolls.",
      "Embedded: a button, banner, or call-to-action on a page or in a HubSpot email.",
      "Embedded image: an image on a page or in an email."
    ]
  }
};
var startingPoints = [
  {
    id: "cms-react",
    label: "CMS React project",
    hours: 0,
    detail: "A HubSpot Projects theme. Hours come only from the items below."
  }
];
var projectName = "Project";
var groups = [
  { id: "design", label: "Design", layout: "pair" },
  { id: "site", label: "", layout: "tiles" },
  { id: "languages", label: "Languages", layout: "wide" },
  { id: "features", label: "Extra features", layout: "tiles" },
  { id: "blog", label: "Blog", layout: "tiles" },
  { id: "catalogue", label: "", layout: "tiles" },
  { id: "membership", label: "Memberships", layout: "tiles" },
  { id: "content", label: "Content", layout: "tiles" }
];
var basicsTileIds = [
  "templates",
  "sections",
  "menu",
  "header",
  "footer",
  "setup",
  "kickoff",
  "training"
];
var madeLineIds = { variants: "ai-variants", management: "project-management" };
var projectBasicIds = ["kickoff", "training"];
var onceBasicIds = ["header", "footer", "setup", "kickoff"];
var hubName = {
  marketing: "Marketing Hub",
  service: "Service Hub",
  operations: "Operations Hub",
  sales: "Sales Hub",
  commerce: "Commerce Hub",
  crm: "Smart CRM"
};
var parcels = [
  {
    id: "essential",
    label: packageName.essential,
    customer: "A smaller website: up to 4 page templates, 10 sections, one language and simple menu",
    usualEdition: "starter",
    maxExtras: 0,
    items: []
  },
  {
    id: "growth",
    label: packageName.growth,
    customer: "A larger website: 5 or more page templates, more sections or languages, or an advanced menu, search, or blog.",
    usualEdition: "professional",
    maxExtras: 0,
    items: []
  },
  {
    id: "platform",
    label: packageName.platform,
    customer: "The website plus a product catalogue, and other extra features.",
    usualEdition: "professional",
    maxExtras: 0,
    items: []
  }
];
var shapeChoices = parcels.map((parcel) => ({
  id: parcel.id,
  label: parcel.label,
  customer: parcel.customer,
  usualEdition: parcel.usualEdition
}));
function getStartingPoint(id) {
  const found = startingPoints.find((item) => item.id === id);
  if (!found)
    throw new Error(`Unknown starting point: ${id}`);
  return found;
}
function getParcel(id) {
  const found = parcels.find((item) => item.id === id);
  if (!found)
    throw new Error(`Unknown parcel: ${id}`);
  return found;
}
var rulePackages = ["growth", "platform"];
var ruleEditions = ["professional", "enterprise"];
var places = ["basics", "shelf", "blog", "catalogue", "membership"];
var placeName = {
  blog: "Blog",
  catalogue: "Product catalogue",
  membership: "Memberships"
};
var catalogueId = "product-catalogue";
var designChoices = [
  {
    kind: "ai",
    id: "ai-design",
    feedbackId: "ai-feedback",
    feedbackName: "AI feedback",
    label: "AI generated",
    name: "AI generated design",
    note: "AI generates whole designs from the client's brief. The client picks one."
  },
  {
    kind: "nimbly",
    id: "nimbly-design",
    feedbackId: "nimbly-feedback",
    feedbackName: "Nimbly feedback",
    label: "Nimbly",
    name: "Nimbly design",
    note: "A designer adapts Nimbly's default templates to the client's brief."
  },
  {
    kind: "custom",
    id: "custom-design",
    feedbackId: "custom-feedback",
    feedbackName: "Custom feedback",
    label: "Custom",
    name: "Custom design",
    note: "A designer creates a fully custom design from the client's brief."
  },
  {
    kind: "none",
    id: "no-design",
    label: "None",
    name: "No design",
    note: "The client provides the design. No design hours; build hours as for Custom."
  }
];
var startingDesign = designChoices.find((choice) => choice.kind === "nimbly");
var ruleTileIds = [
  ...designChoices.flatMap((choice) => [
    choice.id,
    ...choice.feedbackId ? [choice.feedbackId] : []
  ]),
  "languages"
];
var neededIds = basicsTileIds;
var partsOf = {
  "blog-setups": ["blog-list", "blog-post", "blog-recent"],
  "product-catalogue": ["catalogue-custom", "favorite-products", "related-products"],
  membership: ["membership-groups", "membership-social", "membership-area"]
};
var cardPlaces = {
  "blog-setups": "blog",
  "product-catalogue": "catalogue",
  membership: "membership"
};
var optionalPartIds = [
  "blog-recent",
  "favorite-products",
  "related-products",
  "membership-social",
  "membership-area"
];
function requiredPartsOf(id) {
  return (partsOf[id] ?? []).filter((part) => !optionalPartIds.includes(part) && part !== "catalogue-custom");
}
function ownerOf(id) {
  return Object.entries(partsOf).find(([, parts]) => parts.includes(id))?.[0];
}
function hasStatus(id) {
  return !isAlwaysOn(id) && !ruleTileIds.includes(id) && (!isPart(id) || optionalPartIds.includes(id));
}
function isPart(id) {
  return Object.values(partsOf).some((parts) => parts.includes(id));
}
function isSource(id, place) {
  return place === "catalogue" && !isPart(id);
}
var moduleBasedOption = "Module based";
var ssoOption = "SSO";
function blockingOption(id, place) {
  if (isSource(id, place))
    return { option: moduleBasedOption, part: "related-products" };
  if (id === "membership")
    return { option: ssoOption, part: "membership-social" };
  return;
}
function fail(row, message) {
  throw new Error(`${row.item || row.id}${row.option ? `, ${row.option}` : ""}: ${message}`);
}
function number(row, column, fallback) {
  const text = row[column];
  if (text === "")
    return fallback;
  const value = Number(text);
  if (!Number.isInteger(value) || value < 0) {
    fail(row, `${column} must be a whole number, 0 or more. It is "${text}"`);
  }
  return value;
}
function blank(row, columns, why) {
  for (const column of columns) {
    if (row[column] !== "")
      fail(row, `${column} must be empty: ${why}`);
  }
}
function needs(row, column, names) {
  const text = row[column];
  if (text === "")
    return null;
  const match = /^(\w+)(?:\s+from\s+(\d+))?$/.exec(text);
  const known = names.find((item) => item === match?.[1]);
  if (!match || !known) {
    fail(row, `${column} must be ${names.join(" or ")}, and to start at a quantity, "from" and that number, as in ${names[0]} from 5. It is "${text}"`);
  }
  return { name: known, at: match[2] === undefined ? null : Number(match[2]) };
}
function inSentence(label) {
  const word = label.split(" ")[0] ?? "";
  return /[A-Z]/.test(word.slice(1)) ? label : label.charAt(0).toLowerCase() + label.slice(1);
}
var withQty = (text, qty) => text.replaceAll("{qty}", String(qty));
function packageReason(step, label, mode) {
  const text = mode ? `${mode} ${inSentence(label)}` : step.at === null ? label : `{qty} ${inSentence(label)}`;
  return (qty) => withQty(text, qty);
}
function editionReason(step, label, mode) {
  const tier = `Content Hub ${editionLabel[step.name]}`;
  if (mode)
    return `${mode} ${inSentence(label)} needs ${tier}`;
  return step.at === null ? `${label} needs ${tier}` : `{qty} ${inSentence(label)} need ${tier}`;
}
function checkNote(row) {
  for (const [, name] of row.note.matchAll(/\{(\w*)\}/g)) {
    if (name !== "build")
      fail(row, `note can hold {build}, the build hours, and nothing else in { }`);
  }
  return row.note;
}
function fillNote(text, build, choice) {
  return text.replaceAll("{build}", String(build[buildKind(choice)]));
}
function tileNote(tile, choice) {
  return fillNote(tile.summary, tile.build, choice);
}
function optionNotes(tile, choice) {
  return tile.modes?.map((mode) => mode.detail ? fillNote(mode.detail, mode.build, choice) : tileNote(tile, choice)) ?? [tileNote(tile, choice)];
}
var noBuild = { ai: 0, nimbly: 0, custom: 0 };
var noDesign = { ai: 0, nimbly: 0, custom: 0 };
var same = (hours) => ({ ai: hours, nimbly: hours, custom: hours });
function buildRate(row) {
  return {
    ai: number(row, "build-ai", 0),
    nimbly: number(row, "build-nimbly", 0),
    custom: number(row, "build-custom", 0)
  };
}
function designRate(row) {
  return {
    ai: number(row, "design-ai", 0),
    nimbly: number(row, "design-nimbly", 0),
    custom: number(row, "design-custom", 0)
  };
}
var hourColumns = [
  "build-ai",
  "build-nimbly",
  "build-custom",
  "design-ai",
  "design-nimbly",
  "design-custom"
];
function placeOf(row) {
  const place = places.find((item) => item === row.place);
  if (!place)
    fail(row, `place must be one of ${places.join(", ")}. It is "${row.place}"`);
  const basic = basicsTileIds.some((id) => id === row.id);
  const owner = cardPlaces[row.id] ? row.id : ownerOf(row.id);
  const expected = basic ? "basics" : owner ? cardPlaces[owner] ?? null : null;
  if (expected && place !== expected)
    fail(row, `place must be ${expected}. It is ${place}`);
  if (!expected && place !== "shelf" && place !== "catalogue") {
    const fixed = place === "basics" ? [...basicsTileIds] : Object.keys(cardPlaces).filter((id) => cardPlaces[id] === place).flatMap((id) => [id, ...partsOf[id] ?? []]);
    fail(row, `place cannot be ${place}: it holds ${fixed.join(", ")}`);
  }
  if (row.type !== "" && row.type !== "content" && row.type !== "project") {
    fail(row, `type must be empty (build), content or project. It is "${row.type}"`);
  }
  if (row.type === "content" && place !== "shelf") {
    fail(row, "type can be content on items of the shelf only");
  }
  if (row.type === "project" && place !== "shelf" && place !== "basics") {
    fail(row, "type can be project on items of the site basics and the shelf only");
  }
  if (place === "basics") {
    const fixed = projectBasicIds.includes(row.id) ? "project" : "";
    if (row.type !== fixed) {
      fail(row, `type is fixed in the site basics: ${fixed ? "project" : "empty (build)"}`);
    }
    if (onceBasicIds.includes(row.id) && (row.unit || row.option)) {
      fail(row, "unit and option must be empty: it is in every estimate once");
    }
  }
  return place;
}
function groupOf(row, place) {
  if (place === "basics")
    return "site";
  if (place === "shelf")
    return row.type === "content" ? "content" : "features";
  return place;
}
function bucketOf(group, type = "") {
  if (group === "design")
    return "design";
  if (type === "project")
    return "project";
  return group === "content" ? "content" : "implementation";
}
function statusOf(row) {
  if (isSource(row.id, row.place) && row.status === "") {
    fail(row, "status must be soon or hidden: a source of products is live with its options, and this one has none yet");
  }
  if (row.status === "")
    return {};
  if (!hasStatus(row.id)) {
    fail(row, "status can be set on items of the shelf, sources of products and parts added on their own. This one is always shown");
  }
  if (row.status === "soon")
    return { disabled: true, badge: "planned" };
  if (row.status === "hidden")
    return { hidden: true };
  fail(row, `status must be empty (live), soon or hidden. It is "${row.status}"`);
}
function tierMark(item, qty = item.initial) {
  const edition = item.rule.at(qty).edition;
  if (edition === "professional")
    return "Pro";
  return edition === "enterprise" ? "Ent" : undefined;
}
function steppedRule(steps) {
  const sorted = [...steps].sort((a, b) => a.at - b.at);
  return {
    at(qty) {
      let found = { edition: "starter", reason: "" };
      for (const step of sorted) {
        if (qty >= step.at)
          found = { edition: step.name, reason: withQty(step.reason, qty) };
      }
      return found;
    }
  };
}
var designInputUnit = "build and design hours";
var designInputId = (id) => `${id}-design`;
function designInputTile(item, code) {
  return {
    ...item,
    id: designInputId(item.id),
    code,
    designInput: undefined,
    designOf: item.id,
    summary: "",
    bucket: "design",
    initial: 0,
    rule: steppedRule([]),
    badge: undefined
  };
}
var templateCounts = {
  "blog-list": { id: "blog-list-count", unit: "templates" },
  "blog-post": { id: "blog-post-count", unit: "templates" },
  "blog-recent": { id: "blog-recent-count", unit: "versions" }
};
function countTile(item, id, unit, code) {
  return {
    id,
    place: item.place,
    code,
    label: item.label,
    group: item.group,
    summary: "",
    build: noBuild,
    includedInBase: 0,
    unit,
    min: 1,
    max: 100,
    initial: 1,
    step: 1,
    stepped: true,
    counts: item.id,
    rule: steppedRule([]),
    bucket: item.bucket,
    design: noDesign
  };
}
function plainTile(row, code, rules) {
  if (!row.item)
    fail(row, "item is empty");
  const place = placeOf(row);
  const group = groupOf(row, place);
  const withDesign = row.unit === designInputUnit;
  const unit = withDesign ? "hours" : row.unit || undefined;
  const hourInput = unit === "hours";
  const min = hourInput ? 0 : 1;
  const max = number(row, "max", unit ? Number.NaN : 1);
  const initial = number(row, "start", min);
  if (Number.isNaN(max))
    fail(row, "max is empty. An item with a unit needs its highest quantity");
  if (!unit && (max !== 1 || initial !== 1)) {
    fail(row, "start and max need a unit, such as templates or hours");
  }
  if (min > max)
    fail(row, `max ${max} is less than ${min}`);
  if (initial < min || initial > max)
    fail(row, `start ${initial} is outside ${min} to ${max}`);
  if (hourInput)
    blank(row, hourColumns, "its hours are entered in the estimate");
  if (withDesign && row.type !== "") {
    fail(row, "type must be empty: build and design hours are build hours and design hours");
  }
  const source = isSource(row.id, place);
  const label = source ? `${placeName.catalogue} (${row.item})` : row.item;
  const pack = needs(row, "package", rulePackages);
  if (pack) {
    rules.push({
      tileId: row.id,
      at: pack.at ?? min,
      exact: false,
      package: pack.name,
      reason: packageReason(pack, label, "")
    });
  }
  const tier = needs(row, "tier", ruleEditions);
  const rule = steppedRule(tier ? [{ name: tier.name, at: tier.at ?? min, reason: editionReason(tier, label, "") }] : []);
  return {
    id: row.id,
    place,
    ...source ? { source: row.item } : {},
    code,
    label,
    group,
    summary: checkNote(row),
    build: hourInput ? same(1) : buildRate(row),
    includedInBase: 0,
    ...unit ? { unit } : {},
    min,
    max,
    initial,
    step: 1,
    stepped: !!unit && !hourInput,
    ...hourInput ? { hourInput: true } : {},
    ...withDesign ? { designInput: designInputId(row.id) } : {},
    ...statusOf(row),
    rule,
    bucket: bucketOf(group, row.type),
    design: designRate(row)
  };
}
function modeTile(rows, entry, rules) {
  const first = rows[0];
  const written = (column) => rows.find((row) => row[column] !== "")?.[column] ?? "";
  const shared = (column) => {
    const value = written(column);
    const other = rows.find((row) => row[column] !== "" && row[column] !== value);
    if (other)
      fail(other, `${column} must be the same on every option of the item, or empty`);
    return value;
  };
  const task = {
    ...first,
    item: shared("item"),
    place: shared("place"),
    type: shared("type"),
    note: first.note
  };
  if (!task.item)
    fail(first, "item is empty");
  const place = placeOf(task);
  const group = groupOf(task, place);
  const isCatalogue = isSource(first.id, place);
  const itemLabel = isCatalogue ? `${placeName.catalogue} (${task.item})` : task.item;
  const names = new Set;
  let starts = "";
  for (const row of rows) {
    if (!row.option)
      fail(row, "every row of an item with options needs an option");
    if (names.has(row.option))
      fail(row, "two rows of the item have this option");
    if (row.option.includes("|"))
      fail(row, 'an option name cannot have "|"');
    names.add(row.option);
    if (!["", "soon", "hidden"].includes(row.status)) {
      fail(row, `status must be empty (live), soon or hidden. It is "${row.status}"`);
    }
    if (row.start !== "") {
      if (row.start !== "1" || starts)
        fail(row, "start is 1 on the option an item starts with, and empty on the others");
      starts = row.option;
    }
  }
  const shown = rows.filter((row) => row.status !== "hidden");
  const live = shown.filter((row) => row.status === "");
  if (!hasStatus(first.id) && live.length === 0) {
    fail(first, "at least one option must be live: the item is always shown");
  }
  const itemStatus = shown.length === 0 ? { hidden: true } : live.length === 0 ? { disabled: true, badge: "planned" } : {};
  let initial = shown.findIndex((row) => row.option === starts && row.status === "") + 1;
  if (!initial)
    initial = Math.max(1, shown.findIndex((row) => row.status === "") + 1);
  const tiers = [];
  const modes = shown.map((row, index) => {
    blank(row, ["max"], "an option has no quantity");
    if (row.unit !== "" && row.unit !== "hours")
      fail(row, "an option's unit is empty, or hours when its hours are entered");
    const at = index + 1;
    const [groupName, label] = row.option.includes(": ") ? row.option.split(": ", 2) : [undefined, row.option];
    const pack = needs(row, "package", rulePackages);
    const tier = needs(row, "tier", ruleEditions);
    if (pack?.at != null || tier?.at != null) {
      fail(row, `an option's package and tier have no "from"`);
    }
    const named = (column) => shown.some((other) => other[column] !== row[column]) ? label : "";
    if (pack) {
      rules.push({
        tileId: row.id,
        at,
        exact: true,
        package: pack.name,
        reason: packageReason(pack, itemLabel, named("package"))
      });
    }
    tiers.push(tier ? { edition: tier.name, reason: editionReason(tier, itemLabel, named("tier")) } : { edition: "starter", reason: "" });
    const detail = checkNote(row);
    const value = entry.options.indexOf(row.option) + 1;
    return {
      label,
      build: row.unit === "hours" ? noBuild : buildRate(row),
      ...detail ? { detail } : {},
      ...groupName ? { group: groupName } : {},
      ...row.unit === "hours" ? { customHours: true } : {},
      ...row.status === "soon" ? { disabled: true } : {},
      value,
      design: designRate(row)
    };
  });
  const level = (qty) => Math.min(modes.length, Math.max(1, Math.round(qty))) - 1;
  const rule = {
    at: (qty) => tiers[level(qty)] ?? { edition: "starter", reason: "" }
  };
  return {
    id: first.id,
    place,
    ...isCatalogue ? { source: task.item } : {},
    code: entry.code,
    label: itemLabel,
    group,
    summary: modes[0]?.detail ?? "",
    build: noBuild,
    includedInBase: 0,
    min: 1,
    max: Math.max(1, modes.length),
    initial,
    step: 1,
    stepped: false,
    ...itemStatus,
    modes,
    rule,
    bucket: bucketOf(group, task.type),
    design: noDesign
  };
}
function rule(rules, name) {
  const text = rules[name];
  const value = Number(text);
  if (text === "" || !Number.isInteger(value) || value < 0) {
    throw new Error(`Rule ${name} must be a whole number, 0 or more. It is "${text}"`);
  }
  return value;
}
function discountRules(rules) {
  const bands = [];
  const steps = [
    { from: null, percent: "ai-discount-percent" },
    { from: "ai-discount-band-2-from", percent: "ai-discount-band-2-percent" },
    { from: "ai-discount-band-3-from", percent: "ai-discount-band-3-percent" }
  ];
  for (const step of steps) {
    const before = bands.at(-1);
    const from = step.from ? rule(rules, step.from) : 0;
    if (step.from && before && from <= before.from) {
      const after = before.from === 0 ? "above 0" : "past the band before";
      throw new Error(`Rule ${step.from} must be more than ${before.from}: ${after}. It is ${from}`);
    }
    const percent = rule(rules, step.percent);
    const least = before?.percent ?? 0;
    if (percent < least || percent > 100) {
      throw new Error(`Rule ${step.percent} must be ${least} to 100: at least the band before. It is ${percent}`);
    }
    bands.push({ from, percent });
  }
  return bands;
}
function roundsTile(id, code, label, unit, included, max, each, summary) {
  if (included < 1 || included > max) {
    throw new Error(`${label}: ${included} ${unit} included must be 1 to ${max}`);
  }
  return {
    id,
    place: "design",
    code,
    label,
    group: "design",
    summary,
    build: same(each),
    includedInBase: included,
    unit,
    min: included,
    max,
    initial: included,
    step: 1,
    stepped: true,
    rule: steppedRule([]),
    bucket: "design",
    design: noDesign
  };
}
function choiceTile(id, code, label, summary) {
  return {
    id,
    place: "design",
    code,
    label,
    group: "design",
    summary,
    build: noBuild,
    includedInBase: 0,
    min: 1,
    max: 1,
    initial: 1,
    step: 1,
    stepped: false,
    rule: steppedRule([]),
    bucket: "design",
    design: noDesign
  };
}
var roundsNote = (included, each) => `${included} included, then ${each}h each`;
function rulePackage(rules, name) {
  const text = rules[name].trim();
  if (text === "")
    return null;
  const found = rulePackages.find((item) => item === text);
  if (!found)
    throw new Error(`Rule ${name} must be growth, platform or empty. It is "${text}"`);
  return found;
}
function ruleTiles(rules, codeOf, packages) {
  const variants = rule(rules, "ai-variants-included");
  const included = rule(rules, "languages-included");
  const second = rule(rules, "languages-second");
  const each = rule(rules, "languages-each");
  const languagesMax = rule(rules, "languages-max");
  const growthFrom = rule(rules, "languages-growth-from");
  const professionalFrom = rule(rules, "languages-professional-from");
  if (included < 1 || included > languagesMax) {
    throw new Error(`Languages: ${included} included must be 1 to ${languagesMax}`);
  }
  packages.push({
    tileId: "languages",
    at: growthFrom,
    exact: false,
    package: "growth",
    reason: (qty) => `${qty} languages`
  });
  const languageRule = steppedRule([
    {
      name: "professional",
      at: professionalFrom,
      reason: "{qty} languages need Content Hub Professional"
    }
  ]);
  const designs = designChoices.flatMap((choice) => {
    const needs = rulePackage(rules, `${choice.kind}-package`);
    if (needs) {
      packages.push({
        tileId: choice.id,
        at: 1,
        exact: false,
        package: needs,
        reason: () => choice.name
      });
    }
    const design = choice.kind === "ai" ? roundsTile(choice.id, codeOf(choice.id), choice.name, "variants", variants, rule(rules, "ai-variants-max"), 0, choice.note) : choiceTile(choice.id, codeOf(choice.id), choice.name, choice.note);
    if (choice.kind === "none" || !choice.feedbackId)
      return [design];
    const rounds = rule(rules, `${choice.kind}-feedback-included`);
    const each = rule(rules, `${choice.kind}-feedback-each`);
    const feedback = roundsTile(choice.feedbackId, codeOf(choice.feedbackId), choice.feedbackName ?? `${choice.label} feedback`, "rounds", rounds, rule(rules, `${choice.kind}-feedback-max`), each, roundsNote(rounds, each));
    return [design, feedback];
  });
  return [
    ...designs,
    {
      id: "languages",
      place: "basics",
      code: codeOf("languages"),
      label: "Languages",
      group: "languages",
      summary: `${included === 1 ? "One included, 2nd" : `${included} included, the next`} is ${second}h, then ${each}h each`,
      build: same(each),
      includedInBase: included,
      firstUnitHours: second,
      unit: "languages",
      min: 1,
      max: languagesMax,
      initial: 1,
      step: 1,
      stepped: true,
      rule: languageRule,
      bucket: "implementation",
      design: noDesign
    }
  ];
}
function pageRule(rules) {
  const max = rule(rules, "pages-max");
  const initial = rule(rules, "pages-start");
  const from = rule(rules, "pages-professional-from");
  if (initial < 1 || initial > max)
    throw new Error(`Rule pages-start ${initial} is outside 1 to ${max}`);
  if (from <= initial || from > max) {
    throw new Error(`Rule pages-professional-from ${from} must be ${initial + 1} to ${max}: above pages-start, up to pages-max`);
  }
  return { min: 1, max, initial, steps: [{ edition: "professional", at: from }] };
}
function buildCatalog(rows, rules, codes) {
  const byId = new Map;
  for (const row of rows) {
    if (!row.id)
      throw new Error("A row has no id");
    if (ruleTileIds.includes(row.id)) {
      throw new Error(`${row.id} cannot be an id: it is made from the rules`);
    }
    const list = byId.get(row.id);
    if (list)
      list.push(row);
    else
      byId.set(row.id, [row]);
  }
  const linked = rows.filter((row) => !basicsTileIds.some((id) => id === row.id));
  const merged = withCodes(codes, [
    ...linked.flatMap((row) => [
      { id: row.id, option: row.option },
      ...row.unit === designInputUnit ? [{ id: designInputId(row.id), option: "" }] : [],
      ...templateCounts[row.id] ? [{ id: templateCounts[row.id]?.id ?? "", option: "" }] : []
    ]),
    ...ruleTileIds.map((id) => ({ id, option: "" })),
    ...rows.filter((row) => basicsTileIds.some((id) => id === row.id)).map((row) => ({ id: row.id, option: row.option }))
  ]);
  const entryOf = new Map(merged.map((entry) => [entry.id, entry]));
  const codeOf = (id) => entryOf.get(id)?.code ?? 0;
  const packageRules = [];
  const list = ruleTiles(rules, codeOf, packageRules);
  for (const [id, own] of byId) {
    const first = own[0];
    if (own.length > 1 && own.some((row) => !row.option)) {
      fail(first, `${id} has ${own.length} rows. An item has one row, or one for each option`);
    }
    const entry = entryOf.get(id);
    const item = first.option ? modeTile(own, entry, packageRules) : plainTile(first, entry.code, packageRules);
    list.push(item);
    if (item.designInput) {
      if (byId.has(item.designInput)) {
        fail(first, `${item.designInput} cannot be an id: it holds ${id}'s design hours`);
      }
      list.push(designInputTile(item, codeOf(item.designInput)));
    }
    const count = templateCounts[id];
    if (count) {
      if (byId.has(count.id))
        fail(first, `${count.id} cannot be an id: it holds how many ${id} there are`);
      item.countedBy = count.id;
      list.push(countTile(item, count.id, count.unit, codeOf(count.id)));
    }
  }
  const tileById = new Map(list.map((item) => [item.id, item]));
  for (const item of list) {
    const owner = item.counts ? ownerOf(item.counts) : undefined;
    const most = owner ? tileById.get(owner)?.max : undefined;
    if (most !== undefined)
      item.max = most;
  }
  const byCode = new Map;
  for (const item of list) {
    const taken = byCode.get(item.code);
    if (taken)
      throw new Error(`${item.label} and ${taken.label} have the same code, ${item.code}`);
    byCode.set(item.code, item);
    for (const name of designKinds.map((kind) => `${kind}-${item.id}`)) {
      if (tileById.has(name))
        throw new Error(`${item.id} cannot be an id: ${name} is one already`);
    }
  }
  for (const id of neededIds) {
    if (!tileById.has(id))
      throw new Error(`The table has no ${id} row. The page is built around it`);
  }
  for (const [id, parts] of Object.entries(partsOf)) {
    if (!tileById.has(id))
      continue;
    for (const part of parts) {
      if (!tileById.has(part))
        throw new Error(`The table has ${id} and not its part, ${part}`);
    }
  }
  for (const [id, own] of byId) {
    const first = own[0];
    const blocking = blockingOption(id, first.place);
    if (blocking && first.option && !own.some((row) => row.option === blocking.option)) {
      const part = tileById.get(blocking.part)?.label ?? blocking.part;
      throw new Error(`${first.item || id}: one option must be called ${blocking.option}: by that name, it blocks ${part}`);
    }
  }
  if (tileById.has("variants"))
    throw new Error("variants cannot be an id");
  for (const id of Object.values(madeLineIds)) {
    const item = tileById.get(id);
    if (item)
      throw new Error(`${item.label}: ${id} cannot be an id: it is a line the estimate makes`);
  }
  const ruleCode = (item) => tileById.get(item.tileId)?.code ?? 0;
  packageRules.sort((a, b) => ruleCode(a) - ruleCode(b) || a.at - b.at);
  return {
    tiles: list,
    byId: tileById,
    byCode,
    packageRules,
    pages: pageRule(rules),
    variantPercent: rule(rules, "ai-variant-percent"),
    aiDiscountBands: discountRules(rules),
    managementPercent: rule(rules, "pm-percent"),
    clientDesignPercent: rule(rules, "pm-none-design-percent"),
    codes: merged
  };
}
function buildCatalogFrom(hoursText, from) {
  return buildCatalog(rowsFrom(parseHours(hoursText), from), rulesFrom(from), from.linkCodes);
}
var active = buildCatalogFrom(liveHoursText, config);
var tiles = active.tiles;
var packageRules = active.packageRules;
var starterPageCap = (active.pages.steps[0]?.at ?? 1) - 1;
var defaultWebsitePages = active.pages.initial;
function getTile(id) {
  const found = active.byId.get(id);
  if (!found)
    throw new Error(`Unknown tile: ${id}`);
  return found;
}
function hasTile(id) {
  return active.byId.has(id);
}
function shelfTiles() {
  return tiles.filter((item) => item.id === catalogueId ? catalogueSources().length > 0 : !item.hidden && !item.designOf && (item.place === "shelf" || cardPlaces[item.id] !== undefined));
}
function isReady(item) {
  return item.id === catalogueId ? catalogueSources().some((source) => !source.disabled) : !item.disabled && !item.hidden;
}
function sourceTiles() {
  return tiles.filter((item) => item.source !== undefined).sort((a, b) => Number(b.id === catalogueId) - Number(a.id === catalogueId));
}
function shelfSource() {
  return sourceTiles().find((item) => !item.disabled && !item.hidden);
}
function catalogueSources() {
  return sourceTiles().filter((item) => !item.hidden);
}
function tileByCode(code) {
  return active.byCode.get(code);
}
function tilesInGroup(group) {
  return tiles.filter((item) => item.group === group);
}
function pageLimits() {
  return active.pages;
}
function pageEdition(count) {
  let found = null;
  for (const step of active.pages.steps) {
    if (count < step.at)
      continue;
    found = {
      edition: step.edition,
      reason: `${step.at - 1}+ website pages need Content Hub ${editionLabel[step.edition]}`
    };
  }
  return found;
}
function modeAt(item, qty) {
  if (!item.modes || item.modes.length === 0)
    return;
  return item.modes[Math.min(item.modes.length, Math.max(1, Math.round(qty))) - 1];
}
function tileMode(item, qty) {
  return modeAt(item, qty);
}
function tileHours(item, qty, choice) {
  if (item.disabled || item.hidden)
    return 0;
  const kind = buildKind(choice);
  if (item.modes && item.modes.length > 0)
    return modeAt(item, qty)?.build[kind] ?? 0;
  const rate = item.build[kind];
  if (!item.unit)
    return rate;
  const units = Math.max(0, qty - item.includedInBase);
  if (units > 0 && item.firstUnitHours !== undefined) {
    return item.firstUnitHours + rate * (units - 1);
  }
  return rate * units;
}
function modeLabel(item, qty) {
  return modeAt(item, qty)?.label;
}
function managementPercent() {
  return active.managementPercent;
}
function clientDesignPercent() {
  return active.clientDesignPercent;
}
function aiDiscountBands() {
  return active.aiDiscountBands;
}
function aiVariantHours(baseHours) {
  return Math.ceil(baseHours * active.variantPercent / 100);
}
function designParts(kind, amountOf) {
  const parts = [];
  for (const group of groups) {
    for (const item of tilesInGroup(group.id)) {
      if (item.hidden || item.disabled)
        continue;
      const amount = amountOf(item);
      if (!amount)
        continue;
      const id = `${kind}-${item.id}`;
      const label = item.label;
      let part;
      const times = amount.times ?? 1;
      const counted = times > 1 && amount.unit ? { unit: amount.unit } : {};
      if (item.modes && item.modes.length > 0) {
        const mode = modeAt(item, amount.qty);
        const rate = mode?.design[kind] ?? 0;
        part = {
          id,
          item: item.id,
          label,
          qty: times,
          ...counted,
          ...mode ? { mode: mode.label } : {},
          hours: rate * times
        };
      } else if (item.stepped) {
        part = {
          id,
          item: item.id,
          label,
          qty: amount.qty,
          ...item.unit ? { unit: item.unit } : {},
          hours: item.design[kind] * amount.qty
        };
      } else {
        part = {
          id,
          item: item.id,
          label,
          qty: times,
          ...counted,
          hours: item.design[kind] * times
        };
      }
      if (part.hours > 0)
        parts.push(part);
    }
  }
  return parts;
}

// src/link.ts
var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
var checkBits = 6;
function pushGamma(bits, value) {
  const binary = Math.max(1, Math.round(value)).toString(2);
  for (let index = 1;index < binary.length; index += 1)
    bits.push(0);
  for (const digit of binary)
    bits.push(digit === "1" ? 1 : 0);
}
function check(bits) {
  let crc = 0;
  for (const bit of bits) {
    const top = crc >> 5 & 1 ^ bit;
    crc = crc << 1 & 63;
    if (top)
      crc ^= 3;
  }
  return crc;
}
function packLink(input) {
  const bits = [input.over ? 1 : 0, input.design >> 1 & 1, input.design & 1];
  for (const value of input.fixed)
    pushGamma(bits, value);
  const entries = [...input.entries].filter(([code]) => Number.isInteger(code) && code >= 1).sort((a, b) => a[0] - b[0]);
  const covered = [0];
  const highest = entries.at(-1)?.[0] ?? 0;
  pushGamma(covered, highest + 1);
  const inSet = new Set(entries.map(([code]) => code));
  for (let code = 1;code <= highest; code += 1)
    covered.push(inSet.has(code) ? 1 : 0);
  const steps = [1];
  pushGamma(steps, entries.length + 1);
  let last = 0;
  for (const [code] of entries) {
    pushGamma(steps, code - last);
    last = code;
  }
  bits.push(...steps.length < covered.length ? steps : covered);
  for (const [, value] of entries)
    pushGamma(bits, value);
  while ((bits.length + checkBits) % 6 !== 0)
    bits.push(0);
  const crc = check(bits);
  const all = [
    ...Array.from({ length: checkBits }, (_, index) => crc >> 5 - index & 1),
    ...bits
  ];
  let out = "";
  for (let index = 0;index < all.length; index += 6) {
    let value = 0;
    for (let bit = 0;bit < 6; bit += 1)
      value = value << 1 | (all[index + bit] ?? 0);
    out += alphabet[value];
  }
  return out;
}
function unpackLink(text, fixedCount) {
  const all = [];
  for (const char of text) {
    const value = alphabet.indexOf(char);
    if (value === -1)
      return null;
    for (let bit = 5;bit >= 0; bit -= 1)
      all.push(value >> bit & 1);
  }
  if (all.length < 12)
    return null;
  let crc = 0;
  for (let index = 0;index < checkBits; index += 1)
    crc = crc << 1 | (all[index] ?? 0);
  const bits = all.slice(checkBits);
  if (check(bits) !== crc)
    return null;
  let at = 0;
  const read = () => at < bits.length ? bits[at++] : null;
  const readGamma = () => {
    let zeros = 0;
    for (;; ) {
      const bit = read();
      if (bit === null || zeros > 40)
        return null;
      if (bit === 1)
        break;
      zeros += 1;
    }
    let value = 1;
    for (let index = 0;index < zeros; index += 1) {
      const bit = read();
      if (bit === null)
        return null;
      value = value * 2 + bit;
    }
    return value;
  };
  const over = read();
  const high = read();
  const low = read();
  if (over === null || high === null || low === null)
    return null;
  const design = high << 1 | low;
  const count = fixedCount(design);
  if (count < 0)
    return null;
  const fixed = [];
  for (let index = 0;index < count; index += 1) {
    const value = readGamma();
    if (value === null)
      return null;
    fixed.push(value);
  }
  const layout = read();
  if (layout === null)
    return null;
  const codes = [];
  if (layout === 0) {
    const highest = readGamma();
    if (highest === null)
      return null;
    for (let code = 1;code < highest; code += 1) {
      const bit = read();
      if (bit === null)
        return null;
      if (bit === 1)
        codes.push(code);
    }
  } else {
    const items = readGamma();
    if (items === null || items - 1 > bits.length)
      return null;
    let last = 0;
    for (let index = 0;index < items - 1; index += 1) {
      const step = readGamma();
      if (step === null)
        return null;
      last += step;
      codes.push(last);
    }
  }
  const entries = [];
  for (const code of codes) {
    const value = readGamma();
    if (value === null)
      return null;
    entries.push([code, value]);
  }
  if (bits.length - at >= 6 || bits.slice(at).some((bit) => bit === 1))
    return null;
  return { over: over === 1, design, fixed, entries };
}
function codeIn(text) {
  const trimmed = text.trim();
  const hash = trimmed.lastIndexOf("#");
  return hash === -1 ? trimmed : trimmed.slice(hash + 1);
}

// src/quote.ts
function discountShare(hours, bands = aiDiscountBands()) {
  let share = 0;
  bands.forEach((band, index) => {
    const end = bands[index + 1]?.from ?? Number.POSITIVE_INFINITY;
    share += Math.max(0, Math.min(hours, end) - band.from) * band.percent;
  });
  return share;
}
function aiDiscount(hours, bands = aiDiscountBands()) {
  const share = discountShare(hours, bands);
  const off = Math.floor(share / 100);
  return off > 0 ? { percent: Math.max(1, Math.floor(share / hours)), hours: off } : null;
}
function discountOf(selection, hours) {
  return choiceOf(selection) === "ai" ? aiDiscount(hours) : null;
}
function managementHours(base, percent) {
  return Math.ceil(base * percent / 100);
}
function clientDesignHours(customDesign, share) {
  return Math.ceil(customDesign * share / 100);
}
function roundHours(value) {
  return Math.round(value * 100) / 100;
}
function formatHours(hours) {
  return roundHours(hours).toFixed(2).replace(/\.?0+$/, "");
}
function clampQuantity(qty, min, max) {
  const rounded = Math.round(qty);
  if (!Number.isFinite(rounded))
    return min;
  return Math.min(max, Math.max(min, rounded));
}
var feedbackIds = designChoices.flatMap((choice) => choice.feedbackId ? [choice.feedbackId] : []);
var designIds = (choice) => [
  choice.id,
  ...choice.feedbackId ? [choice.feedbackId] : []
];
function amountOf(selection) {
  return (item) => {
    const qty = selection.tiles[item.id];
    if (qty === undefined)
      return;
    return { qty, times: timesOf(selection, item), unit: countUnit(item) };
  };
}
function timesOf(selection, item) {
  return item.countedBy ? selection.tiles[item.countedBy] ?? 1 : 1;
}
function countUnit(item) {
  return item.countedBy ? getTile(item.countedBy).unit : undefined;
}
function designOf(selection) {
  return designChoices.find((choice) => selection.tiles[choice.id] !== undefined) ?? startingDesign;
}
function choiceOf(selection) {
  return designOf(selection).kind;
}
function hoursFor(item, qty, selection) {
  if (item.group === "design")
    return 0;
  return tileHours(item, qty, choiceOf(selection));
}
function sourceIn(chosen) {
  return sourceTiles().find((item) => chosen[item.id] !== undefined)?.id;
}
function isIn(chosen, id) {
  return id === catalogueId ? sourceIn(chosen) !== undefined : chosen[id] !== undefined;
}
function isModuleBased(chosen) {
  const source = sourceIn(chosen);
  return source !== undefined && modeLabel(getTile(source), chosen[source] ?? 0) === moduleBasedOption;
}
function customLevel(source) {
  return (getTile(source).modes ?? []).findIndex((mode) => mode.customHours) + 1;
}
var optionName = (mode) => mode ? mode.group ? `${mode.group}: ${mode.label}` : mode.label : "";
var catalogueParts = ["catalogue-custom", "favorite-products", "related-products"];
function isSso(chosen) {
  const level = chosen.membership;
  return level !== undefined && hasTile("membership") ? modeLabel(getTile("membership"), level) === ssoOption : false;
}
function isBlocked(chosen, id) {
  if (id === "related-products")
    return isModuleBased(chosen);
  if (id === "membership-social")
    return isSso(chosen);
  return false;
}
function normalize(selection) {
  const next = {};
  for (const [id, qty] of Object.entries(selection.tiles)) {
    if (!Number.isFinite(qty))
      continue;
    let piece;
    try {
      piece = getTile(id);
    } catch {
      continue;
    }
    if (piece.disabled || piece.hidden)
      continue;
    let level = clampQuantity(qty, piece.min, piece.max);
    if (piece.modes?.[level - 1]?.disabled)
      level = piece.initial;
    next[id] = level;
  }
  for (const [owner, parts] of Object.entries(partsOf)) {
    if (owner === catalogueId)
      continue;
    if (next[owner] === undefined)
      for (const id of parts)
        delete next[id];
    else {
      for (const id of requiredPartsOf(owner))
        next[id] ??= getTile(id).initial;
      for (const id of parts)
        if (isBlocked(next, id))
          delete next[id];
    }
  }
  for (const item of tiles) {
    if (!item.counts || next[item.id] === undefined)
      continue;
    const owner = ownerOf(item.counts);
    const most = owner ? next[owner] ?? 0 : 0;
    const qty = Math.min(most, next[item.id] ?? 1);
    if (next[item.counts] === undefined || qty <= 1)
      delete next[item.id];
    else
      next[item.id] = qty;
  }
  const design = designOf({ ...selection, tiles: next });
  for (const choice of designChoices) {
    if (choice !== design)
      for (const id of designIds(choice))
        delete next[id];
  }
  for (const id of designIds(design))
    next[id] ??= getTile(id).initial;
  for (const item of tiles) {
    if (!item.designInput)
      continue;
    if (next[item.id] === undefined)
      delete next[item.designInput];
    else
      next[item.designInput] ??= 0;
  }
  const source = sourceIn(next);
  for (const item of sourceTiles())
    if (item.id !== source)
      delete next[item.id];
  if (source === undefined)
    for (const id of catalogueParts)
      delete next[id];
  else {
    if (next[source] !== customLevel(source))
      delete next["catalogue-custom"];
    else
      next["catalogue-custom"] ??= getTile("catalogue-custom").initial;
    for (const id of catalogueParts)
      if (isBlocked(next, id))
        delete next[id];
  }
  for (const id of alwaysOnTileIds) {
    if (next[id] === undefined)
      next[id] = getTile(id).initial;
  }
  const pages = clampQuantity(selection.websitePages ?? defaultWebsitePages, pageLimits().min, pageLimits().max);
  return {
    startingPoint: selection.startingPoint,
    websitePages: pages > starterPageCap ? starterPageCap + 1 : Math.min(defaultWebsitePages, starterPageCap),
    tiles: next
  };
}
var isRequiredPart = (id) => {
  const owner = ownerOf(id);
  return owner !== undefined && requiredPartsOf(owner).includes(id);
};
function setSource(selection, sourceId) {
  let source = getTile(sourceId);
  if (source.disabled || source.hidden) {
    const first = shelfSource();
    if (sourceId !== catalogueId || !first)
      return selection;
    source = first;
  }
  const next = { ...selection.tiles };
  const before = sourceIn(next);
  let level = next[source.id] ?? source.initial;
  if (before !== undefined && before !== source.id) {
    const name = optionName(tileMode(getTile(before), next[before] ?? 0));
    const same = (source.modes ?? []).findIndex((mode) => !mode.disabled && optionName(mode) === name);
    if (same !== -1)
      level = same + 1;
    delete next[before];
  }
  next[source.id] = level;
  return normalize({ ...selection, tiles: next });
}
function setTile(selection, tileId, on) {
  const piece = getTile(tileId);
  if (piece.source !== undefined) {
    if (on)
      return setSource(selection, tileId);
    const next = { ...selection.tiles };
    for (const item of sourceTiles())
      delete next[item.id];
    for (const id of catalogueParts)
      delete next[id];
    return normalize({ ...selection, tiles: next });
  }
  if (piece.disabled || piece.hidden)
    return selection;
  if (!on && (isAlwaysOn(tileId) || isRequiredPart(tileId)))
    return selection;
  const owner = ownerOf(tileId);
  if (on && owner !== undefined && !isIn(selection.tiles, owner))
    return selection;
  if (on && isBlocked(selection.tiles, tileId))
    return selection;
  const next = { ...selection.tiles };
  if (on) {
    next[tileId] = piece.initial;
    if (designChoices.some((choice) => choice.id === tileId)) {
      for (const choice of designChoices) {
        if (choice.id !== tileId)
          for (const id of designIds(choice))
            delete next[id];
      }
    }
    return normalize({ ...selection, tiles: next });
  }
  delete next[tileId];
  for (const id of partsOf[tileId] ?? [])
    delete next[id];
  return normalize({ ...selection, tiles: next });
}
function withDesign(selection, designId) {
  return designOf(selection).id === designId ? selection : setTile(selection, designId, true);
}
function setQuantity(selection, tileId, qty) {
  const piece = getTile(tileId);
  if (piece.disabled || piece.hidden)
    return selection;
  if (qty < piece.min) {
    if (isAlwaysOn(tileId) || isRequiredPart(tileId))
      return selection;
    return setTile(selection, tileId, false);
  }
  return normalize({
    ...selection,
    tiles: { ...selection.tiles, [tileId]: qty }
  });
}
function setWebsitePages(selection, websitePages) {
  return normalize({ ...selection, websitePages });
}
function selectionForShape(_shape, websitePages = defaultWebsitePages) {
  return normalize({
    startingPoint: "cms-react",
    websitePages,
    tiles: Object.fromEntries([...alwaysOnTileIds, ...designIds(startingDesign)].map((id) => [id, getTile(id).initial]))
  });
}
var packageRank = { essential: 0, growth: 1, platform: 2 };
function raisePackage(current, next) {
  return packageRank[next] > packageRank[current] ? next : current;
}
function matchedRules(selection) {
  return packageRules.filter((rule) => {
    const qty = selection.tiles[rule.tileId];
    if (qty === undefined)
      return false;
    return rule.exact ? qty === rule.at : qty >= rule.at;
  });
}
function packageFor(selection) {
  return matchedRules(selection).reduce((pack, rule) => raisePackage(pack, rule.package), "essential");
}
function packageReasonsFor(selection) {
  const pack = packageFor(selection);
  return matchedRules(selection).filter((rule) => rule.package === pack).map((rule) => `${rule.reason(selection.tiles[rule.tileId] ?? 0)} → ${getParcel(pack).label}`);
}
var aiVariantsLineId = madeLineIds.variants;
var managementLineId = madeLineIds.management;
function price(selection) {
  const parcel = getParcel(packageFor(selection));
  const extraTileIds = [];
  const lines = [];
  let parcelOpen = 0;
  let listOpen = 0;
  let side = 0;
  for (const group of groups) {
    for (const item of tilesInGroup(group.id)) {
      const qty = selection.tiles[item.id];
      if (qty === undefined || item.group === "design" || item.designOf || item.counts)
        continue;
      const times = timesOf(selection, item);
      const open = hoursFor(item, qty, selection) * times;
      listOpen += open;
      const isContent = item.bucket === "content";
      if (isContent)
        side += open;
      else
        parcelOpen += open;
      const mode = modeLabel(item, qty);
      lines.push({
        id: item.id,
        item: item.designOf ?? item.id,
        label: item.label,
        qty: times > 1 ? times : qty,
        ...item.stepped && item.includedInBase > 0 ? { included: item.includedInBase } : {},
        ...item.unit ? { unit: item.unit } : times > 1 ? { unit: countUnit(item) } : {},
        ...mode ? { mode } : {},
        openHours: roundHours(open),
        billedHours: roundHours(open),
        extra: false,
        bucket: item.bucket
      });
    }
  }
  const pushFeedback = (id) => {
    const qty = selection.tiles[id];
    if (qty === undefined)
      return;
    const rounds = getTile(id);
    const extra = Math.max(0, qty - rounds.includedInBase);
    const hours = extra * rounds.build.custom;
    listOpen += hours;
    parcelOpen += hours;
    lines.push({
      id,
      label: "Feedback",
      qty,
      included: rounds.includedInBase,
      unit: "rounds",
      openHours: hours,
      billedHours: hours,
      extra: false,
      bucket: "design"
    });
  };
  const choice = choiceOf(selection);
  const parts = choice === "none" ? [] : designParts(choice, amountOf(selection));
  const entered = tiles.flatMap((item) => {
    const qty = selection.tiles[item.id];
    if (!item.designOf || qty === undefined)
      return [];
    return [{ id: item.id, item: item.designOf, label: item.label, qty, hours: qty }];
  });
  const place = new Map(tiles.map((item, index) => [item.id, index]));
  const designLines = [...parts, ...entered].sort((a, b) => (place.get(a.item) ?? 0) - (place.get(b.item) ?? 0));
  for (const part of designLines) {
    listOpen += part.hours;
    parcelOpen += part.hours;
    lines.push({
      id: part.id,
      item: part.item,
      label: part.label,
      qty: part.qty,
      ...part.unit ? { unit: part.unit } : {},
      ...part.mode ? { mode: part.mode } : {},
      openHours: part.hours,
      billedHours: part.hours,
      extra: false,
      bucket: "design"
    });
  }
  const aiVariants = selection.tiles["ai-design"];
  if (aiVariants !== undefined) {
    const extraVariants = Math.max(0, aiVariants - getTile("ai-design").includedInBase);
    const baseDesign = parts.reduce((sum, part) => sum + part.hours, 0);
    const variantHours = extraVariants * aiVariantHours(baseDesign);
    listOpen += variantHours;
    parcelOpen += variantHours;
    lines.push({
      id: aiVariantsLineId,
      label: "Variants",
      qty: aiVariants,
      included: getTile("ai-design").includedInBase,
      unit: "designs",
      openHours: variantHours,
      billedHours: variantHours,
      extra: false,
      bucket: "design"
    });
  }
  for (const id of feedbackIds)
    pushFeedback(id);
  const percent = managementPercent();
  const base = lines.filter((line) => line.bucket !== "project").reduce((sum, line) => sum + line.openHours, 0);
  const share = clientDesignPercent();
  const customDesign = choice === "none" ? designParts("custom", amountOf(selection)).reduce((sum, part) => sum + part.hours, 0) : 0;
  const clientDesign = clientDesignHours(customDesign, share);
  const management = managementHours(base + clientDesign, percent);
  listOpen += management;
  parcelOpen += management;
  lines.push({
    id: managementLineId,
    label: "Project management",
    qty: 1,
    mode: clientDesign > 0 ? `${formatHours(percent)}% of ${formatHours(base + clientDesign)}h (${formatHours(base)}h + ${formatHours(share)}% of ${formatHours(customDesign)}h client design)` : `${formatHours(percent)}% of ${formatHours(base)}h`,
    openHours: management,
    billedHours: management,
    extra: false,
    bucket: "project"
  });
  const hours = roundHours(parcelOpen + side);
  const designHours = sumBucket(lines, "design");
  const contentHours = sumBucket(lines, "content");
  const projectHours = sumBucket(lines, "project");
  const implementationOpenHours = sumBucket(lines, "implementation");
  const implementationHours = sumBilled(lines, "implementation");
  const packageOpenHours = roundHours(implementationOpenHours + designHours + projectHours);
  const packageHours = roundHours(hours - contentHours);
  const openHours = roundHours(listOpen);
  return {
    parcel,
    shape: parcel.id,
    label: parcel.label,
    extraTileIds,
    extraCount: extraTileIds.length,
    foundationHours: 0,
    openHours,
    hours,
    savedHours: roundHours(openHours - hours),
    designHours,
    implementationHours,
    implementationOpenHours,
    packageOpenHours,
    packageHours,
    contentHours,
    projectHours,
    lines
  };
}
function sumBucket(lines, bucket) {
  return roundHours(lines.filter((line) => line.bucket === bucket).reduce((sum, line) => sum + line.openHours, 0));
}
function sumBilled(lines, bucket) {
  return roundHours(lines.filter((line) => line.bucket === bucket).reduce((sum, line) => sum + line.billedHours, 0));
}
function pageHits(selection) {
  const hit = pageEdition(selection.websitePages);
  return hit ? [hit] : [];
}
function editionOf(selection) {
  let edition = "starter";
  const pages = pageHits(selection);
  const hits = [
    {
      edition: "starter",
      reason: "Content Hub Starter removes HubSpot branding."
    },
    ...pages
  ];
  for (const [id, qty] of Object.entries(selection.tiles)) {
    hits.push(getTile(id).rule.at(qty));
  }
  for (const hit of hits) {
    if (editionRank[hit.edition] > editionRank[edition])
      edition = hit.edition;
  }
  const reasons = [
    ...new Set(hits.filter((hit) => hit.edition === edition && hit.reason.length > 0).map((hit) => hit.reason))
  ];
  for (const hit of pages) {
    if (!reasons.includes(hit.reason))
      reasons.push(hit.reason);
  }
  return { edition, reasons };
}
var hubOrder = [
  "marketing",
  "service",
  "sales",
  "commerce",
  "operations",
  "crm"
];
function hubsOf(selection) {
  const byHub = new Map;
  for (const [id, qty] of Object.entries(selection.tiles)) {
    if (qty === undefined)
      continue;
    const hub = getTile(id).hub;
    if (!hub)
      continue;
    const current = byHub.get(hub.id);
    if (!current) {
      byHub.set(hub.id, {
        id: hub.id,
        edition: hub.edition,
        title: `${hubName[hub.id]} ${editionLabel[hub.edition]}`,
        details: [hub.detail]
      });
      continue;
    }
    if (!current.details.includes(hub.detail))
      current.details.push(hub.detail);
    if (editionRank[hub.edition] > editionRank[current.edition]) {
      current.edition = hub.edition;
      current.title = `${hubName[hub.id]} ${editionLabel[hub.edition]}`;
    }
  }
  return hubOrder.flatMap((id) => {
    const badge = byHub.get(id);
    return badge ? [badge] : [];
  });
}
function pageSpeedOf(selection) {
  let mobile = 90;
  let desktop = 96;
  let accessibility = 96;
  let seo = 94;
  const security = 95;
  const notes = [];
  const sections = selection.tiles.sections ?? 0;
  if (sections > 14) {
    mobile -= 5;
    desktop -= 2;
    notes.push("Performance: a long run of sections weighs more on a phone.");
  }
  if ((selection.tiles["custom-forms"] ?? 0) > 0) {
    accessibility -= 1;
    notes.push("Accessibility: forms need labels, errors, and a visible focus state.");
  }
  if (selection.tiles["blog-post"] !== undefined)
    seo += 2;
  if ((selection.tiles.languages ?? 1) > 1) {
    seo += 1;
    notes.push("SEO: each language needs hreflang. That work is in the language hours.");
  }
  if (selection.websitePages > starterPageCap) {
    seo -= 1;
    notes.push("SEO: a larger site needs unique titles and a checked sitemap.");
  }
  const clamp = (score) => Math.min(100, Math.max(35, score));
  if (notes.length === 0) {
    notes.push("A light build: labelled controls, one language, no third-party player.");
  }
  return {
    mobile: clamp(mobile),
    desktop: clamp(desktop),
    accessibility: clamp(accessibility),
    seo: clamp(seo),
    security: clamp(security),
    notes
  };
}
function quote(input) {
  const selection = normalize(input);
  const priced = price(selection);
  const { edition, reasons } = editionOf(selection);
  let usualEditionWarning = null;
  if (priced.parcel && editionRank[edition] > editionRank[priced.parcel.usualEdition]) {
    const because = reasons.join(" ");
    const need = editionLabel[edition];
    const usual = editionLabel[priced.parcel.usualEdition];
    usualEditionWarning = because ? `${priced.parcel.label} is usually Content Hub ${usual}. This set needs ${need}: ${because}` : `${priced.parcel.label} is usually Content Hub ${usual}. This set needs ${need}.`;
  }
  const restore = null;
  const packageReasons = packageReasonsFor(selection);
  const discount = discountOf(selection, priced.hours);
  return {
    selection,
    startingPoint: getStartingPoint(selection.startingPoint),
    shape: priced.shape,
    label: priced.label,
    parcel: priced.parcel,
    extraTileIds: priced.extraTileIds,
    extraCount: priced.extraCount,
    foundationHours: priced.foundationHours,
    openHours: priced.openHours,
    hours: priced.hours,
    savedHours: priced.savedHours,
    designHours: priced.designHours,
    implementationHours: priced.implementationHours,
    implementationOpenHours: priced.implementationOpenHours,
    packageOpenHours: priced.packageOpenHours,
    packageHours: priced.packageHours,
    contentHours: priced.contentHours,
    projectHours: priced.projectHours,
    discount,
    totalHours: roundHours(priced.hours - (discount?.hours ?? 0)),
    packageReasons,
    edition,
    editionReasons: reasons,
    usualEditionWarning,
    hubs: hubsOf(selection),
    lines: priced.lines,
    restore,
    pageSpeed: pageSpeedOf(selection)
  };
}
function stepOfLine(line) {
  if (line.bucket === "design")
    return "design";
  if (line.bucket === "content")
    return "content";
  if (line.id === "languages")
    return "languages";
  if (line.id === managementLineId)
    return "basics";
  return basicsTileIds.some((id) => id === line.id) ? "basics" : "addons";
}
function stepHours(result, step, bucket) {
  return roundHours(result.lines.filter((line) => stepOfLine(line) === step && (!bucket || line.bucket === bucket)).reduce((sum, line) => sum + line.openHours, 0));
}
function aiDesignHours(result) {
  return result.lines.filter((line) => line.bucket === "design" && line.id === `ai-${line.item}`).reduce((sum, line) => sum + line.openHours, 0);
}
function aiVariantCost(result) {
  return aiVariantHours(aiDesignHours(result));
}
var linkedBasics = ["templates", "sections", "menu", "languages", "training"];
function fixedCount(design) {
  const choice = designChoices[design];
  if (!choice)
    return -1;
  return (choice.feedbackId ? 1 : 0) + (choice.kind === "ai" ? 1 : 0) + linkedBasics.length;
}
function linkNumber(item, qty) {
  if (item.modes)
    return item.modes[qty - 1]?.value ?? 1;
  return Math.max(0, Math.round(qty) - item.min) + 1;
}
function fromLinkNumber(item, value) {
  if (item.modes)
    return item.modes.findIndex((mode) => mode.value === value) + 1 || item.initial;
  return value - 1 + item.min;
}
var isCoded = (id) => !isAlwaysOn(id) && !designChoices.some((choice) => designIds(choice).includes(id));
function encodeSelection(selection) {
  const tiles2 = selection.tiles;
  const design = designOf(selection);
  const fixed = [];
  if (design.feedbackId)
    fixed.push(Math.max(1, tiles2[design.feedbackId] ?? 1));
  if (design.kind === "ai")
    fixed.push(Math.max(1, tiles2[design.id] ?? 1));
  for (const id of linkedBasics) {
    fixed.push(hasTile(id) ? linkNumber(getTile(id), tiles2[id] ?? getTile(id).initial) : 1);
  }
  const entries = [];
  for (const [id, qty] of Object.entries(tiles2)) {
    if (!isCoded(id) || !hasTile(id))
      continue;
    const item = getTile(id);
    entries.push([item.code, linkNumber(item, qty)]);
  }
  return packLink({
    over: selection.websitePages > starterPageCap,
    design: designChoices.indexOf(design),
    fixed,
    entries
  });
}
function decodeSelection(hash) {
  const packed = unpackLink(codeIn(hash), fixedCount);
  if (!packed)
    return null;
  const choice = designChoices[packed.design];
  if (!choice)
    return null;
  const tilesSelected = { [choice.id]: 1 };
  const fixed = [...packed.fixed];
  if (choice.feedbackId)
    tilesSelected[choice.feedbackId] = fixed.shift() ?? 1;
  if (choice.kind === "ai")
    tilesSelected[choice.id] = fixed.shift() ?? 1;
  for (const id of linkedBasics) {
    const value = fixed.shift() ?? 1;
    if (hasTile(id))
      tilesSelected[id] = fromLinkNumber(getTile(id), value);
  }
  for (const [code, value] of packed.entries) {
    const item = tileByCode(code);
    if (!item || !isCoded(item.id))
      continue;
    tilesSelected[item.id] = fromLinkNumber(item, value);
  }
  return normalize({
    startingPoint: "cms-react",
    websitePages: packed.over ? starterPageCap + 1 : defaultWebsitePages,
    tiles: tilesSelected
  });
}

// src/controls.ts
var store = {
  selection: selectionForShape("essential"),
  open: new Set,
  order: [],
  reveal: null
};
function hoursLabel(hours) {
  return `${formatHours(hours)}h`;
}
function lineHours(result, id) {
  return result.lines.find((line) => line.id === id)?.openHours ?? 0;
}
function addCue(result, id) {
  const next = quote(setTile(result.selection, id, true));
  const design = next.designHours - result.designHours;
  const management = lineHours(next, managementLineId) - lineHours(result, managementLineId);
  return { build: next.hours - result.hours - design - management, design };
}
function designFor(result, ...ids) {
  return result.lines.filter((line) => line.bucket === "design").filter((line) => line.item !== undefined && ids.includes(line.item)).reduce((sum, line) => sum + line.openHours, 0);
}
function ruleFor(id, result) {
  const rule = packageRules.find((item) => item.tileId === id && !fromStart(item));
  if (!rule)
    return;
  const name = packageName[rule.package];
  const mode = getTile(id).modes?.[rule.at - 1];
  if (mode?.disabled)
    return;
  const rank = (shape) => shapeChoices.findIndex((item) => item.id === shape);
  return {
    text: `${mode ? mode.label : `${rule.at}+`} → ${name}`,
    on: rank(result.shape) < rank(rule.package)
  };
}
var fixedIds = ["header", "footer", "setup"];
function projectIds() {
  return [
    ...tiles.filter((item) => item.place === "basics" && item.bucket === "project").map((item) => item.id),
    managementLineId
  ];
}
function fixedHours(result) {
  return fixedIds.reduce((sum, id) => sum + lineHours(result, id), 0);
}
var partIds = [
  ...designChoices.flatMap((choice) => [
    choice.id,
    ...choice.feedbackId ? [choice.feedbackId] : []
  ]),
  ...Object.values(partsOf).flat(),
  ...sourceTiles().slice(1).map((item) => item.id)
];
function shelfLanes() {
  const onShelf = shelfTiles();
  return {
    laneIds: onShelf.filter(isReady).map((tile) => tile.id),
    blockedShelfIds: onShelf.filter((tile) => !isReady(tile)).map((tile) => tile.id)
  };
}
var {
  laneIds,
  blockedShelfIds
} = shelfLanes();
function fromStart(rule) {
  const item = getTile(rule.tileId);
  return rule.exact ? rule.at === item.initial : rule.at <= item.min;
}
function shelfGroupOf(id) {
  const own = id === catalogueId ? shelfSource()?.id ?? id : id;
  const rule = packageRules.find((item) => item.tileId === own && fromStart(item));
  if (rule?.package === "platform")
    return "Needs Platform";
  if (rule?.package === "growth")
    return "Needs Growth";
  return "Any package";
}
function quantityLabel(unit, qty) {
  if (qty === 1 && unit.endsWith("s"))
    return `1 ${unit.slice(0, -1)}`;
  return `${qty} ${unit}`;
}
function lineName(line) {
  const parts = [line.label];
  if (line.mode)
    parts.push(line.mode);
  if (line.unit && line.unit !== "hours") {
    const count = quantityLabel(line.unit, line.qty);
    const extra = line.included === undefined ? 0 : line.qty - line.included;
    parts.push(extra > 0 ? `${count} (${line.included} included, ${extra} extra)` : count);
  }
  return parts.join(" · ");
}
var breakdownGroups = [
  { key: "design", bucket: "design", label: "Design", heading: "Design", total: "designHours" },
  {
    key: "build",
    bucket: "implementation",
    label: "Build",
    heading: "Build",
    total: "implementationHours"
  },
  {
    key: "content",
    bucket: "content",
    label: "Content",
    heading: "Content",
    total: "contentHours"
  },
  {
    key: "project",
    bucket: "project",
    label: projectName,
    heading: projectName,
    total: "projectHours"
  }
];
function groupRows(result, bucket) {
  return result.lines.filter((line) => line.bucket === bucket && (line.openHours > 0 || line.included !== undefined));
}
var minusHours = (hours) => `−${hoursLabel(hours)}`;
function hoursSummary(result) {
  const design = designOf(result.selection);
  const groups = [];
  for (const group of breakdownGroups) {
    const rows = groupRows(result, group.bucket);
    if (rows.length === 0 && group.key !== "design")
      continue;
    let lines = rows.map((line) => ({
      name: lineName(line),
      hours: line.openHours === 0 && line.included !== undefined ? "included" : line.openHours
    }));
    if (rows.length === 1 && rows[0]?.label === group.label)
      lines = [];
    if (group.key === "design" && design.kind === "none") {
      lines = [{ name: "Provided by the client", hours: null }, ...lines];
    }
    const named = (name) => group.key === "design" ? `${name} (${design.label})` : name;
    groups.push({
      key: group.key,
      label: named(group.label),
      heading: named(group.heading),
      hours: result[group.total],
      lines
    });
  }
  return {
    title: `${result.label} package · Content Hub ${editionLabel[result.edition]}`,
    groups,
    discount: result.discount ? {
      name: `AI design discount · ${formatHours(result.discount.percent)}%`,
      hours: result.discount.hours
    } : null,
    total: result.totalHours
  };
}

// src/hubspot/lines.ts
var noEstimate = "the estimate link opens no estimate. Save the estimate again from the estimator.";
function selectionOf(link) {
  return link ? decodeSelection(link) : null;
}
function groupName(group) {
  return breakdownGroups.find((item) => item.key === group.key)?.label ?? group.label;
}
var note = (name) => ({ name, quantity: 1, price: 0, discountPercent: 0 });
function groupLines(group, rate, percent) {
  const name = groupName(group);
  if (group.lines.length === 0) {
    return group.hours > 0 ? [{ name, quantity: group.hours, price: rate, discountPercent: percent }] : [];
  }
  return group.lines.map((line) => {
    if (line.hours === "included")
      return note(`${name} · ${line.name}, included`);
    if (line.hours === null || line.hours === 0)
      return note(`${name} · ${line.name}`);
    return {
      name: `${name} · ${line.name}`,
      quantity: line.hours,
      price: rate,
      discountPercent: percent
    };
  });
}
function dayAfter(today, days) {
  const end = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);
  return end.toISOString().slice(0, 10);
}
function lineCents(line) {
  const off = line.quantity * (line.discountAmount ?? 0) * 100;
  return Math.round(line.quantity * line.price * (100 - line.discountPercent) - off);
}
function linesTotal(lines) {
  return lines.reduce((sum, line) => sum + lineCents(line), 0) / 100;
}
function ownLineIds(saved) {
  return new Set((saved ?? "").split(",").map((id) => id.trim()).filter(Boolean));
}
var numberIn = (value) => {
  if (value === null || value === undefined || value.trim() === "")
    return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};
function addedLines(dealLines, ownIds) {
  const own = ownLineIds(ownIds);
  const place = (line) => numberIn(line.properties[hubspotProps.position]) ?? Number.MAX_SAFE_INTEGER;
  return dealLines.filter((line) => !own.has(line.id)).sort((a, b) => place(a) - place(b) || Number(a.id) - Number(b.id));
}
function addedLine(line) {
  const value = (name) => numberIn(line.properties[name]) ?? 0;
  return {
    id: line.id,
    name: line.properties[hubspotProps.lineName] || "Line item",
    quantity: value(hubspotProps.quantity),
    price: value(hubspotProps.price),
    discountPercent: value(hubspotProps.discountPercent),
    discountAmount: value(hubspotProps.discountAmount)
  };
}
function estimateLines(input) {
  const selection = selectionOf(input.link);
  if (!selection)
    return { ok: false, problem: noEstimate };
  if (input.rate === null || !Number.isFinite(input.rate)) {
    return { ok: false, problem: "Hourly rate is empty." };
  }
  if (input.rate <= 0)
    return { ok: false, problem: "Hourly rate must be above 0." };
  const result = quote(selection);
  const aiPercent = result.discount?.percent ?? 0;
  const extraPercent = input.extraPercent ?? 0;
  if (!Number.isFinite(extraPercent) || extraPercent < 0 || aiPercent + extraPercent > 100) {
    return {
      ok: false,
      problem: `Extra discount % must be from 0 to ${100 - aiPercent}.`
    };
  }
  const percent = aiPercent + extraPercent;
  const summary = hoursSummary(result);
  const lines = summary.groups.flatMap((group) => groupLines(group, input.rate ?? 0, percent));
  const discount = discountNote(aiPercent, extraPercent);
  const editionNotes = [
    note(editionNote(`Content Hub ${editionLabel[result.edition]}`)),
    ...result.hubs.map((hub) => note(editionNote(hub.title)))
  ];
  return {
    ok: true,
    selection: result.selection,
    result,
    code: encodeSelection(result.selection),
    title: `${input.dealName.trim() || "Website"} · ${result.label} package`,
    endDate: dayAfter(input.today, quoteDays),
    hours: result.totalHours,
    packageLabel: result.label,
    aiPercent,
    extraPercent,
    lines,
    discountNote: discount ? note(discount) : null,
    editionNotes,
    total: linesTotal(lines)
  };
}

// src/hubspot/view.ts
function codeFromLink(link) {
  const selection = (link ? decodeSelection(link) : null) ?? selectionForShape("essential");
  return encodeSelection(quote(selection).selection);
}
function savedCodeOf(link) {
  const selection = link ? decodeSelection(link) : null;
  return selection ? encodeSelection(quote(selection).selection) : null;
}
var linkFor = (code) => `${siteUrl}#${code}`;
function selectionOf2(code) {
  return decodeSelection(code) ?? selectionForShape("essential");
}
function applyAction(code, action) {
  const selection = selectionOf2(code);
  const next = nextSelection(selection, action);
  return encodeSelection(quote(next).selection);
}
function nextSelection(selection, action) {
  switch (action.type) {
    case "toggle":
      return setTile(selection, action.id === catalogueId ? catalogueId : action.id, action.on);
    case "number":
      return Number.isFinite(action.value) ? setQuantity(selection, action.id, Math.round(action.value)) : selection;
    case "choose":
      if (action.id === "design")
        return withDesign(selection, action.value);
      if (action.id === "pages") {
        return setWebsitePages(selection, action.value === "over" ? starterPageCap + 1 : defaultWebsitePages);
      }
      if (action.id === "source")
        return setSource(selection, action.value);
      return setQuantity(selection, action.id, Number(action.value));
  }
}
var noHours = () => ({ design: 0, build: 0, content: 0, project: 0 });
function splitOf(result, ...ids) {
  const split = noHours();
  split.design = designFor(result, ...ids);
  for (const line of result.lines) {
    if (!ids.includes(line.id))
      continue;
    if (line.bucket === "implementation")
      split.build += line.openHours;
    else if (line.bucket === "content")
      split.content += line.openHours;
    else if (line.bucket === "project")
      split.project += line.openHours;
  }
  return split;
}
var total = (split) => split.design + split.build + split.content + split.project;
var rowLabel = (tile) => tile.id === "blog-setups" ? placeName.blog : tile.id === catalogueId ? placeName.catalogue : tile.label;
var optionLabel = (mode) => mode.group ? `${mode.group}: ${mode.label}` : mode.label;
function tags(result, tile, qty) {
  const out = [];
  const tier = tierMark(tile, qty ?? tile.initial);
  if (tier)
    out.push(tier);
  if (tile.badge === "planned" || tile.disabled)
    out.push("In development");
  else if (tile.badge === "new")
    out.push("New");
  const rule = ruleFor(tile.id, result);
  if (rule?.on)
    out.push(rule.text);
  return out;
}
function noteFor(result, tile, qty) {
  const choice = choiceOf(result.selection);
  if (tile.modes && qty !== undefined)
    return optionNotes(tile, choice)[qty - 1] ?? "";
  return tileNote(tile, choice);
}
function controlsFor(result, tile, qty) {
  const tiles = result.selection.tiles;
  const out = [];
  if (tile.modes && tile.modes.length > 0) {
    out.push({
      kind: "choice",
      id: tile.id,
      label: tile.label,
      value: String(qty),
      options: tile.modes.map((mode, index) => ({
        value: String(index + 1),
        label: optionLabel(mode),
        ...mode.disabled ? { disabled: true } : {}
      }))
    });
  } else if (tile.hourInput) {
    const design = tile.designInput;
    out.push({
      kind: "hours",
      id: tile.id,
      label: design ? "Build hours" : "Hours",
      value: qty,
      max: tile.max,
      missing: !qty && !(design && tiles[design])
    });
    if (design) {
      out.push({
        kind: "hours",
        id: design,
        label: "Design hours",
        value: tiles[design] ?? 0,
        max: getTile(design).max,
        missing: false
      });
    }
  } else if (tile.unit && tile.max > tile.min) {
    out.push({
      kind: "stepper",
      id: tile.id,
      label: tile.label,
      value: qty,
      min: tile.min,
      max: tile.max,
      step: tile.step,
      unit: tile.unit,
      ...tile.includedInBase > 0 ? { included: tile.includedInBase } : {}
    });
  }
  if (tile.countedBy) {
    const owner = Object.entries(partsOf).find(([, parts]) => parts.includes(tile.id))?.[0];
    const blogs = owner ? tiles[owner] ?? 0 : 0;
    if (blogs > 1) {
      out.push({
        kind: "count",
        id: tile.countedBy,
        label: "How many",
        value: tiles[tile.countedBy] ?? 1,
        min: 1,
        max: blogs
      });
    }
  }
  return out;
}
function tileRow(result, tile) {
  const tiles = result.selection.tiles;
  const qty = tiles[tile.id];
  const on = qty !== undefined;
  const owner = Object.entries(partsOf).find(([, parts]) => parts.includes(tile.id))?.[0];
  const required = owner !== undefined && requiredPartsOf(owner).includes(tile.id);
  const parts = (partsOf[tile.id] ?? []).filter((id) => id !== "catalogue-custom").map((id) => tileRow(result, getTile(id)));
  const ids = [tile.id, ...partsOf[tile.id] ?? []].flatMap((id) => {
    const counter = getTile(id).countedBy;
    return counter ? [id, counter] : [id];
  });
  const split = on ? splitOf(result, ...ids) : noHours();
  return {
    id: tile.id,
    label: rowLabel(tile),
    note: noteFor(result, tile, qty),
    hours: total(split),
    split,
    kind: tile.bucket === "implementation" ? "build" : tile.bucket,
    on,
    switchable: !isAlwaysOn(tile.id) && !required,
    disabled: !!tile.disabled || isBlocked(tiles, tile.id),
    tags: tags(result, tile, qty),
    controls: on ? controlsFor(result, tile, qty) : [],
    parts: on ? parts.map((part) => cued(result, part)) : parts,
    add: null
  };
}
function catalogueRow(result) {
  const tiles = result.selection.tiles;
  const source = sourceIn(tiles);
  const sources = catalogueSources();
  const tile = getTile(source ?? catalogueId);
  const qty = source ? tiles[source] : undefined;
  const controls = [];
  if (source && sources.length > 1) {
    controls.push({
      kind: "choice",
      id: "source",
      label: "Source",
      value: source,
      options: sources.map((item) => ({
        value: item.id,
        label: item.source ?? item.label,
        ...item.disabled ? { disabled: true } : {}
      }))
    });
  }
  if (source && qty !== undefined) {
    controls.push(...controlsFor(result, tile, qty).map((control) => control.kind === "choice" ? { ...control, label: "Complexity" } : control));
  }
  if (tiles["catalogue-custom"] !== undefined) {
    controls.push(...controlsFor(result, getTile("catalogue-custom"), tiles["catalogue-custom"]));
  }
  const parts = (partsOf[catalogueId] ?? []).filter((id) => id !== "catalogue-custom").map((id) => tileRow(result, getTile(id)));
  const split = source ? splitOf(result, source, "catalogue-custom", ...partsOf[catalogueId] ?? []) : noHours();
  return {
    id: catalogueId,
    label: placeName.catalogue,
    note: noteFor(result, tile, qty),
    hours: total(split),
    split,
    kind: "build",
    on: source !== undefined,
    switchable: true,
    disabled: !sources.some((item) => !item.disabled),
    tags: tags(result, tile, qty),
    controls,
    parts: source ? parts.map((part) => cued(result, part)) : [],
    add: null
  };
}
function cued(result, part) {
  if (part.on || !part.switchable || part.disabled || getTile(part.id).hourInput)
    return part;
  return { ...part, add: addCue(result, part.id) };
}
function designPart(result) {
  const tiles = result.selection.tiles;
  const chosen = designOf(result.selection);
  const options = designChoices.map((choice) => ({
    value: choice.id,
    label: choice.label
  }));
  const extra = (tile, label, lineId, note) => {
    const row = tileRow(result, tile);
    const split = { ...noHours(), design: lineHours(result, lineId) };
    return {
      ...row,
      label,
      note,
      hours: split.design,
      split,
      kind: "design",
      switchable: false,
      controls: row.controls.map((control) => control.kind === "stepper" ? { ...control, label, from: tile.includedInBase } : control)
    };
  };
  const rows = [];
  if (chosen.feedbackId && tiles[chosen.feedbackId] !== undefined) {
    const feedback = getTile(chosen.feedbackId);
    rows.push(extra(feedback, "Extra feedback", chosen.feedbackId, noteFor(result, feedback, undefined)));
  }
  if (chosen.kind === "ai") {
    const variants = getTile(chosen.id);
    rows.push(extra(variants, "Extra variants", madeLineIds.variants, `${variants.includedInBase} included, then ${hoursLabel(aiVariantCost(result))} each`));
  }
  const totals = Object.fromEntries(designChoices.map((choice) => [
    choice.id,
    choice.id === chosen.id ? result.totalHours : quote(withDesign(result.selection, choice.id)).totalHours
  ]));
  return {
    choice: { kind: "choice", id: "design", label: "Design", value: chosen.id, options },
    totals,
    note: chosen.note,
    extra: rows.reduce((sum, row) => sum + row.split.design, 0),
    rows
  };
}
function pagesRow(result) {
  const over = result.selection.websitePages > starterPageCap;
  const tier = pageEdition(result.selection.websitePages);
  return {
    id: "pages",
    label: "Website pages",
    note: `Adds no hours. ${starterPageCap}+ needs Professional`,
    hours: 0,
    split: noHours(),
    kind: "none",
    on: true,
    switchable: false,
    disabled: false,
    tags: tier ? [tier.edition === "enterprise" ? "Ent" : "Pro"] : [],
    controls: [
      {
        kind: "choice",
        id: "pages",
        label: "Website pages",
        value: over ? "over" : "under",
        options: [
          { value: "under", label: `Up to ${starterPageCap}` },
          { value: "over", label: `${starterPageCap}+` }
        ]
      }
    ],
    parts: [],
    add: null
  };
}
function managementRow(result) {
  const line = result.lines.find((item) => item.id === managementLineId);
  const split = { ...noHours(), project: line?.openHours ?? 0 };
  return {
    id: managementLineId,
    label: "Project management",
    note: line?.mode ?? "",
    hours: split.project,
    split,
    kind: "project",
    on: true,
    switchable: false,
    disabled: false,
    tags: [],
    controls: [],
    parts: [],
    add: null
  };
}
function basicsPart(result) {
  const rows = ["templates", "sections", "menu", "languages"].map((id) => tileRow(result, getTile(id)));
  const projects = projectIds();
  const folds = [
    {
      id: "fixed",
      title: "Header, footer and launch",
      note: "Always in: on every page, and the go-live",
      sums: { ...noHours(), design: designFor(result, ...fixedIds), build: fixedHours(result) },
      rows: fixedIds.map((id) => tileRow(result, getTile(id)))
    },
    {
      id: "project",
      title: projectName,
      note: "Always in: kick-off, training, project management",
      sums: {
        ...noHours(),
        project: projects.reduce((sum, id) => sum + lineHours(result, id), 0)
      },
      rows: [
        ...projects.filter((id) => id !== managementLineId).map((id) => tileRow(result, getTile(id))),
        managementRow(result)
      ]
    }
  ];
  return {
    sums: {
      ...noHours(),
      project: stepHours(result, "basics", "project"),
      design: designFor(result, ...basicsTileIds),
      build: stepHours(result, "basics", "implementation") + stepHours(result, "languages")
    },
    rows: [...rows, pagesRow(result)],
    folds
  };
}
function featuresPart(result) {
  const tiles = result.selection.tiles;
  const on = laneIds.filter((id) => isIn(tiles, id));
  return {
    count: on.length,
    of: laneIds.length,
    sums: {
      content: stepHours(result, "content"),
      design: designFor(result, ...laneIds, ...partIds),
      build: stepHours(result, "addons", "implementation"),
      project: stepHours(result, "addons", "project")
    },
    rows: on.map((id) => id === catalogueId ? catalogueRow(result) : tileRow(result, getTile(id)))
  };
}
var shelfGroups = [
  ["Any package", "Any package"],
  ["Needs Growth", "Growth"],
  ["Needs Platform", "Platform"]
];
function shelfPart(result) {
  const tiles = result.selection.tiles;
  const off = laneIds.filter((id) => !isIn(tiles, id));
  const shelfRow = (id) => {
    const tile = getTile(id);
    const blocked = blockedShelfIds.includes(id);
    const mark = tierMark(tile);
    return {
      id,
      label: rowLabel(tile),
      note: tileNote(tile, choiceOf(result.selection)),
      tags: [...mark ? [mark] : [], ...blocked ? ["In development"] : []],
      add: blocked || tile.hourInput ? null : addCue(result, id),
      blocked
    };
  };
  const groups = shelfGroups.map(([rule, title]) => ({
    title,
    rows: [
      ...off.filter((id) => shelfGroupOf(id) === rule),
      ...blockedShelfIds.filter((id) => shelfGroupOf(id) === rule)
    ].map(shelfRow)
  })).filter((group) => group.rows.length > 0);
  return { count: off.length, groups };
}
function missingEntries(result) {
  const tiles = result.selection.tiles;
  return Object.keys(tiles).map((id) => getTile(id)).filter((tile) => tile.hourInput && !tile.designOf && !tiles[tile.id] && !(tile.designInput && tiles[tile.designInput])).map((tile) => tile.id === "catalogue-custom" ? "Product catalogue (Custom)" : tile.label);
}
function curve(result) {
  if (choiceOf(result.selection) !== "ai")
    return null;
  const bands = aiDiscountBands();
  const last = bands.at(-1)?.from ?? 100;
  const end = Math.max(last * 2, Math.ceil(result.hours * 1.25 / 10) * 10, 50);
  const points = [];
  for (let hours = 10;hours <= end; hours += 10) {
    points.push({ hours, percent: Math.round(discountShare(hours, bands) / hours * 10) / 10 });
  }
  return points;
}
function estimateView(code) {
  const result = quote(selectionOf2(code));
  const summary = hoursSummary(result);
  const finalCode = encodeSelection(result.selection);
  return {
    code: finalCode,
    link: linkFor(finalCode),
    hours: result.hours,
    totalHours: result.totalHours,
    discount: result.discount,
    packageLabel: result.label,
    edition: `Content Hub ${editionLabel[result.edition]}`,
    packageReasons: result.packageReasons,
    editionReasons: result.editionReasons,
    totals: {
      design: result.designHours,
      build: result.implementationHours,
      content: result.contentHours,
      project: result.projectHours
    },
    design: designPart(result),
    basics: basicsPart(result),
    features: featuresPart(result),
    shelf: shelfPart(result),
    breakdown: {
      title: summary.title,
      groups: summary.groups.map((group) => ({
        heading: group.heading,
        hours: hoursLabel(group.hours),
        lines: group.lines.map((line) => ({
          name: line.name,
          hours: line.hours === null ? "" : line.hours === "included" ? "included" : hoursLabel(line.hours)
        }))
      })),
      discount: summary.discount ? { name: summary.discount.name, hours: minusHours(summary.discount.hours) } : null,
      total: hoursLabel(summary.total)
    },
    missing: missingEntries(result),
    curve: curve(result)
  };
}
var groupLabels = breakdownGroups.map((group) => group.label);
var includedMark = ", included";
function placeOf2(name) {
  const at = name.indexOf(" · ");
  const head = at > 0 ? name.slice(0, at) : name;
  if (!groupLabels.includes(head))
    return { group: "", short: name, included: false };
  const rest = at > 0 ? name.slice(at + 3) : name;
  const included = rest.endsWith(includedMark);
  return {
    group: head,
    short: included ? rest.slice(0, -includedMark.length) : rest,
    included
  };
}
function previewQuote(code, rate, extraPercent, dealName, dealLines = [], ownIds = null) {
  const lines = estimateLines({ link: code, rate, extraPercent, dealName, today: new Date });
  if (!lines.ok)
    return { ok: false, problem: lines.problem };
  const ours = (line) => ({
    ...line,
    ...placeOf2(line.name),
    discountAmount: 0,
    amount: lineCents(line) / 100,
    byHand: false
  });
  const added = addedLines(dealLines, ownIds).map(addedLine);
  const byHand = added.map(({ id: _id, ...line }) => ({
    ...line,
    group: "",
    short: line.name,
    included: false,
    amount: lineCents(line) / 100,
    byHand: true
  }));
  const addedTotal = linesTotal(added);
  return {
    ok: true,
    title: lines.title,
    lines: [
      ...lines.lines.map(ours),
      ...lines.discountNote ? [ours(lines.discountNote)] : [],
      ...byHand,
      ...lines.editionNotes.map(ours)
    ],
    estimateTotal: lines.total,
    addedTotal,
    total: Math.round((lines.total + addedTotal) * 100) / 100,
    aiPercent: lines.aiPercent,
    extraPercent: lines.extraPercent
  };
}
function quoteState(status, quoteId) {
  if (!status)
    return null;
  const { when, what } = statusParts(status);
  const state = (tone, title, short) => ({
    tone,
    title,
    detail: status,
    short
  });
  if (status.startsWith(statusStarts.quoted) || /^Draft quote \d+ made /.test(status)) {
    return state("success", "Draft quote ready", when ?? what);
  }
  if (status.startsWith(statusStarts.notDone))
    return state("error", "Not done", what);
  if (status.startsWith(statusStarts.saved)) {
    const saved = when ? `Estimate saved ${when}` : what;
    return quoteId ? state("warning", "Quote older than the estimate", saved) : state("default", "No quote yet", saved);
  }
  return state("default", "Status", status);
}
function statusParts(status) {
  return {
    when: /\d{1,2} [A-Z][a-z]+ \d{4}, \d{2}:\d{2} UTC/.exec(status)?.[0] ?? null,
    what: status.split(/ UTC: /)[1] ?? status
  };
}
function stepStates(input) {
  const { status, quoteId, savedHours, changed, savesHere, dealTotal = null } = input;
  const last = status ? statusParts(status) : { when: null, what: "" };
  const savedLast = !!status?.startsWith(statusStarts.saved);
  const quoted = !!status && (status.startsWith(statusStarts.quoted) || /^Draft quote \d+ made /.test(status));
  const madeTotal = quoted ? quotedTotal(status ?? "") : null;
  const compared = madeTotal !== null && dealTotal !== null;
  const quoteDiffers = compared && Math.abs(madeTotal - dealTotal) >= 0.005;
  const day = last.when?.split(",")[0] ?? null;
  const known = !!status && !!day && (savedLast || quoted && !!quoteId);
  const note = !known ? "Saved earlier" : savedLast ? `Saved ${day}` : `Used in the draft quote, ${day}`;
  const more = !known ? null : savedLast ? status : `Saved with the draft quote, ${last.when}.`;
  const save = savedHours === null ? {
    tone: "warning",
    title: "Not saved yet",
    why: null,
    note: "Nothing saved yet",
    more: null
  } : {
    ...changed ? { tone: "warning", title: "Unsaved changes", why: null } : { tone: "success", title: "Saved", why: null },
    note,
    more
  };
  const failed = !!status?.startsWith(statusStarts.notDone);
  const quoteStep = failed ? { tone: "error", title: "Not done", why: status ?? null } : !quoteId ? { tone: "default", title: "No quote yet", why: null } : savedLast ? {
    tone: "warning",
    title: "Out of date",
    why: "Made from an earlier estimate. Create quote makes a new draft quote, and deletes this one if it is still a draft. A quote you sent stays."
  } : quoteDiffers ? {
    tone: "warning",
    title: "Out of date",
    why: "The rate, the extra discount or the deal's lines changed since the quote. Create quote makes a new draft quote, and deletes this one if it is still a draft. A quote you sent stays."
  } : quoted && changed ? {
    tone: "success",
    title: "Matches the deal",
    why: "Made from the estimate on the deal. Save your changes first, then Create quote makes a new one."
  } : quoted ? { tone: "success", title: "Draft quote ready", why: status } : { tone: "default", title: "Draft quote", why: status ?? null };
  const saveMark = savedHours !== null && !changed ? "done" : savesHere ? "next" : "wait";
  const marks = {
    estimate: savedHours === null && !savesHere ? "next" : "done",
    save: saveMark,
    quote: saveMark !== "done" ? "wait" : failed || !quoteId || savedLast || quoteDiffers ? "next" : "done"
  };
  return { save, quote: quoteStep, marks, quoteSame: compared && !quoteDiffers };
}
function quotedTotal(status) {
  const found = /: \d+ lines(?:, [^,]*)?, ([\d,]+\.\d{2})(?: [A-Z]{3})?\./.exec(status);
  return found?.[1] ? Number(found[1].replaceAll(",", "")) : null;
}

// src/hubspot/card-engine.ts
var lineItemProps = [
  hubspotProps.lineName,
  hubspotProps.quantity,
  hubspotProps.price,
  hubspotProps.discountPercent,
  hubspotProps.discountAmount,
  hubspotProps.position
];
var estimatorUrl = siteUrl;
export {
  applyAction,
  codeFromLink,
  dealProps,
  estimateView,
  estimatorUrl,
  lineItemProps,
  linkFor,
  previewQuote,
  quoteState,
  savedCodeOf,
  stepStates,
  windowParams
};
