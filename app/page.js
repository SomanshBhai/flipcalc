import Link from "next/link";
import { toolGroups, allTools } from "@/lib/tools";

export const metadata = {
  title: "FlipCalc — fee calculators for resellers, plus small money tools",
  description:
    "Work out what you actually keep after eBay, Depop, Mercari, Poshmark, Etsy or Vinted fees. Plus EMI, SIP, GST, percentage, Discord and image tools. Free, no sign-up, everything runs in your browser.",
};

const mostUsedHrefs = [
  "/fee-calculator/ebay",
  "/compare-fees",
  "/discord-timestamp-generator",
  "/emi-calculator",
  "/youtube-title-checker",
  "/image-compressor",
];

const mostUsed = mostUsedHrefs
  .map((href) => allTools.find((t) => t.href === href))
  .filter(Boolean);

const guides = [
  {
    href: "/guides/ebay-fees",
    title: "eBay fees explained",
    desc: "What the 13.25% actually covers, why shipping counts, and where the other charges hide.",
  },
  {
    href: "/guides/reseller-fees-compared",
    title: "Reseller fees compared",
    desc: "eBay, Depop, Mercari, Poshmark, Etsy and Vinted side by side — percentages, fixed fees and the fine print.",
  },
  {
    href: "/guides/how-to-price-a-flip",
    title: "How to price a flip",
    desc: "Work backwards from what you want to keep, instead of guessing a price and hoping.",
  },
];

export default function HomePage() {
  return (
    <div className="wrap">
      <section aria-labelledby="home-heading">
        <p className="eyebrow">Small tools, made by one person</p>
        <h1 id="home-heading">Work out what you actually keep after fees.</h1>
        <p className="lede">
          FlipCalc is a set of plain calculators for people who sell things
          online. The main ones work out your profit on eBay, Depop, Mercari,
          Poshmark, Etsy, Vinted, Amazon and Shopify after their fees — not
          just the headline percentage. There are also a few small money and
          everyday tools I kept needing myself.
        </p>
        <p>
          No accounts, no sign-up form, and nothing you type here is sent to a
          server. It all runs in your browser.
        </p>
      </section>

      <section aria-labelledby="most-used-heading">
        <h2 id="most-used-heading">Start here — most used</h2>
        <div className="index-list">
          {mostUsed.map((tool, i) => (
            <Link key={tool.href} href={tool.href} className="index-row">
              <span className="no num">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="tt">{tool.title}</span>
                {" — "}
                <span className="td">{tool.desc}</span>
              </span>
              <span className="go" aria-hidden="true">Open →</span>
            </Link>
          ))}
        </div>
        <p className="small muted">
          <Link href="/tools">See every tool, grouped by what it is for</Link>
        </p>
      </section>

      {toolGroups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`}>{group.title}</h2>
          <p className="muted">{group.blurb}</p>
          <div className="tool-cards">
            {group.tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="tool-card">
                <h3>
                  {tool.title}
                  {tool.tag ? <span className="chip">{tool.tag}</span> : null}
                </h3>
                <p>{tool.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="why-home-heading">
        <h2 id="why-home-heading">Why no sign-up?</h2>
        <div className="callout">
          <p>
            Because there is nothing to sign up <em>for</em>. A fee calculator
            does not need your email, and I do not want it.
          </p>
        </div>
        <div className="card">
          <p>
            Everything on this page runs in your browser on your own device.
            There is no database with your numbers in it. If a calculator saves
            a history, it saves it in your browser&apos;s local storage — on
            your device, not here — and clearing your browser data clears it.
          </p>
          <p className="muted small" style={{ marginBottom: 0 }}>
            One honest caveat: fee presets are a starting point, last checked
            against marketplace pages. Marketplaces change them without much
            warning, so every fee number on the calculators can be edited.
          </p>
        </div>
      </section>

      <section aria-labelledby="guides-home-heading">
        <h2 id="guides-home-heading">Guides, if you want the longer version</h2>
        <p className="muted">
          Short, plain explanations. No growth-hacking, just the maths written
          out.
        </p>
        <div className="tool-cards">
          {guides.map((guide) => (
            <Link key={guide.href} href={guide.href} className="tool-card">
              <h3>{guide.title}</h3>
              <p>{guide.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="note-heading">
        <h2 id="note-heading">A note from me</h2>
        <div className="card prose">
          <p>
            I&apos;m Somansh. I build small things on the web — mostly Discord
            bots and little SaaS sites — from India, usually late at night. I
            made FlipCalc because I kept opening five different fee pages to
            work out whether a flip would actually make money, and getting a
            different answer from each one.
          </p>
          <p>
            So this is the version I wanted: one page per marketplace, the
            fixed fees included, shipping counted where the marketplace counts
            it, and every number editable if the preset is wrong for your
            category. The other tools here are the same kind of thing — small,
            boring, useful once a week.
          </p>
          <p style={{ marginBottom: 0 }}>
            If a preset looks out of date, it probably is. Fees change. The
            calculators let you fix the numbers yourself; the{" "}
            <Link href="/about">about page</Link> explains how the site works.
          </p>
        </div>
      </section>
    </div>
  );
}
