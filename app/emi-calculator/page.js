import { EmiCalculator } from "@/components/IndiaCalculators";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "EMI calculator — monthly payment & total interest",
  description:
    "Work out your loan EMI, total interest and total payable in rupees, with a year-by-year balance breakup. Free EMI calculator for home, car and personal loans. No sign-up.",
};

const faqs = [
  {
    q: "How is EMI calculated on a reducing balance?",
    a: "Each month the bank charges interest on what is still outstanding, not on the original loan. Your EMI stays the same, but the split changes over time: early payments are mostly interest, later payments are mostly principal. That is why the balance falls slowly at first and faster near the end.",
  },
  {
    q: "Does prepaying actually reduce the total interest?",
    a: "Yes, if you prepay principal early — you owe interest on a smaller balance for the rest of the loan. Banks differ on prepayment charges, especially on floating-rate loans, so check your loan terms first. Prepaying in the first year saves far more interest than prepaying in the last year.",
  },
  {
    q: "Is a longer tenure always worse because the EMI is lower?",
    a: "A longer tenure lowers the monthly EMI but raises the total interest, sometimes a lot. A shorter tenure costs more per month and less overall. Try both here and look at the total interest line, not just the EMI — the cheaper monthly payment is usually the more expensive loan.",
  },
];

export default function EmiCalculatorPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="EMI calculator"
        description="Calculate monthly EMI, total interest and total payable for a loan, with a year-by-year breakup."
        url="https://flipcalc-chi.vercel.app/emi-calculator"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="EMI calculator"
        lede="Enter the loan amount, interest rate and tenure to see your monthly EMI, the total interest you will pay, and how the outstanding balance falls year by year. Amounts are in rupees."
      />

      <EmiCalculator />

      <div className="prose">
        <h2>Reading the result</h2>
        <p>
          The EMI is the fixed monthly payment. What matters just as much is
          the total interest line underneath it — two loans with the same EMI
          can cost very different amounts over their full tenure.
        </p>
        <p>
          This calculator uses the reducing-balance method most Indian banks
          use, and assumes monthly payments with no fees, prepayments or rate
          changes. Your actual loan may add processing fees, and floating-rate
          EMIs change when the rate changes. Use this to compare offers and
          sanity-check a quote, not as the bank&apos;s final figure.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
