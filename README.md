# FlipCalc

Small free tools for people who sell things online — fee/profit calculators
for eBay, Depop, Mercari, Poshmark, Etsy, Vinted, Amazon and Shopify, plus
EMI, SIP, GST, percentage, YouTube title, Discord timestamp, image
compressor and JSON formatter tools.

There is no database, no accounts and no server-side processing of what
users type. Everything runs in the browser, so running cost is ₹0 on free
hosting tiers.

Built with Next.js (App Router, JavaScript — no TypeScript).

## Run it on your computer

You need Node.js 18 or newer installed (Node 24 is fine).

1. Open a terminal in this folder:

   ```powershell
   cd flipcalc
   ```

2. Install dependencies (only needed the first time):

   ```powershell
   npm install
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open http://localhost:3000 in your browser.

To stop it, press `Ctrl+C` in the terminal.

Other commands, if you ever need them:

```powershell
npm run build    # make the production version
npm run start    # run that production version locally
```

## Deploy free on Vercel

No environment variables are needed. There is nothing secret to set.

Option A — from a GitHub repo (recommended, so you have a backup):

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com and sign up / log in with GitHub.
3. Click **Add New → Project**, choose the repository, click **Import**.
4. Leave the framework preset as Next.js. Do not add environment variables.
5. Click **Deploy**. Wait 1–2 minutes.
6. Your site is live at a URL like `flipcalc-chi.vercel.app`.

Later changes: every time you push a commit to GitHub, Vercel redeploys
automatically.

Option B — no GitHub yet: install the Vercel CLI (`npm i -g vercel`), run
`vercel` inside this folder, and follow the prompts. GitHub is easier in
the long run — do Option A if you can.

## After deploying: the domain

The site currently uses `https://flipcalc-chi.vercel.app` in three places:

1. `app/layout.js` — `metadataBase` and the OpenGraph URL
2. `app/sitemap.js` — the `BASE` constant
3. `app/robots.js` — `sitemap` and `host`

If you later connect your own domain (e.g. `flipcalc.com`), replace
`https://flipcalc-chi.vercel.app` with your domain in those three files, then
commit and push. Vercel will redeploy.

Connecting a domain is optional and costs money (~₹700–1,000/year). Skip it
until the site gets real traffic. In Vercel: Project → Settings → Domains →
add your domain → follow the DNS instructions your registrar gives you.

## Google Search Console (how Google finds the site)

1. Go to https://search.google.com/search-console and sign in.
2. Click **Add property** → choose **URL prefix** → enter
   `https://flipcalc-chi.vercel.app`.
3. Verify ownership the way it offers (usually a DNS record or an HTML
   file — follow the on-screen steps).
4. In the left menu click **Sitemaps**, enter `sitemap.xml`, click Submit.
5. Check **Pages** (under Indexing) every week or so. New pages show as
   "Discovered" first, then "Indexed".

Be patient: indexing and first clicks commonly take 2–6 weeks. That is
normal, not a sign anything is broken. Search for
`site:flipcalc-chi.vercel.app` on Google once a week to see what is indexed.

## Updating marketplace fees

Marketplaces change their fees without asking. To update the presets:

1. Open `lib/marketplaces.js`.
2. Change the numbers for that marketplace (`feePercent`, `feeFixed`,
   `paymentPercent`, `paymentFixed`, `listingFixed`) and its `note`.
3. Update `LAST_CHECKED` near the top of the file to the date you checked
   (format like `"12 Dec 2026"`). Pages that import it will show the new
   date automatically.
4. Check the guide pages under `app/guides/` if an example there used the
   old rate — the eBay and comparison guides work through specific numbers.

Users can also edit every percentage inside the calculators themselves, so
a slightly stale preset is never a dead end for a visitor.

## Making money from it later (not yet)

1. **Wait for traffic first.** AdSense and similar programs need real
   visitors; applying on day one usually gets rejected and helps nobody.
2. **AdSense** once you have steady daily visitors: apply, follow their
   review, and put ad slots below the calculator results — never above the
   inputs, never overlapping buttons. Ads over the working part of a tool
   kill trust and repeat visits.
3. **Affiliate links** (e.g. shipping-label services) are fine if labelled
   clearly as affiliate/partner links where they appear. Never disguise an
   ad as a button or a result.
4. **No paid domain or ads until it earns.** The free `.vercel.app` domain
   is enough to learn whether people want these tools.

## File map

```
app/
  layout.js                  site shell: header, footer, global metadata
  globals.css                all styling (paper background, serif headings)
  sitemap.js                 generates /sitemap.xml
  robots.js                  generates /robots.txt
  icon.svg                   favicon (price tag)
  page.js                    home page
  tools/page.js              all-tools index
  about/page.js              about page
  compare-fees/page.js       one item through every marketplace
  guides/page.js             guides index
  guides/ebay-fees/          eBay fees, worked example
  guides/reseller-fees-compared/  same $40 item, six payouts
  guides/how-to-price-a-flip/     pricing a flip that actually profits
  fee-calculator/[slug]/    one calculator page per marketplace
  emi-calculator/  sip-calculator/  gst-calculator/
  percentage-calculator/  youtube-title-checker/
  discord-timestamp-generator/  image-compressor/  json-formatter/
components/
  ToolHeader.js              breadcrumb + title block for tool pages
  Faq.js                     FAQ accordion with FAQ schema
  FeeCalculator.js           shared fee/profit calculator UI
  ...other tool components
lib/
  marketplaces.js            fee presets + LAST_CHECKED date  ← edit fees here
```

## Notes

- No database, no login, nothing typed into the tools is sent anywhere.
- Fee presets were last checked 12 Dec 2026. Marketplaces change fees —
  always tell users to confirm against their own seller page.
- Not affiliated with eBay, Depop, Etsy or any marketplace.
