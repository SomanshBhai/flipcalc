import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";
import Faq from "@/components/Faq";
import { LAST_CHECKED } from "@/lib/marketplaces";

export const metadata = {
  title:
    "Depop vs Mercari vs Poshmark vs eBay fees compared (2026): same $40 jeans, six payouts",
  description:
    "The same $40 jeans run through eBay, Depop, Mercari, Poshmark, Etsy and Vinted. Fees and profit on each, worked out line by line. Last checked 12 Dec 2026.",
};

const faqs = [
  {
    q: "Which marketplace is cheapest for sellers?",
    a: "On fees alone, Vinted (0% seller commission in the US) and then Mercari (sellers pay only payment processing). But the cheapest fee often comes with the hardest audience to sell to at a good price, or shipping rules you have to absorb. Run your real item through the calculators and compare the profit left, not just the percentage.",
  },
  {
    q: "Why does Poshmark leave the least here?",
    a: "Poshmark charges 19.9% on sales of $15 or more — the highest headline fee of the six on this page. It can still be worth it if your buyers are there and pay more, or if you price shipping into the listing, but on an identical $40 sale it keeps the most of your money.",
  },
  {
    q: "Do these numbers include what buyers pay in fees?",
    a: "No. On Mercari and Vinted the buyer pays a service or protection fee on top of the price, so the seller fee looks like zero — but buyers who see that extra charge often offer less to compensate. The table shows what you keep, which is what matters for your profit, but the buyer's total affects what price they will accept.",
  },
];

export default function ResellerFeesComparedGuide() {
  return (
    <div className="wrap narrow">
      <ToolHeader
        crumbs={[{ href: "/guides", label: "Guides" }]}
        title="Depop vs Mercari vs Poshmark vs eBay: same $40 jeans, four payouts"
        lede="Same jeans, same buyer money, same label cost. Six marketplaces keep six different cuts — from $0 on Vinted to $7.96 on Poshmark."
        updated={LAST_CHECKED}
      />
      <div className="prose">
        <p>
          Fee percentages on their own tell you very little. "10%" sounds
          cheap until you add the payment fee. "Free to sell" sounds great
          until the buyer will only pay $25 because they were charged
          protection fees on top.
        </p>
        <p>
          So here is one item, six ways. A pair of jeans listed at <strong>$40</strong>,
          the buyer pays <strong>$5</strong> toward shipping, you pay{" "}
          <strong>$5.50</strong> for the label, and the jeans cost you{" "}
          <strong>$12</strong>. That gives every marketplace the same $45 to
          work with. All that changes is the cut they take.
        </p>

        <h2>The same item, six payouts</h2>
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Marketplace</th>
              <th scope="col">Fees on this sale</th>
              <th scope="col" className="r">Profit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link href="/fee-calculator/ebay">eBay</Link>
                <br />
                <span className="small muted">13.25% of $45 + $0.40</span>
              </td>
              <td className="num">$6.36</td>
              <td className="r num">$21.14</td>
            </tr>
            <tr>
              <td>
                <Link href="/fee-calculator/depop">Depop</Link>
                <br />
                <span className="small muted">10% of $40 + 3.3% + $0.45 on $40</span>
              </td>
              <td className="num">$5.77</td>
              <td className="r num">$21.73</td>
            </tr>
            <tr>
              <td>
                <Link href="/fee-calculator/mercari">Mercari</Link>
                <br />
                <span className="small muted">0% + 2.9% + $0.50 on $40</span>
              </td>
              <td className="num">$1.66</td>
              <td className="r num">$25.84</td>
            </tr>
            <tr>
              <td>
                <Link href="/fee-calculator/poshmark">Poshmark</Link>
                <br />
                <span className="small muted">19.9% of $40 (over $15)</span>
              </td>
              <td className="num">$7.96</td>
              <td className="r num">$19.54</td>
            </tr>
            <tr>
              <td>
                <Link href="/fee-calculator/etsy">Etsy</Link>
                <br />
                <span className="small muted">
                  6.5% of $45 + 3% of $40 + $0.25 + $0.20
                </span>
              </td>
              <td className="num">$4.58</td>
              <td className="r num">$22.92</td>
            </tr>
            <tr>
              <td>
                <Link href="/fee-calculator/vinted">Vinted</Link>
                <br />
                <span className="small muted">0% seller commission (US)</span>
              </td>
              <td className="num">$0.00</td>
              <td className="r num">$27.50</td>
            </tr>
          </tbody>
        </table>
        <p className="small muted">
          Profit here means: $45 in, minus the marketplace fees in column
          two, minus the $5.50 label and the $12 the jeans cost you. Before
          packaging and your time. Etsy adds to about $4.58: 6.5% of $45 is
          $2.93, plus $1.20 payment fee, plus $0.25 and the $0.20 listing fee.
        </p>

        <h2>Reading the table honestly</h2>
        <p>
          The gap between first and last is $7.96 — that is real money on
          cheap flips. If you sell fifty pairs of jeans a month, listing
          them on Vinted instead of Poshmark is worth roughly $400 more in
          your pocket, on fees alone. That is worth knowing.
        </p>
        <p>
          But the cheapest fee is not automatically the best place to sell,
          and anyone who tells you otherwise is selling you a course. Three
          things the table cannot show:
        </p>
        <ul>
          <li>
            <strong>Audience.</strong> Poshmark and Mercari buyers expect to
            make offers and haggle; Depop buyers are younger and price
            sensitive; eBay buyers compare ten listings side by side. The
            $40 price itself might only hold on one or two of these.
          </li>
          <li>
            <strong>Who pays the buyer's fees matters.</strong> On Mercari
            and Vinted the buyer sees an extra service or protection fee on
            top of your price. Many buyers quietly offer less to cover it,
            which hands some of the "free" fee back. On eBay and Etsy the
            buyer sees a cleaner price and you see a bigger fee line.
          </li>
          <li>
            <strong>Shipping rules differ.</strong> Some platforms make you
            buy their label or offer free shipping over a threshold. A $0
            commission with a $6 label you must cover can land you behind a
            10% commission where the buyer pays postage honestly.
          </li>
        </ul>
        <p>
          Poshmark deserves one fair word: its buyers are used to paying up,
          offers there are normal, and a $40 item can often be listed at $45
          and still move. That extra $5 more than covers the gap to eBay in
          the table. On Mercari the reverse happens — buyers see the service
          fee and offer $35, and suddenly the "no seller fee" platform kept
          less than eBay did.
        </p>
        <p>
          The honest way to use this table is as a starting point, not a
          verdict. List the same item on two platforms for a week. Watch
          which one gets the offers, and at what price. Fees decide who
          keeps the money on the sales you make; audience decides whether
          the sale happens at all.
        </p>

        <h2>Run your own item</h2>
        <p>
          Your jeans are not $40 and your label is not $5.50, so the exact
          winner will move. The{" "}
          <Link href="/compare-fees">fee comparison page</Link> runs one item
          through all of them at once, and each calculator —{" "}
          <Link href="/fee-calculator/ebay">eBay</Link>,{" "}
          <Link href="/fee-calculator/depop">Depop</Link>,{" "}
          <Link href="/fee-calculator/mercari">Mercari</Link>,{" "}
          <Link href="/fee-calculator/poshmark">Poshmark</Link>,{" "}
          <Link href="/fee-calculator/etsy">Etsy</Link> and{" "}
          <Link href="/fee-calculator/vinted">Vinted</Link> — lets you change
          the percentages if your country or category is charged differently.
          Fee presets here were last checked on 12 Dec 2026; marketplaces
          change them, so check your seller page for the final word.
        </p>
      </div>
      <Faq items={faqs} />
      <p className="small muted" style={{ marginTop: "1.5rem" }}>
        New to pricing? Read{" "}
        <Link href="/guides/how-to-price-a-flip">
          how to price a flip so you don't lose money quietly
        </Link>{" "}
        next — it covers the costs this table leaves out.
      </p>
    </div>
  );
}
