import { SipCalculator } from "@/components/IndiaCalculators";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "SIP calculator — what a monthly investment could grow to",
  description:
    "Estimate what a monthly SIP could grow to at an assumed return, with invested amount and estimated gains shown separately. Free SIP calculator in rupees. Not financial advice.",
};

const faqs = [
  {
    q: "Is the return shown here guaranteed?",
    a: "No. This calculator assumes a steady return every month so you can see the shape of compounding. Real funds go up and down, sometimes a lot, and past performance does not predict future returns. Treat the result as an illustration, not a promise — certainly not one from me.",
  },
  {
    q: "What return should I assume?",
    a: "Keep it modest and honest. Long-term equity funds in India have often returned roughly 10–12% a year over long periods, but that is history, not a rate anyone owes you. If your plan only works at an optimistic return, the plan is the problem, not the calculator. Try a lower number and see if the goal still works.",
  },
  {
    q: "Does inflation affect a SIP?",
    a: "Yes. Money ten years from now buys less than money today, so a projected corpus looks bigger than it feels. A rough check: at 6% inflation, prices roughly double every 12 years. Looking at the invested amount and the gains separately helps — the gains are what need to outrun inflation, not just grow.",
  },
];

export default function SipCalculatorPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="SIP calculator"
        description="Estimate the future value of a monthly SIP at an assumed return, showing invested amount and estimated gains separately."
        url="https://flipcalc-chi.vercel.app/sip-calculator"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="SIP calculator"
        lede="Enter your monthly SIP, the expected return and the duration to see how much you would invest in total, what it could grow to, and how much of that is estimated gains. Amounts are in rupees."
      />

      <SipCalculator />

      <div className="prose">
        <h2>How to use this honestly</h2>
        <p>
          The number this gives you is only as good as the return you type in,
          and returns are not steady. Markets do not politely add the same
          percentage every month. Use a return you could defend out loud, and
          check the result again with a lower one.
        </p>
        <p>
          This is a maths tool, not financial advice. It does not know your
          goals, your other investments, or whether a SIP suits you at all.
          For anything that actually matters — retirement money, a house
          deposit — talk to a SEBI-registered adviser. I am a coder, not one.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
