import Link from "next/link";
import ToolHeader from "@/components/ToolHeader";
import { toolGroups } from "@/lib/tools";

export const metadata = {
  title: "All tools",
  description:
    "Every FlipCalc tool in one place: marketplace fee and profit calculators for resellers, EMI, SIP, GST and percentage calculators, plus Discord, YouTube, image and JSON tools. Free, no sign-up.",
};

export default function ToolsPage() {
  return (
    <div className="wrap">
      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="All tools"
        lede="Everything on FlipCalc, grouped by what it is for. Each one is free, needs no account, and runs entirely in your browser."
      />

      {toolGroups.map((group) => (
        <section key={group.id} aria-labelledby={`tools-${group.id}`}>
          <h2 id={`tools-${group.id}`}>{group.title}</h2>
          <p className="muted">{group.blurb}</p>
          <div className="index-list">
            {group.tools.map((tool, i) => (
              <Link key={tool.href} href={tool.href} className="index-row">
                <span className="no num">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="tt">{tool.title}</span>
                  {tool.tag ? <span className="chip">{tool.tag}</span> : null}
                  {" — "}
                  <span className="td">{tool.desc}</span>
                </span>
                <span className="go" aria-hidden="true">Open →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <p className="muted small">
        Looking for a fee calculator for a specific marketplace? The{" "}
        <Link href="/fee-calculator/ebay">eBay calculator</Link> is the most
        used one, and <Link href="/compare-fees">compare fees</Link> runs the
        same item across all of them at once.
      </p>
    </div>
  );
}
