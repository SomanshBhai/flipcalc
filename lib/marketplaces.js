// Fee presets change often. These are editable in the calculator itself,
// so a seller can fix them the day a marketplace changes its pricing.
// Last checked: 12 Dec 2026. Keep this date updated when you edit presets.

export const LAST_CHECKED = "12 Dec 2026";

export const marketplaces = [
  {
    slug: "ebay",
    name: "eBay",
    shortName: "eBay",
    url: "/fee-calculator/ebay",
    tagline: "Final value fee on the total amount the buyer pays",
    feePercent: 13.25, // most categories, US
    feeFixed: 0.4,
    paymentPercent: 0,
    paymentFixed: 0,
    listingFixed: 0,
    feeBase: "price + shipping buyer pays",
    note: "Most categories are 13.25% + $0.40 per order. Some categories (books, music, trading cards, sneakers over $150) are lower — change the % above if yours is.",
    faqs: [
      {
        q: "Does eBay charge fees on shipping too?",
        a: "Yes, on the total amount the buyer pays — sale price plus shipping and sales tax in most cases. That is why the calculator uses price + shipping as the fee base.",
      },
      {
        q: "Why is my eBay fee sometimes less than 13.25%?",
        a: "Certain categories have lower final value fees, especially high-value items. The preset here is the common rate for most categories. You can overwrite it in the calculator.",
      },
    ],
  },
  {
    slug: "depop",
    name: "Depop",
    shortName: "Depop",
    url: "/fee-calculator/depop",
    tagline: "Selling fee plus payment processing (UK/EU style preset)",
    feePercent: 10,
    feeFixed: 0,
    paymentPercent: 3.3,
    paymentFixed: 0.45,
    listingFixed: 0,
    feeBase: "sale price",
    note: "Depop US changed who pays payment processing in 2024, so check your seller page. This preset uses 10% selling fee + a typical card fee. Edit the numbers to match your country.",
    faqs: [
      {
        q: "What does Depop actually charge sellers in 2026?",
        a: "Depop takes a selling fee on the item price, and payment processing is handled differently by country. Because it varies, this calculator lets you change both percentages instead of locking you into one country's rules.",
      },
      {
        q: "Is Depop cheaper than Poshmark?",
        a: "Usually yes on fees alone — about 10% selling fee versus Poshmark's 19.9%. But shipping fees and what buyers will pay matter more than the fee rate in most flips.",
      },
    ],
  },
  {
    slug: "mercari",
    name: "Mercari",
    shortName: "Mercari",
    url: "/fee-calculator/mercari",
    tagline: "No seller selling fee in the US — sellers pay payment processing",
    feePercent: 0,
    feeFixed: 0,
    paymentPercent: 2.9,
    paymentFixed: 0.5,
    listingFixed: 0,
    feeBase: "sale price",
    note: "Mercari US removed the seller selling fee in 2024 and moved fees to buyers. Sellers still pay payment processing. If you sell outside the US, adjust the percentages.",
    faqs: [
      {
        q: "Does Mercari charge sellers a selling fee?",
        a: "In the US, Mercari removed the seller fee in 2024 and charges buyers a service fee instead. Sellers still pay payment processing on the sale price.",
      },
      {
        q: "Why is my Mercari payout lower than the price?",
        a: "Shipping you pay, payment processing, and any drops in price from offers. This calculator separates each line so you can see where the money went.",
      },
    ],
  },
  {
    slug: "poshmark",
    name: "Poshmark",
    shortName: "Poshmark",
    url: "/fee-calculator/poshmark",
    tagline: "19.9% on sales of $15 or more, flat $2.95 below that",
    feePercent: 19.9,
    feeFixed: 0,
    paymentPercent: 0,
    paymentFixed: 0,
    listingFixed: 0,
    feeBase: "sale price",
    note: "Poshmark charges a flat $2.95 on sales under $15, and 19.9% at $15 and above. The calculator applies that automatically.",
    tieredPoshmark: true,
    faqs: [
      {
        q: "What is Poshmark's fee under $15?",
        a: "A flat $2.95. It sounds steep on a $5 item, which is exactly why cheap listings are hard to profit on unless shipping is covered by the buyer.",
      },
      {
        q: "Is Poshmark worth it at 19.9%?",
        a: "Only if your items sell for more there than elsewhere, or you price shipping into the listing. Run the same item through Depop and Poshmark here and compare the leftover profit, not just the fee.",
      },
    ],
  },
  {
    slug: "etsy",
    name: "Etsy",
    shortName: "Etsy",
    url: "/fee-calculator/etsy",
    tagline: "Transaction fee + payment fee + small listing fees",
    feePercent: 6.5,
    feeFixed: 0,
    paymentPercent: 3,
    paymentFixed: 0.25,
    listingFixed: 0.2,
    feeBase: "sale price + shipping buyer pays",
    note: "6.5% transaction fee on the total (including shipping), plus payment processing (3% + $0.25 in the US; rates differ by country) and $0.20 per listing. Regulatory fees in some countries are extra.",
    faqs: [
      {
        q: "Does Etsy charge on shipping?",
        a: "Yes — the 6.5% transaction fee applies to the item price plus shipping the buyer pays. Free-shipping listings therefore pay transaction fee on the shipping you charged yourself.",
      },
      {
        q: "Why does Etsy feel more expensive than the 6.5% headline?",
        a: "Because the headline is only one of four charges: transaction fee, payment processing, listing fee, and in some countries a regulatory fee. Added together it is usually 9–12%.",
      },
    ],
  },
  {
    slug: "vinted",
    name: "Vinted",
    shortName: "Vinted",
    url: "/fee-calculator/vinted",
    tagline: "No seller commission in the US (buyers pay protection fees)",
    feePercent: 0,
    feeFixed: 0,
    paymentPercent: 0,
    paymentFixed: 0,
    listingFixed: 0,
    feeBase: "sale price",
    note: "Vinted US charges sellers no commission — buyers pay a buyer protection fee. Some European markets charge sellers for optional services. If yours does, type the % in the calculator.",
    faqs: [
      {
        q: "Is selling really free on Vinted?",
        a: "In the US there is no seller commission and no listing fee. You still pay for shipping labels if you offer free shipping, and packaging or postage drop-off costs come out of your profit.",
      },
      {
        q: "Then why do sellers still lose money on Vinted?",
        a: "Usually shipping and the price buyers expect. A $20 item with $5 shipping you cover is a $15 sale before cost of the item. The calculator shows that clearly.",
      },
    ],
  },
  {
    slug: "amazon",
    name: "Amazon (Seller)",
    shortName: "Amazon",
    url: "/fee-calculator/amazon",
    tagline: "Referral fee preset — FBA fees depend on size and weight",
    feePercent: 15,
    feeFixed: 0.99,
    paymentPercent: 0,
    paymentFixed: 0,
    listingFixed: 0,
    feeBase: "sale price (total selling price)",
    note: "Most categories pay a 15% referral fee. The $0.99 is a typical closing fee for media-type items; many categories have none. FBA fulfilment fees vary a lot by size — put your FBA fee in 'other costs'.",
    faqs: [
      {
        q: "What is Amazon's referral fee?",
        a: "It depends on category — 15% covers many common ones, electronics and clothing differ. Amazon also charges per-item closing and fulfilment (FBA) fees on top.",
      },
      {
        q: "Should I include FBA fees here?",
        a: "Yes, put the exact FBA fee Amazon quotes for your item size in 'other costs'. On small light items the FBA fee can be larger than the referral fee.",
      },
    ],
  },
  {
    slug: "shopify",
    name: "Shopify",
    shortName: "Shopify",
    url: "/fee-calculator/shopify",
    tagline: "No platform transaction fee with Shopify Payments — card fee only",
    feePercent: 0,
    feeFixed: 0,
    paymentPercent: 2.9,
    paymentFixed: 0.3,
    listingFixed: 0,
    feeBase: "sale price",
    note: "With Shopify Payments there is no extra Shopify transaction fee, just the card processing fee (2.9% + $0.30 is a common US rate). Your monthly plan cost is separate — add it in 'other costs' if you want it per-order.",
    faqs: [
      {
        q: "Does Shopify charge a transaction fee?",
        a: "Not if you use Shopify Payments. If you use a third-party gateway, Shopify typically adds its own transaction percentage on top of your gateway's fees.",
      },
      {
        q: "Is Shopify cheaper than a marketplace?",
        a: "Per order, usually yes. But you bring your own traffic, so ads and your monthly plan have to be counted too — add a per-order share of those in 'other costs'.",
      },
    ],
  },
];

export function getMarketplace(slug) {
  return marketplaces.find((m) => m.slug === slug);
}
