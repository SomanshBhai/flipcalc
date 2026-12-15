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

## Step 3 — Put the code on GitHub (free backup)

Do **not** drag folders into the browser — `node_modules` and `.next` are
huge and GitHub will reject them. There is a `.gitignore` file that skips
them automatically. Use these commands instead (Git is already installed):

1. Go to https://github.com and log in.
2. Click **+** (top right) → **New repository**.
3. Name it `flipcalc`. Keep it Public. **Do not** tick "add a README".
   Click **Create repository**.
4. Copy the repo address from that page. It looks like:
   `https://github.com/YOURNAME/flipcalc.git`
5. In the same PowerShell window (stop the dev server first with `Ctrl+C`),
   copy-paste these lines, replacing YOURNAME with your GitHub username:

```powershell
cd "D:\flipcalc"
git init
git add .
git commit -m "FlipCalc first version"
git branch -M main
git remote add origin https://github.com/YOURNAME/flipcalc.git
git push -u origin main
```

6. If GitHub asks you to log in, a browser window opens — log in there.
   Refresh the GitHub repo page. You should see `app`, `components`, etc.

Now your code is safe online. This takes 5 minutes.

## Step 4 — Put the site live on Vercel (free)

1. Go to https://vercel.com and log in with GitHub.
2. Click **Add New → Project**.
3. Pick the `flipcalc` repo. Click **Import**.
4. Do not change anything. Do not add anything. Click **Deploy**.
5. Wait 1–2 minutes. Click **Visit** to see your live site.

Done. Your site is live, free, forever-plan ₹0.

## 10-minute deploy checklist

- [ ] `npm run dev` works on your computer
- [ ] Code uploaded to GitHub
- [ ] Vercel → Import → Deploy clicked
- [ ] Live link opens on your phone also
- [ ] No red error on Vercel page

If Deploy fails: read the red text on Vercel, copy it, and ask for help.
Do not keep clicking randomly.

## First week tasks (small, honest)

Day 1–2:

1. Go to https://search.google.com/search-console
2. Add property: `https://flipcalc.vercel.app`
3. Submit sitemap: type `sitemap.xml` → Submit.
4. Google takes 2–6 weeks to show your pages. This is normal. Wait.

Day 3–7:

5. Share **one** tool link in **one** reseller group where you are active.
   Write honestly, like this:

   > "I made a small free eBay fee calculator because I kept miscalculating
   > my own flips. No signup, it runs in the browser. Feedback welcome if
   > the numbers look off for your category:
   > https://flipcalc.vercel.app/fee-calculator/ebay"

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
