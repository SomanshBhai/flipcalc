import Link from "next/link";

export default function ToolHeader({ crumbs = [], title, lede, updated }) {
  return (
    <div>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {crumbs.map((c) => (
          <span key={c.href}>
            <span className="sep" aria-hidden="true">›</span>
            <Link href={c.href}>{c.label}</Link>
          </span>
        ))}
      </nav>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      {updated ? (
        <p className="small muted">Last checked {updated}. The numbers are editable — if a marketplace changed its fees, just change them here.</p>
      ) : null}
    </div>
  );
}

export function WebAppSchema({ name, description, url }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}
