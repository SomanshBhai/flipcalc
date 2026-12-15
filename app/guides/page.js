import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";

export const metadata = {
  title: "Guides — reseller fees explained simply",
  description:
    "Short guides on eBay fees, how Depop, Mercari, Poshmark, Etsy and Vinted payouts compare on the same item, and how to price a flip so you do not lose money quietly. Checked 12 Dec 2026.",
};

const guides = [
  {
    no: "01",
    href: "/guides/ebay-fees",
    title: "eBay fees, explained with an actual example",
    desc: "One $40 jacket, worked line by line. Shipping fees, the $0.40 fixed fee, cheaper categories, and why sponsored listings are a separate bill.",
  },
  {
    no: "02",
    href: "/guides/reseller-fees-compared",
    title: "Depop vs Mercari vs Poshmark vs eBay: same $40 jeans, four payouts",
    desc: "The same $40 item run through six marketplaces. You keep about $19.54 on Poshmark and $27.50 on Vinted. The cheap fee is not always the best place to sell.",
  },
  {
    no: "03",
    href: "/guides/how-to-price-a-flip",
    title: "How to price a flip so you don't lose money quietly",
    desc: "The five costs people forget, a break-even price in plain words, and why an $8 tee listed at $20 on Poshmark barely makes $3 before packaging.",
  },
];

export default function GuidesPage() {
  return (
    <div className="wrap narrow">
      <ToolHeader
        title="Guides (the short, honest versions)"
        lede="No long theory. A real item, real numbers, and what is left in your pocket. Fees were last checked on 12 Dec 2026 — they change, so always compare with your own seller page before you list."
      />
      <div className="index-list">
        {guides.map((g) => (
          <Link key={g.href} href={g.href} className="index-row">
            <span className="no num">{g.no}</span>
            <span>
              <span className="tt">{g.title}</span>
              <br />
              <span className="td">{g.desc}</span>
            </span>
            <span className="go">Read →</span>
          </Link>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: "1.5rem" }}>
        Want the numbers for your own item instead of the examples? Use the{" "}
        <Link href="/compare-fees">fee comparison page</Link> or open a single
        calculator, like the <Link href="/fee-calculator/ebay">eBay fee calculator</Link>,
        and type in your price, shipping and what the item cost you.
      </p>
    </div>
  );
}
