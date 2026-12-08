# HubSpot app: Website estimate

A HubSpot app that estimates a website on a deal, saves the estimate to the
deal, and makes a draft quote from it. Nothing is ever sent to a client: a
person checks the draft quote and sends it.

The project file is `hsproject.json` at the repo root; the app is in
`hubspot/src/app/`.

## What it has

1. **Card A, "Website estimate (window)"**: opens the published estimator in a
   window over the deal. The estimator then shows **Save to deal**: it sends the
   estimate through a HubSpot form with no email field, so no contact is made,
   and closes the window. The card then finds that save and writes it to the
   deal. It shows the saved estimate with the same top as card B: the hours by
   kind, then the three boxes. Box 1 has **Open estimator**; box 2 shows the
   save, which the estimator's **Save to deal** makes; box 3 has **Create
   quote**. As the card shows only the saved estimate, nothing has a yellow
   change tag. As in card B, each box has one short line under its figure, so
   the lines between the parts meet. Under them, two tabs like card B's: Hours,
   and Quote with a preview of the quote.
2. **Card B, "Website estimate (built in)"**: the estimator made of HubSpot's
   own inputs. On top, the total: each kind of hours (Design, Build, Content,
   Project) and the AI discount side by side, each
   with how far it moved since the save in a yellow tag ("+12h"), in equal
   columns: one row down to a card of 528px, else four or three in a row and
   the rest under them.
   Under it, three boxes in the order of the work: in one row down to a card
   of 564px, else two in a row and the third under the first. The card is
   658, 728 or 817px wide in a 1280, 1366 or 1440px window, and 398, 465 or
   536px with the record's right sidebar open. Each has the same parts, split by
   lines: a mark and the step, its tag under it, a big figure with one line
   under it, the buttons. The mark says where the work is: a green tick for a step that
   is done, a filled circle for the next one, an empty circle for one that
   waits for an earlier step. The next step's button is the filled one.
   1. Estimate: the package as a tag (why, on hover); the hours on screen and
      how far they are from the deal ("170h less"); **Undo changes** (back to
      the saved estimate) and **Reset** (back to the estimator's starting
      estimate). Neither saves anything. The HubSpot edition the site needs is
      in the quote and the Quote tab.
   2. Save to deal: whether the estimate on screen is saved, the hours on the
      deal with the day they were saved or used in the draft quote (the time on
      the ⓘ's hover), and **Save estimate**.
   3. Draft quote: the draft quote's state (why, on hover), the total that the
      estimate on the deal gives in whole amounts, under it the rate and the
      extra discount on one short line ("100 USD/h, 10% off"), and **Create
      quote**. A draft quote that someone deleted from the deal counts as none:
      the tag says "No quote yet".
      The quote is made from the estimate on the deal, so **Create quote** is
      greyed out, with "Save first" beside it, until the estimate on screen is
      saved. It makes a new draft quote, and deletes the last one if that is
      still a draft; a quote that was sent stays. While the draft quote has
      the estimate on the deal and the total the deal gives now, **Create
      quote** is greyed out with "Up to date": a new one would be the same.
      When someone changes the rate, the extra discount or the deal's lines
      after the quote, the total differs: the tag says "Out of date" and
      **Create quote** is the next step. Amounts are in the deal's
      currency, or in the account's when the deal has none, as its quote gets.

   In box 1, a change the save doesn't have yet has a yellow arrow; once
   saved, a green tick. The last action's message ("Done", "Not done") and
   "Hours missing" show above the hours by kind. Under the boxes, the design
   in a box of its own: a
   button for each, with the total hours it would give, the chosen one ticked,
   and its note. It sits above the tabs, so a new design shows in the total at
   the top and in the open tab. Then a tab
   for each of the public estimator's parts, with its logic and sums: Design
   (extra rounds and variants, and the AI discount curve), Site basics (open
   first), Features, and Add (the items not in the estimate and what each would
   add), then Hours with the hours breakdown, and Quote with a preview of the
   quote. The tabs are boxes, like folder tabs. Their titles have no hours (the
   total at the top has them); Features and Add have a count, such as
   "Features · 5" and "Add · 8", and Add is greyed out when nothing is left to
   add. In Add, an item in development has a grey **Add** that can't be
   pressed and a grey "In development" tag. Site basics and Features start
   with a line that holds the title and, at the right, the tab's hours by kind
   ("Design 4h · Build 6h"); in a narrow card the hours go under the title.
   In Design, Site basics and Features, each row has the name and its note,
   then its controls, and at the right its hours as the estimator shows them,
   Design over Build. The controls sit beside the name while the name and the
   controls each have 200px (a card from about 600px wide); in a narrower
   card they go under the name (radio buttons still side by side). All rows
   of a tab switch at the same width, so the controls start at the same place
   in every row. The hours start at the same place too, with a trash icon
   beside them in Features (its name on hover) that takes a feature out; in
   Add, **Add** sits there, beside what the item would add. A part's name
   starts after its arrow (↳). A row with more than one control labels each
   one, unless the label repeats the row's name, and its counts and hours are
   narrow fields (80 and 92px), so two controls fit side by side. In
   Features, each feature and its parts sit in a box of their own. A
   card can't colour text, so each figure is a status tag whose dot gives the
   kind: yellow Design, grey Build, green Content, blue Project. Dots are only
   for kinds: messages are coloured tags, green when done, yellow when there is
   something to do, red when it failed.

Both cards end with one line: "App set up." with **Run setup again**, and a
link that opens the estimate in the public estimator.

3. **The function `estimate_actions`**: the code on HubSpot's servers that both
   cards call. It saves an estimate, finds the window's save, makes the quote,
   runs the setup, and reads the account's currency for a deal with none.

Both previews list the quote's lines in its order, the lines added to the deal
by hand included, with the total. They read the deal again when someone
changes the rate, the extra discount or the line items on the deal's page, and
on **Read the deal again**.

Both cards keep the estimate on the deal as the estimator's share link, so an
estimate saved from one card opens in the other, and in the public estimator.

App functions need an Enterprise subscription, or a developer test account.
Quotes need Revenue Hub Professional or Enterprise; a developer test account
has trials of both.

### The deal's properties (group "Website estimate")

| Property               | Internal name             | Filled by         |
| ---------------------- | ------------------------- | ----------------- |
| Estimate link          | `estimate_link`           | the cards         |
| Hourly rate            | `estimate_hourly_rate`    | people, in a card |
| Extra discount %       | `estimate_extra_discount` | people, in a card |
| Estimate status        | `estimate_status`         | the function      |
| Estimate hours         | `estimate_hours`          | the function      |
| Estimate package       | `estimate_package`        | the function      |
| Estimate quote ID      | `estimate_quote_id`       | the function      |
| Estimate line item IDs | `estimate_line_ids`       | the function      |

### The quote

The quote has HubSpot's default template, lasts 30 days, and is titled
"{deal name} · {package} package". Its lines, in order:

1. Each line of the estimator's Copy hours: "Build · Sections · 10 sections",
   quantity = its hours, price = the deal's Hourly rate, discount = the AI design
   percent plus the Extra discount %. Included lines and notes are at 0.
2. A note at 0 with the discounts, such as "Discount on every line above: 21% AI
   design + 10% extra".
3. The lines someone added to the deal by hand, as they are.
4. A note at 0: "Needs HubSpot Content Hub Starter: paid to HubSpot, not in this
   price".

A new quote replaces the deal's estimate lines (never the ones added by hand),
and deletes the last draft quote while it is still a draft. A quote that was
sent stays.

## Build

Run this in the repo folder after a change of `src/` (hours, rules, mappings),
before each upload:

```sh
bun scripts/hubspot-build.ts
```

It writes `hubspot/src/app/functions/estimate.js` (the function) and
`hubspot/src/app/cards/generated/` (the pricing code of the cards). Don't edit
those files.

`hubspot/src/app/cards/` has its own `package.json` and npm lockfile, apart
from the repo's `bun.lock`: HubSpot installs the cards' packages with npm when
it builds them, and the lockfile pins their versions. Keep both in git.

## Upload to a developer test account

Run the HubSpot CLI in the repo folder. `<test>` is the test account's ID, or
its name in the CLI.

1. Create a developer test account in your developer account, or with
   `bunx hs test-account create`. Its trials of every hub are what the app
   needs.
2. `bunx hs account auth` for the test account, if the CLI doesn't have it yet.
3. `bunx hs project validate --account=<test>` checks the files.
4. `bunx hs project upload --account=<test>`. The first time, it asks to create
   the project.
5. `bunx hs project install-app --account=<test>` installs the app.

## Set up the test account

1. Open any deal and add the cards to the deal's view: Settings, Objects, Deals,
   Record customization, the view, then add a card from the Card library with
   Card types set to App. Put card B on a tab of its own: it is wide.
2. In either card, press **Set up**. It makes the property group, the eight
   deal properties and the form "Website estimate saves", and checks the line
   item properties the quote uses. Its report says what it made. Running it
   again changes nothing.
3. If the report says it could not make the form: make it by hand in Marketing,
   Forms. Name it "Website estimate saves", give it one field, Message, and no
   email field.

## Try it

1. A deal with a contact (a quote needs one).
2. Card B: set Hourly rate (in the Quote tab), choose an estimate, press **Save
   estimate**, then **Create quote**. The deal's Quotes card shows the
   draft. Estimate status says what happened.
3. Add a line item to the deal by hand, change the estimate, save it and make
   a quote again: the old draft is gone, the hand line is in the new one.
4. Card A: **Open estimator**, change something, press **Save to deal** in the
   estimator. The window closes and the card shows the saved estimate.

Card A needs the estimator's Save to deal, which the published site has from
the next release on. To try card A before the release, serve `bun run dev`
through an https tunnel: HubSpot refuses a local address in
`permittedUrls.iframe` ("must be valid https URLs and cannot be localhost").
The tunnel must send `Host: localhost:4173`, because Bun's dev server refuses
other hosts. For example, with Cloudflare's `cloudflared`, which prints an
address like `https://<words>.trycloudflare.com`, new on each start:

```sh
cloudflared tunnel --url http://localhost:4173 --http-host-header localhost:4173
```

Add that address to `permittedUrls.iframe` in `src/app/app-hsmeta.json`, build
with `bun scripts/hubspot-build.ts --estimator=<tunnel address>/`, and upload.
When you are done, remove the address, build without `--estimator`, and upload
again.

To try only the estimator's side, with no card: run `bun run dev` and open
`http://localhost:4173/?deal-save=test-save-01&deal=<deal ID>&portal=<account ID>&form=<form ID>`.
Save to deal then sends to the form "Website estimate saves"; its submissions
in HubSpot show what arrived.

## Checked in a developer test account

1. Set up finds the line item properties `hs_discount_percentage`,
   `hs_position_on_quote` and `hs_line_item_currency_code`.
2. The form API makes the form, and the form takes the window's save without
   making a contact. The function found the save in time.
3. HubSpot's default quote template shows each line's discount percent in its
   Unit discount column, and the sum in Total discount.
4. Both previews list a line added by hand, with the totals the quote gets, and
   show a new Extra discount % as soon as someone saves it in the card.
5. A line added by hand with an amount off each unit (`discount`): 2 × $500
   less $10 each is $980 in the preview, in HubSpot's line items and in the
   quote.

## Not checked in HubSpot yet

1. How long HubSpot takes to list a form submission on a busy account: the
   function looks for the window's save for up to 7.5 seconds.
