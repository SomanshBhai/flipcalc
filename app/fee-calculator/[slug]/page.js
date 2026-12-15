import Link from "next/link";
import { notFound } from "next/navigation";
import FeeCalculator from "@/components/FeeCalculator";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";
import { marketplaces, getMarketplace, LAST_CHECKED } from "@/lib/marketplaces";

export function generateStaticParams() {
  return marketplaces.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const config = getMarketplace(slug);
  if (!config) {
    return {
      title: "Fee calculator not found",
      description: "That marketplace calculator does not exist on FlipCalc.",
    };
  }
  return {
    title: `${config.name} fee & profit calculator (2026)`,
    description: `Work out what you keep after ${config.shortName} fees: ${config.tagline}. Editable fee presets, last checked ${LAST_CHECKED}. Free, no sign-up.`,
  };
}

function fmtPercent(value) {
  return value ? `${value}%` : "—";
}

function fmtMoney(value) {
  return value ? `$${Number(value).toFixed(2)}` : "—";
}

export default async function FeeCalculatorPage({ params }) {
  const { slug } = await params;
  const config = getMarketplace(slug);

  if (!config) {
    notFound();
  }

  const others = marketplaces.filter((m) => m.slug !== config.slug);
  const guide =
    config.slug === "ebay"
      ? { href: "/guides/ebay-fees", label: "eBay fees explained", desc: "What the final value fee covers and why shipping counts." }
      : { href: "/guides", label: "Guides for resellers", desc: "Plain explanations of marketplace fees, including how fees on different platforms compare." };

  const description = `${config.name} fee and profit calculator. ${config.tagline}. Editable presets, last checked ${LAST_CHECKED}.`;

  return (
    <div className="wrap">
      <WebAppSchema
        name={`${config.name} fee calculator`}
        description={description}
        url={`https://flipcalc-chi.vercel.app/fee-calculator/${config.slug}`}
      />

      <ToolHeader
        crumbs={[
          { href: "/tools", label: "Tools" },
          { href: "/fee-calculator/ebay", label: "Fee calculators" },
        ]}
        title={`${config.name} fee & profit calculator`}
        lede={`${config.tagline}. Type in your sale price, what you paid for the item, shipping on both sides and any other costs, and see what you actually keep. Every fee number below is editable, because presets go out of date.`}
        updated={LAST_CHECKED}
      />

      <FeeCalculator config={config} />

      <section aria-labelledby="about-numbers">
        <h2 id="about-numbers">About these numbers</h2>
        <div className="callout">
          <p>{config.note}</p>
        </div>
        <p className="small muted">
          Presets last checked {LAST_CHECKED}. Categories, countries and seller
          plans differ — if your account says something else, trust your
          account and edit the fields above.
        </p>
      </section>

      <section aria-labelledby="takes-heading">
        <h2 id="takes-heading">What {config.shortName} takes from a typical sale</h2>
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Charge</th>
              <th scope="col">Preset used here</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marketplace fee</td>
              <td className="num">{fmtPercent(config.feePercent)}</td>
            </tr>
            <tr>
              <td>Marketplace fee (fixed, per order)</td>
              <td className="num">{fmtMoney(config.feeFixed)}</td>
            </tr>
            <tr>
              <td>Payment processing fee</td>
              <td className="num">{fmtPercent(config.paymentPercent)}</td>
            </tr>
            <tr>
              <td>Payment processing (fixed, per order)</td>
              <td className="num">{fmtMoney(config.paymentFixed)}</td>
            </tr>
            <tr>
              <td>Listing fee (per listing)</td>
              <td className="num">{fmtMoney(config.listingFixed)}</td>
            </tr>
            <tr>
              <td>Fee base — what the percentages apply to</td>
              <td>{config.feeBase}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <Faq items={config.faqs} />

      <section aria-labelledby="same-item">
        <h2 id="same-item">Same item, different marketplace?</h2>
        <p className="muted">
          Fees are only half the story — what buyers will pay matters too — but
          it helps to see the same price through each calculator.
        </p>
        <div className="index-list">
          {others.map((m, i) => (
            <Link key={m.slug} href={m.url} className="index-row">
              <span className="no num">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="tt">{m.name} fee &amp; profit calculator</span>
                {" — "}
                <span className="td">{m.tagline}</span>
              </span>
              <span className="go" aria-hidden="true">Open →</span>
            </Link>
          ))}
          <Link href="/compare-fees" className="index-row">
            <span className="no num">{String(others.length + 1).padStart(2, "0")}</span>
            <span>
              <span className="tt">Compare fees: same item, every marketplace</span>
              {" — "}
              <span className="td">One price, every marketplace side by side.</span>
            </span>
            <span className="go" aria-hidden="true">Open →</span>
          </Link>
          <Link href={guide.href} className="index-row">
            <span className="no num">{String(others.length + 2).padStart(2, "0")}</span>
            <span>
              <span className="tt">{guide.label}</span>
              {" — "}
              <span className="td">{guide.desc}</span>
            </span>
            <span className="go" aria-hidden="true">Open →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
