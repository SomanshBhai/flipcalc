import "./globals.css";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL("https://flipcalc-chi.vercel.app"),
  title: {
    default: "FlipCalc — small calculators for people who sell things online",
    template: "%s | FlipCalc",
  },
  description:
    "Free fee and profit calculators for eBay, Depop, Mercari, Poshmark, Etsy and Vinted sellers. Plus EMI, GST, SIP, YouTube title and Discord tools. No sign-up, no database — everything runs in your browser.",
  keywords: [
    "ebay fee calculator",
    "depop fee calculator",
    "mercari fee calculator",
    "poshmark fee calculator",
    "etsy fee calculator",
    "reseller profit calculator",
    "emi calculator",
    "gst calculator",
    "sip calculator",
    "discord timestamp generator",
  ],
  authors: [{ name: "Somansh" }],
  creator: "Somansh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://flipcalc-chi.vercel.app",
    siteName: "FlipCalc",
    title: "FlipCalc — small calculators for people who sell things online",
    description:
      "Free fee & profit calculators for resellers, plus EMI, GST, SIP, YouTube and Discord tools. No sign-up. Nothing leaves your browser.",
  },
  robots: { index: true, follow: true },
  // Google Search Console ownership verification (URL-prefix property).
  // Do not remove — Search Console checks this tag to stay verified.
  verification: {
    google: "kt_xhWiC5SpI9CLwtwb27mM5w1JYy3XYb5MxQRT-Xuk",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f3ec",
};

const feeLinks = [
  ["eBay", "/fee-calculator/ebay"],
  ["Depop", "/fee-calculator/depop"],
  ["Mercari", "/fee-calculator/mercari"],
  ["Poshmark", "/fee-calculator/poshmark"],
  ["Etsy", "/fee-calculator/etsy"],
  ["Vinted", "/fee-calculator/vinted"],
  ["Compare all fees", "/compare-fees"],
];

const otherLinks = [
  ["EMI calculator", "/emi-calculator"],
  ["GST calculator", "/gst-calculator"],
  ["SIP calculator", "/sip-calculator"],
  ["YouTube title checker", "/youtube-title-checker"],
  ["Discord timestamps", "/discord-timestamp-generator"],
  ["Image compressor", "/image-compressor"],
  ["About FlipCalc", "/about"],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-in">
            <Link href="/" className="logo" aria-label="FlipCalc home">
              FlipCalc
              <span className="tag">free tools</span>
            </Link>
            <nav className="main-nav" aria-label="Main">
              <Link href="/tools">All tools</Link>
              <Link href="/fee-calculator/ebay">Fee calculators</Link>
              <Link href="/compare-fees">Compare fees</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>

        <main id="main">{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-in">
            <div className="footer-grid">
              <div>
                <h3>FlipCalc</h3>
                <p className="small muted" style={{ maxWidth: "38ch" }}>
                  A small site with calculators I kept needing myself — mostly for
                  reselling, partly for everyday money maths. No accounts, no
                  newsletters, nothing you type here is sent to a server.
                </p>
                <p className="small muted">
                  Made by Somansh, in India. Usually at night, between Discord bots.
                </p>
              </div>
              <nav aria-label="Fee calculators">
                <h3>Fee calculators</h3>
                <ul>
                  {feeLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Other tools">
                <h3>Other calculators</h3>
                <ul>
                  {otherLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="footer-bottom">
              <span>© 2026 FlipCalc. Fee presets last checked 12 Dec 2026 — marketplaces change them, so double-check yours.</span>
              <span>Not affiliated with eBay, Depop, Etsy or any marketplace.</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
