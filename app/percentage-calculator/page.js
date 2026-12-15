import { PercentageCalculator } from "@/components/IndiaCalculators";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "Percentage calculator — percent of, increase and discount",
  description:
    "Percent of a number, percentage increase or decrease, and discount calculations in one place. The boring percentage calculator, without the ads around it. Free, no sign-up.",
};

const faqs = [
  {
    q: "What is the quick way to work out a discount?",
    a: "Find the discount amount first (price × percent ÷ 100), then subtract it from the price. So 20% off ₹999 is ₹199.80 off, giving ₹799.20. The calculator does both steps — or do it in one line: price × (1 − percent ÷ 100).",
  },
  {
    q: "Percentage points vs percent — what is the difference?",
    a: "Percentage points are the plain difference between two percentages. If a fee goes from 10% to 12%, that is a rise of 2 percentage points — but a 20% increase in the fee itself, because 2 is 20% of 10. Confusing the two makes changes sound smaller or bigger than they are.",
  },
  {
    q: "Why does a 50% drop and a 50% rise not cancel out?",
    a: "Because percentages work on different bases. Halve ₹100 and you get ₹50; raise ₹50 by 50% and you get ₹75. The fall used the bigger number, the rise used the smaller one. This trips people up with prices and fees constantly, which is why working it out explicitly helps.",
  },
];

export default function PercentageCalculatorPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="Percentage calculator"
        description="Calculate a percentage of a number, percentage increase or decrease, and discounts."
        url="https://flipcalc-chi.vercel.app/percentage-calculator"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="Percentage calculator"
        lede="Percent of a number, percentage increase or decrease, and price after a discount — the three percentage sums people actually look up, on one page."
      />

      <PercentageCalculator />

      <div className="prose">
        <h2>The one formula behind all of it</h2>
        <p>
          Almost every percentage question is the same sum in a different
          outfit: part = whole × percent ÷ 100. &quot;What is 15% of
          ₹2,400?&quot; is 15 × 2,400 ÷ 100. A discount is that amount
          subtracted. An increase is the new value minus the old value, then
          divided by the old value — the base matters, which is why the order
          of the two numbers changes the answer.
        </p>
        <p>
          If you are checking a price rise, a fee change or a &quot;flat
          40% off&quot; tag, run it here before you trust the round number
          someone quoted you.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
