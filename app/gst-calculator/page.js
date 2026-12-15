import { GstCalculator } from "@/components/IndiaCalculators";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "GST calculator — add or remove GST with CGST/SGST split",
  description:
    "Add GST to a price or work out the base price from a GST-inclusive amount, with CGST, SGST and IGST split shown for invoices. Free GST calculator for Indian rates.",
};

const faqs = [
  {
    q: "What is the difference between CGST/SGST and IGST?",
    a: "When the seller and buyer are in the same state, GST is split into CGST (to the centre) and SGST (to that state) — half the rate each. When they are in different states, it is charged as a single IGST at the same total rate. The total tax is the same either way; the split is about which government receives it, and it matters on invoices.",
  },
  {
    q: "Why do GST rates differ by product?",
    a: "Because rates are set by product category, not by what you charge. In India most goods and services fall under slabs like 0%, 5%, 12%, 18% or 28%, and the same item can be reclassified over time. This calculator lets you use any rate — pick the slab that actually applies to your product instead of trusting a default.",
  },
  {
    q: "How do I remove GST from an inclusive price?",
    a: "Divide the inclusive amount by one plus the rate — for 18%, divide by 1.18. The result is the base price before tax, and the difference is the tax included. The calculator does this for you rather than applying the percentage to the full amount, which would overstate the tax.",
  },
];

export default function GstCalculatorPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="GST calculator"
        description="Add GST to an amount or extract the base price from a GST-inclusive amount, with CGST, SGST and IGST split for invoices."
        url="https://flipcalc-chi.vercel.app/gst-calculator"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="GST calculator"
        lede="Add GST to a base price, or work backwards from a GST-inclusive amount. You also get the CGST/SGST or IGST split for your invoice, in rupees."
      />

      <GstCalculator />

      <div className="prose">
        <h2>Getting the split right</h2>
        <p>
          For most invoices within India the total tax is only half the job —
          the split between Centre and state is what your buyer&apos;s accounts
          team will check. Same-state sale: CGST plus SGST, half the rate
          each. Inter-state sale: IGST at the full rate. This calculator shows
          the split so you can copy it straight onto the invoice.
        </p>
        <p>
          Rates differ by product and change from time to time, so use the
          rate that applies to what you actually sell. And if you are filing
          returns rather than just pricing, double-check with your CA — this
          is arithmetic, not tax advice.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
