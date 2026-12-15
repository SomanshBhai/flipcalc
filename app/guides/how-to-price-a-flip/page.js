import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";
import Faq from "@/components/Faq";
import { LAST_CHECKED } from "@/lib/marketplaces";

export const metadata = {
  title: "How to price a flip so you don't lose money quietly (2026 guide)",
  description:
    "The five costs resellers forget, break-even pricing in plain words, a worked $8 tee example on Poshmark, the 3x cost rule of thumb, and how to handle offers without giving away your profit. Last checked 12 Dec 2026.",
};

const faqs = [
  {
    q: "What is a good profit margin for a flip?",
    a: "There is no universal number, but many resellers aim for at least $10–15 left after fees, shipping and the item cost, or roughly a third of the sale price. On a $20 item that is hard, which is exactly why cheap flips are worth pricing carefully — or skipping.",
  },
  {
    q: "Should I accept a 20% lower offer?",
    a: "Only after you recompute. Fees fall when the price falls, so a 20% lower offer does not cost you a full 20% of profit on percentage-fee platforms — but on flat-fee and fixed-fee sites the label and the $0.40 stay the same, so cheap items suffer more. Type the offer price into the calculator before you tap accept.",
  },
  {
    q: "Is the '3x cost' rule reliable?",
    a: "It is a rough starting point, not a law. On high-fee sites like Poshmark (19.9%), buying at $8 and listing at $24 usually leaves room for fees and shipping. On a no-fee platform it may be leaving money on the table. Use it to filter what you buy, then price the actual item with the calculator.",
  },
];

export default function HowToPriceAFlipGuide() {
  return (
    <div className="wrap narrow">
      <ToolHeader
        crumbs={[{ href: "/guides", label: "Guides" }]}
        title="How to price a flip so you don't lose money quietly"
        lede="Most losing flips look profitable until the fee, the label and a bag you bought months ago are counted. Here is the full list, and a price that survives it."
        updated={LAST_CHECKED}
      />
      <div className="prose">
        <p>
          Nobody loses money on a flip in one big obvious moment. It leaks:
          a fee charged on shipping you forgot about, a fixed fee on a cheap
          item, a label that cost more than the tracker said. By the time
          the payout lands, a "profitable" $20 sale has quietly become $3.
        </p>
        <p>
          Pricing well is mostly remembering to count everything before you
          buy, not after. These are the five costs people forget most often.
        </p>

        <h2>The 5 costs people forget</h2>
        <ol>
          <li>
            <strong>The marketplace fee on shipping.</strong> On eBay and
            Etsy the fee covers what the buyer paid for postage too, not just
            the item. Free shipping does not dodge this — it just hides the
            shipping inside your price, where the fee still finds it.
          </li>
          <li>
            <strong>The fixed per-order fee.</strong> eBay's $0.40, payment
            processing's $0.45 or $0.50 — small numbers that do not shrink
            when your item is cheap. On a $5 sale that fixed fee alone can
            be 8–10% of the price.
          </li>
          <li>
            <strong>The label you actually pay.</strong> Not the shipping you
            charge the buyer, the label you buy. If you charge $5 and the
            label is $5.50, you paid 50 cents out of profit. If you offer
            free shipping on a heavy item, you paid the whole label.
          </li>
          <li>
            <strong>Packaging and the small stuff.</strong> Bags, boxes,
            tape, tissue, printer ink. A dollar here, fifty cents there. Put
            a honest $0.50–$1.50 in "other costs" per parcel and stop
            pretending poly mailers grow on trees.
          </li>
          <li>
            <strong>Your time and travel.</strong> Honestly: the drive to
            the thrift store, listing, photographing, answering offers,
            packing, queueing at the counter. This one does not show up in
            any payout screen, which is why people ignore it — and why a
            week of flipping can end with less money than an afternoon of
            hourly work. You do not have to price it to the cent, but if a
            flip only works if your evening is worth nothing, it does not
            work.
          </li>
        </ol>

        <h2>Break-even, in plain words</h2>
        <p>
          Your break-even price is the lowest price where the money coming
          in exactly covers everything going out:
        </p>
        <div className="callout">
          <p>
            Price the buyer pays <strong>−</strong> marketplace fees{" "}
            <strong>−</strong> the label you pay <strong>−</strong> packaging{" "}
            <strong>−</strong> what the item cost you <strong>= $0</strong>.
            Anything above that price is profit. Anything below it, you paid
            to sell the item.
          </p>
        </div>
        <p>
          That is the whole formula. The only awkward part is that the fees
          are usually a percentage of the price itself, so you cannot just
          add them on top the way you would add postage. This is why the{" "}
          <Link href="/fee-calculator/ebay">calculators on this site</Link>{" "}
          have a target-price mode: you type in the profit you want, and
          they work backwards to the price you need to charge.
        </p>

        <h2>A small example that goes wrong quietly</h2>
        <p>
          An $8 thrifted tee, listed at $20 on Poshmark. In your head: "I
          make $12." In reality, keeping it simple and assuming you cover a
          $5 label:
        </p>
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
              <td className="r">$20.00</td>
            </tr>
            <tr>
              <td>Poshmark fee: 19.9% of $20</td>
              <td className="r">−$3.98</td>
            </tr>
            <tr>
              <td>Label you pay</td>
              <td className="r">−$5.00</td>
            </tr>
            <tr>
              <td>What the tee cost you</td>
              <td className="r">−$8.00</td>
            </tr>
            <tr>
              <td>
                <strong>Left, before packaging</strong>
              </td>
              <td className="r">
                <strong>$3.02</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          $20 − $3.98 − $5 − $8 = $3.02, and that is before the bag, the
          tape, and the hour you spent steaming and photographing it. On
          many listings the buyer covers shipping, which helps — if the
          buyer pays their full label, or the platform does, you are closer
          to $8. But when you are the one covering postage, a $20 tee bought
          for $8 is a very thin flip on a 19.9% platform. Not a disaster.
          Just not the $12 you pictured in the thrift store.
        </p>

        <h2>The "3x cost" rule of thumb — with a warning</h2>
        <p>
          You will hear resellers say: buy at $X, list at 3× X. Buy a jacket
          for $12, list at $36. There is a reason it survives: on a high-fee
          site like Poshmark, the fee takes about a fifth, shipping takes
          another chunk, and offers knock another 20% off — so 3× is
          roughly where the final numbers still leave a proper profit.
        </p>
        <p>
          But treat it as a buying filter, not a pricing law. On Mercari or
          Vinted, where seller fees are near zero, 2× can be plenty. On a
          fast-selling branded item people queue for, you may undersell
          yourself badly at 3×. And on a slow item nobody wants, no multiple
          fixes the problem. Use 3× to decide what is even worth picking up,
          then price the individual item with the real numbers.
        </p>

        <h2>Offers: recompute before you accept</h2>
        <p>
          A buyer offers 20% less. On Poshmark that turns the $20 tee above
          into a $16 sale: fee $3.18, and $16 − $3.18 − $5 − $8 = $2.82 left
          before packaging. Notice the fee fell too — accepting lower is not
          as bad as it feels, because the platform shares the discount.
        </p>
        <p>
          On eBay the same logic mostly holds for the percentage part, but
          the $0.40 fixed fee and your label stay exactly the same, so cheap
          items lose proportionally more. The habit that saves money is
          simple: never accept on instinct. Type the offer price into the
          calculator, look at the leftover line, then decide. It takes ten
          seconds and it is the difference between haggling and donating.
        </p>

        <div className="callout">
          <p>
            <strong>Try it on your next find:</strong> enter the price, the
            shipping, and what it cost you in the{" "}
            <Link href="/compare-fees">comparison calculator</Link>, or open
            your platform's page —{" "}
            <Link href="/fee-calculator/ebay">eBay</Link>,{" "}
            <Link href="/fee-calculator/poshmark">Poshmark</Link>,{" "}
            <Link href="/fee-calculator/depop">Depop</Link>,{" "}
            <Link href="/fee-calculator/mercari">Mercari</Link> — and use
            target-price mode to work out what you need to charge. Presets
            were last checked 12 Dec 2026.
          </p>
        </div>
      </div>
      <Faq items={faqs} />
      <p className="small muted" style={{ marginTop: "1.5rem" }}>
        Want the platform-by-platform version? See{" "}
        <Link href="/guides/reseller-fees-compared">
          the same $40 jeans on six marketplaces
        </Link>{" "}
        and <Link href="/guides/ebay-fees">eBay fees with an actual example</Link>.
      </p>
    </div>
  );
}
