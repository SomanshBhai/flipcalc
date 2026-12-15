import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";
import Faq from "@/components/Faq";
import { LAST_CHECKED } from "@/lib/marketplaces";

export const metadata = {
  title: "eBay fees explained (2026): what eBay really takes",
  description:
    "eBay's final value fee worked out on a $40 jacket, line by line — the 13.25% fee on price plus shipping, the $0.40 fixed fee, cheaper categories, and sponsored listings. Last checked 12 Dec 2026.",
};

const faqs = [
  {
    q: "Does eBay charge fees on shipping?",
    a: "Yes. For most categories eBay charges its final value fee on the total amount the buyer pays — the item price plus the shipping you charge, and in many cases sales tax too. If you offer free shipping, eBay still charges the fee on the shipping money built into your price.",
  },
  {
    q: "Is the eBay fee always 13.25%?",
    a: "No. 13.25% plus $0.40 per order is the common rate for most categories in the US, but some are lower — trading cards, sneakers over $150, books and music are examples. Check the rate for your exact category in Seller Hub, then type it into the calculator here.",
  },
  {
    q: "Are sponsored listing fees part of the final value fee?",
    a: "No, they are separate and optional. Promoted listings usually cost a few percent of the sale price when the item sells through an ad. They are not itemised in the table below because many sellers do not use them — if you do, count that percentage as another cost.",
  },
];

export default function EbayFeesGuide() {
  return (
    <div className="wrap narrow">
      <ToolHeader
        crumbs={[{ href: "/guides", label: "Guides" }]}
        title="eBay fees, explained with an actual example"
        lede="Most categories are 13.25% + $0.40, charged on everything the buyer pays. Here is what that looks like on one jacket."
        updated={LAST_CHECKED}
      />
      <div className="prose">
        <p>
          The eBay fee surprises people for one simple reason: it is not
          charged on the price you typed into the listing. It is charged on
          the total the buyer paid. Sell a jacket for $40 and charge $5 for
          shipping, and eBay does its maths on $45, not $40.
        </p>
        <p>
          Below is a real kind of sale — a $40 jacket that cost you $12 at a
          thrift store, $5 shipping charged to the buyer, and a $5.50 label
          you actually paid. Watch how little of the $45 is still yours at
          the end.
        </p>

        <h2>The same sale, line by line</h2>
        <table className="data">
          <thead>
            <tr>
              <th>Line</th>
              <th className="r">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sale price</td>
              <td className="r">$40.00</td>
            </tr>
            <tr>
              <td>Shipping paid by buyer</td>
              <td className="r">+$5.00</td>
            </tr>
            <tr>
              <td>
                <strong>Fee base (what eBay charges on)</strong>
              </td>
              <td className="r">
                <strong>$45.00</strong>
              </td>
            </tr>
            <tr>
              <td>Final value fee: 13.25% of $45</td>
              <td className="r">−$5.96</td>
            </tr>
            <tr>
              <td>Fixed fee per order</td>
              <td className="r">−$0.40</td>
            </tr>
            <tr>
              <td>Shipping label you paid</td>
              <td className="r">−$5.50</td>
            </tr>
            <tr>
              <td>What the jacket cost you</td>
              <td className="r">−$12.00</td>
            </tr>
            <tr>
              <td>
                <strong>Profit left</strong>
              </td>
              <td className="r">
                <strong>≈ $21.14</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          In one line: $45 − $5.96 − $0.40 − $5.50 − $12.00 = $21.14. That is
          the jacket, the label and eBay all paid for, before packaging,
          tape, drop-off petrol, or your time taking the photos. Still a
          decent flip — but notice that eBay took $6.36 of a $40 sale, which
          is closer to 16% of the item price than the 13.25% headline.
        </p>

        <div className="callout">
          <p>
            <strong>Before you list:</strong> check the fee rate for your own
            category. Most are 13.25% + $0.40, but some are lower and some
            are not — your Seller Hub fee page is the final word. Fees were
            last checked here on 12 Dec 2026, and eBay changes them without
            much warning.
          </p>
        </div>

        <h2>The shipping surprise</h2>
        <p>
          Because the fee covers shipping, "free shipping" is not free. If
          the label really costs $5.50 and you built that into a $45.50
          listing price, eBay charges 13.25% on the whole $45.50 — including
          the $5.50 that was only ever meant to pay the carrier. You lose
          about 73 cents to the fee on shipping alone. It sounds small. On a
          heavy item with a $12 label, it is $1.59 vanishing before you start.
        </p>
        <p>
          Charging the buyer for shipping the honest way (say, calculated
          shipping) does not avoid the fee, but at least the buyer sees what
          postage costs and you are not quietly eating the label on top.
        </p>

        <h2>The $0.40 hurts cheap items most</h2>
        <p>
          The fixed $0.40 per order looks harmless until the item is cheap.
          On the $40 jacket it is 1% of the price. On a $5 cassette it is
          8% — before the 13.25% is even added. This is why very cheap
          listings are hard to make work on eBay unless you bundle items or
          the postage is generous. When a $4 item barely covers its own
          label, the fixed fee is often the line that tips it into a loss.
        </p>

        <h2>Not every category pays 13.25%</h2>
        <p>
          Some categories pay less, and it is worth 30 seconds to check
          yours. Trading cards, sneakers over $150, books and music are
          among the cheaper ones, which is one reason slabs and trainers
          move in volume there. The preset in the calculators on this site
          uses 13.25% because it covers most everyday flips, but the fields
          are editable for exactly this reason — if your category is 8%,
          type 8%.
        </p>

        <h2>Sponsored listings are a separate bill</h2>
        <p>
          Promoted listings are optional advertising, charged as a
          percentage (roughly 2% to 20%, depending on category and how
          aggressive you bid) only when the item sells through the ad. They
          sit on top of the final value fee, not inside it. If you promote,
          add that percentage to your costs before you decide the listing
          made money. A jacket that clears $21.14, then pays 10% of $45 to
          ads, is really a $16.64 flip.
        </p>

        <h2>Quick break-even check</h2>
        <p>
          A rough way to test a listing: call the total the buyer pays 100%.
          eBay takes roughly 13.25% of that plus $0.40. Then subtract your
          label and what the item cost you. If what is left is under the few
          dollars you wanted for your time, the price is too low — no
          calculator trick will fix that, only a higher price or a cheaper
          item will.
        </p>
        <p>
          Try your own numbers in the{" "}
          <Link href="/fee-calculator/ebay">eBay fee calculator</Link> — it
          does this exact sum, and it also has a target-price mode that works
          backwards from the profit you want.
        </p>
      </div>
      <Faq items={faqs} />
      <p className="small muted" style={{ marginTop: "1.5rem" }}>
        Selling the same item on Depop or Poshmark as well? See{" "}
        <Link href="/guides/reseller-fees-compared">
          the same $40 item on six marketplaces
        </Link>{" "}
        before you decide where it belongs.
      </p>
    </div>
  );
}
