# FlipCalc — start here after your exam

You are studying. The app is done. Do not touch it now.

Tomorrow, after the exam, you only need 10 minutes. Follow the steps below.

## Step 1 — Open the folder

Open this folder:

```
D:\flipcalc
```

## Step 2 — Open PowerShell here

In File Explorer, click inside the folder's address bar, type `powershell`,
press Enter. A black/blue window opens. You do not need to install anything.
Node v24 is already on this computer.

Copy and paste these commands, one line at a time, press Enter after each:

```powershell
cd "D:\flipcalc"
npm install
npm run dev
```

Wait. You will see: `Ready in ...` and `http://localhost:3000`

Open that link in Chrome. Check the site looks okay. Click 2–3 tools.

To stop: press `Ctrl+C` in the PowerShell window.

## Step 3 — GitHub ✅ DONE

Already done for you. Your code is live at:

**https://github.com/SomanshBhai/flipcalc** (public, branch `main`)

`node_modules` and `.next` were correctly left out (see `.gitignore`).
If you change code later, update GitHub with:

```powershell
cd "D:\flipcalc"
git add .
git commit -m "what you changed"
git push
```

## Step 4 — Vercel ✅ project created, deploys on every push

Done in the browser with you: Vercel project **flipcalc** exists under
your SomanshBhai account, connected to GitHub `SomanshBhai/flipcalc`.
Live domain: **https://flipcalc-chi.vercel.app**
(plain `flipcalc.vercel.app` was already taken by someone else).

From now on, deploying is automatic: every `git push` to `main`
builds and publishes in about a minute. Check status at
https://vercel.com/somansh-bhai/flipcalc/deployments

## 10-minute deploy checklist

- [x] `npm run dev` works on your computer
- [x] Code uploaded to GitHub (SomanshBhai/flipcalc)
- [x] Vercel project created + Git connected
- [ ] Live link opens on your phone also — check https://flipcalc-chi.vercel.app
- [x] Search Console sitemap submitted (15 Dec 2026 — Success, 24 pages discovered)

If Deploy fails: read the red text on Vercel, copy it, and ask for help.
Do not keep clicking randomly.

## First week tasks (small, honest)

Day 1–2:

1. Go to https://search.google.com/search-console
2. Add property: `https://flipcalc-chi.vercel.app`
3. Submit sitemap: type `sitemap.xml` → Submit.
4. Google takes 2–6 weeks to show your pages. This is normal. Wait.

Day 3–7:

5. Share **one** tool link in **one** reseller group where you are active.
   Write honestly, like this:

   > "I made a small free eBay fee calculator because I kept miscalculating
   > my own flips. No signup, it runs in the browser. Feedback welcome if
   > the numbers look off for your category:
   > https://flipcalc-chi.vercel.app/fee-calculator/ebay"

   Do not spam many groups. Do not write fake praise. One honest post is good.

6. Check Search Console → Pages after one week. See if pages are indexed.

## Do NOT do these yet

- Do not buy a domain. Free `.vercel.app` is fine for now.
- Do not pay for ads.
- Do not apply for AdSense. Wait for real visitors first.
- Do not change fees every day. Fees were last checked 12 Dec 2026.
  When a marketplace changes fees, edit `lib/marketplaces.js` only.

## If something breaks

1. Run `npm run dev` again and open http://localhost:3000.
2. Read the red error text carefully.
3. Most fixes: close PowerShell, open again, run the 3 commands above.

That's it. Study first. Deploy tomorrow.
