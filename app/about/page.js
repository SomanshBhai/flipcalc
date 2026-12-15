import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";
import { LAST_CHECKED } from "@/lib/marketplaces";

export const metadata = {
  title: "About FlipCalc",
  description:
    "Who made FlipCalc, why, and how it works: no accounts, no database, everything runs in your browser. Made by Somansh in India. Fee presets last checked 12 Dec 2026.",
};

export default function AboutPage() {
  return (
    <div className="wrap narrow">
      <ToolHeader
        crumbs={[{ href: "/about", label: "About" }]}
        title="About FlipCalc"
        lede="A small site with calculators I kept needing myself. This page is the boring, honest version of how it works."
      />

      <div className="prose">
        <h2>Who made this</h2>
        <p>
          I&apos;m Somansh, a coder in India. Most of what I build is Discord
          bots and small SaaS sites for other people. FlipCalc started as a
          personal shortcut and stayed up because other people kept asking for
          the same calculators.
        </p>

        <h2>Why I made it</h2>
        <p>
          Two reasons, both selfish at first. I kept getting confused by
          reselling fees — the headline percentage on a marketplace page is
          rarely the whole charge, and the fixed fees, payment fees and
          shipping treatment change the answer by more than the percentage
          does. I also kept needing the same small calculators (EMI, GST,
          a Discord timestamp, shrinking an image) and opening different
          ad-heavy sites every time.
        </p>
        <p>
          So I built the versions I wanted: one page per marketplace fee,
          every charge on its own line, and numbers you can edit when the
          preset does not match your category or country. If it is not exact,
          at least it is honest about what it assumed.
        </p>

        <h2>How it works</h2>
        <p>
          There are no accounts and no database. The calculators run in your
          browser, on your device. Nothing you type into them is sent to a
          server, and images you compress never leave your computer.
        </p>
        <p>
          A few calculators keep a short recent history so you do not have to
          retype the same numbers. That history is stored only in your
          browser&apos;s local storage, on your device. Clearing your browser
          data clears it, and nothing is backed up or shared.
        </p>

        <h2>How it pays for itself</h2>
        <p>
          FlipCalc is free. It costs me a little to host, and right now I
          cover that myself. I may add small, unobtrusive ads later to cover
          costs — if that happens, they will be labelled as ads, not disguised
          as part of a calculator. If I ever add affiliate links, they will be
          labelled too. I will not quietly steer a result toward whoever pays.
        </p>

        <h2>A note on the fee numbers</h2>
        <p>
          The fee presets were last checked on {LAST_CHECKED}. Marketplaces
          change their fees, and rates differ by category, country and seller
          plan, so treat any preset as a starting point. Every fee field in
          the calculators is editable — if yours changed, type the new number
          in. The calculators are for working things out, not financial
          advice, and not a substitute for the fee page in your own seller
          account.
        </p>

        <h2>Contact</h2>
        <p>
          Found a wrong fee, a bug, or a calculator you wish existed? Email me
          at{" "}
          <a href="mailto:somansh12@gmail.com">somansh12@gmail.com</a>. I read
          everything, though replies can be slow — this is a one-person site,
          usually worked on at night.
        </p>
        <p>
          Back to the tools:{" "}
          <Link href="/fee-calculator/ebay">eBay fee calculator</Link>,{" "}
          <Link href="/compare-fees">compare fees</Link>, or the{" "}
          <Link href="/tools">full list of tools</Link>.
        </p>
      </div>
    </div>
  );
}
