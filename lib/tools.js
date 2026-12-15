export const toolGroups = [
  {
    id: "reselling",
    title: "Reselling & making money",
    blurb: "For people who buy things cheap and sell them on. Most-used section of the site.",
    tools: [
      {
        href: "/fee-calculator/ebay",
        title: "eBay fee & profit calculator",
        desc: "13.25% preset, $0.40 fixed, shipping included in the fee base.",
        tag: "Most used",
      },
      {
        href: "/fee-calculator/depop",
        title: "Depop fee calculator",
        desc: "Selling fee + payment processing, editable for your country.",
        tag: "",
      },
      {
        href: "/fee-calculator/mercari",
        title: "Mercari fee calculator",
        desc: "US preset with no seller selling fee, just payment processing.",
        tag: "",
      },
      {
        href: "/fee-calculator/poshmark",
        title: "Poshmark fee calculator",
        desc: "19.9% over $15, flat $2.95 under $15 — handled automatically.",
        tag: "",
      },
      {
        href: "/fee-calculator/etsy",
        title: "Etsy fee calculator",
        desc: "Transaction, payment and listing fees added up honestly.",
        tag: "",
      },
      {
        href: "/fee-calculator/vinted",
        title: "Vinted profit calculator",
        desc: "Zero seller commission preset. Shipping is where the money goes.",
        tag: "",
      },
      {
        href: "/fee-calculator/amazon",
        title: "Amazon referral fee calculator",
        desc: "15% preset plus closing/FBA costs you add yourself.",
        tag: "",
      },
      {
        href: "/fee-calculator/shopify",
        title: "Shopify fee calculator",
        desc: "Card processing only, with plan cost you can spread per order.",
        tag: "",
      },
      {
        href: "/compare-fees",
        title: "Compare the same item everywhere",
        desc: "One price, every marketplace side by side. Where does it sell best?",
        tag: "New",
      },
    ],
  },
  {
    id: "india",
    title: "Money calculators (India)",
    blurb: "Plain calculators, no sign-up walls. Amounts in ₹.",
    tools: [
      {
        href: "/emi-calculator",
        title: "EMI calculator",
        desc: "Loan EMI with total interest and a year-by-year breakup.",
        tag: "Most used",
      },
      {
        href: "/sip-calculator",
        title: "SIP calculator",
        desc: "What a monthly SIP could grow to. Assumes a steady return.",
        tag: "",
      },
      {
        href: "/gst-calculator",
        title: "GST calculator",
        desc: "Add or remove GST, with CGST/SGST split for invoices.",
        tag: "",
      },
      {
        href: "/percentage-calculator",
        title: "Percentage calculator",
        desc: "Percent of, percent increase, discount — the boring useful one.",
        tag: "",
      },
    ],
  },
  {
    id: "creators",
    title: "For creators & Discord",
    blurb: "Small things I kept needing myself.",
    tools: [
      {
        href: "/youtube-title-checker",
        title: "YouTube title checker",
        desc: "Length, caps, clutter. Checks your title before you upload.",
        tag: "",
      },
      {
        href: "/discord-timestamp-generator",
        title: "Discord timestamp generator",
        desc: "Pick a date, copy the code, it shows the right time in every timezone.",
        tag: "Most used",
      },
    ],
  },
  {
    id: "files",
    title: "Files & everyday stuff",
    blurb: "Everything runs in your browser. Files are never uploaded anywhere.",
    tools: [
      {
        href: "/image-compressor",
        title: "Image compressor",
        desc: "Shrink a photo for listings, thumbnails or forms. Stays on your device.",
        tag: "",
      },
      {
        href: "/json-formatter",
        title: "JSON formatter",
        desc: "Format, validate and minify JSON. Error message when it is broken.",
        tag: "",
      },
    ],
  },
];

export const allTools = toolGroups.flatMap((g) => g.tools);
