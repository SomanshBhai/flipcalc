import CompareFees from "@/components/CompareFees";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";
import { LAST_CHECKED } from "@/lib/marketplaces";

export const metadata = {
  title: "Compare fees: same item, every marketplace",
  description:
    "Put one sale price into eBay, Depop, Mercari, Poshmark, Etsy, Vinted, Amazon and Shopify at once and see what you would keep on each. Editable fees, last checked 12 Dec 2026.",
};

const faqs = [
  {
    q: "Do these fee rates stay the same?",
    a: "No. Marketplaces change fees, and rates differ by category, country and seller plan, so treat every preset as a starting point. The fee numbers in the comparison are editable — change them to match your own seller account and the comparison updates. Presets here were last checked on 12 Dec 2026.",
  },
  {
    q: "Why does shipping change the answer so much?",
    a: "Two reasons. Some marketplaces charge their percentage on shipping the buyer pays as well as the item price, so charging for shipping does not make it free. And shipping you pay for yourself comes straight out of your profit either way. Put your real shipping charge and your real shipping cost in — the comparison is only useful with honest numbers.",
  },
  {
    q: "Should I always list where the profit is highest?",
    a: "Not necessarily. The marketplace that keeps the least may also be where your item sells slowest, or where buyers pay less for it. Highest profit on paper is worth little if the item sits for three months. Use this to price and to decide, then weigh it against how fast each platform actually moves your stock.",
  },
];

export default function CompareFeesPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="Compare marketplace fees"
        description="Compare what the same item would keep after fees on eBay, Depop, Mercari, Poshmark, Etsy, Vinted, Amazon and Shopify."
        url="https://flipcalc-chi.vercel.app/compare-fees"
      />

      <ToolHeader
        crumbs={[
          { href: "/tools", label: "Tools" },
          { href: "/fee-calculator/ebay", label: "Fee calculators" },
        ]}
        title="Compare fees: same item, every marketplace"
        lede="Enter one price, one item cost and your shipping numbers, and see what you would keep on each marketplace. It is the fastest way to spot that a “cheaper” platform is not always the one that pays you more."
        updated={LAST_CHECKED}
      />

      <CompareFees />

      <Faq items={faqs} />
    </div>
  );
}
