"use client";

import { useEffect, useMemo, useState } from "react";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function fmt(n) {
  if (!Number.isFinite(n)) return "—";
  return usd.format(n);
}

function parse(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}

/**
 * One calculator component reused for every marketplace page.
 * config comes from lib/marketplaces.js — fees are editable in the UI
 * so the tool stays useful when a marketplace changes its rates.
 */
export default function FeeCalculator({ config }) {
  const [mode, setMode] = useState("profit"); // profit | target
  const [price, setPrice] = useState("40");
  const [shipCharged, setShipCharged] = useState("5");
  const [shipCost, setShipCost] = useState("5.50");
  const [itemCost, setItemCost] = useState("12");
  const [otherCost, setOtherCost] = useState("1");
  const [targetProfit, setTargetProfit] = useState("10");

  const [feePct, setFeePct] = useState(String(config.feePercent));
  const [feeFixed, setFeeFixed] = useState(String(config.feeFixed));
  const [payPct, setPayPct] = useState(String(config.paymentPercent));
  const [payFixed, setPayFixed] = useState(String(config.paymentFixed));
  const [listFixed, setListFixed] = useState(String(config.listingFixed));

  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`flipcalc-history-${config.slug}`);
      if (raw) setHistory(JSON.parse(raw).slice(0, 5));
    } catch {
      /* private mode etc. — history is optional */
    }
  }, [config.slug]);

  const calc = useMemo(() => {
    const p = parse(price);
    const shipIn = parse(shipCharged);
    const shipOut = parse(shipCost);
    const cost = parse(itemCost);
    const other = parse(otherCost);
    const fPct = parse(feePct) / 100;
    const pPct = parse(payPct) / 100;
    const fFix = parse(feeFixed);
    const pFix = parse(payFixed);
    const lFix = parse(listFixed);

    const base = config.tieredPoshmark ? p : config.feeBase.includes("+ shipping") ? p + shipIn : p;

    let marketplaceFee;
    let poshFlat = false;
    if (config.tieredPoshmark) {
      if (p < 15 && p > 0) {
        marketplaceFee = 2.95;
        poshFlat = true;
      } else {
        marketplaceFee = p * fPct;
      }
    } else {
      marketplaceFee = base * fPct + fFix;
    }

    const paymentFee = p * pPct + pFix;
    const gross = p + shipIn;
    const totalFees = marketplaceFee + paymentFee + lFix;
    const profit = gross - totalFees - shipOut - cost - other;
    const margin = gross > 0 ? (profit / gross) * 100 : 0;

    // Break-even / target-price estimate (linear approximation).
    // profit = (P + S)(1 - f - pp) - fixed - costs  =>  solve for P.
    const combined = config.tieredPoshmark ? fPct : fPct + pPct;
    const fixedTotal = (config.tieredPoshmark ? 0 : fFix + pFix) + lFix;
    const divider = 1 - combined;
    const target = parse(targetProfit);
    let neededPrice = NaN;
    if (divider > 0.05) {
      neededPrice = (target + fixedTotal + shipOut + cost + other) / divider - shipIn;
      if (config.slug === "etsy" || config.slug === "ebay") {
        // eBay/Etsy charge % on price+shipping, so shipping-in is already
        // handled by - shipIn above via the (P+S) term. Keep as is.
      }
      if (neededPrice < 0) neededPrice = 0;
    }

    return {
      price: p,
      shipIn,
      shipOut,
      cost,
      other,
      marketplaceFee,
      paymentFee,
      listFee: lFix,
      totalFees,
      gross,
      profit,
      margin,
      neededPrice,
      poshFlat,
      feeBaseAmount: base,
    };
  }, [price, shipCharged, shipCost, itemCost, otherCost, targetProfit, feePct, feeFixed, payPct, payFixed, listFixed, config]);

  function saveToHistory() {
    const entry = {
      price: calc.price,
      profit: Math.round(calc.profit * 100) / 100,
      when: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    };
    const next = [entry, ...history].slice(0, 5);
    setHistory(next);
    try {
      localStorage.setItem(`flipcalc-history-${config.slug}`, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function clearHistory() {
    setHistory([]);
    try {
      localStorage.removeItem(`flipcalc-history-${config.slug}`);
    } catch {
      /* ignore */
    }
  }

  const loss = calc.profit < 0;
  const target = parse(targetProfit);

  return (
    <div>
      <div className="segments" role="group" aria-label="Calculator mode">
        <button type="button" aria-pressed={mode === "profit"} onClick={() => setMode("profit")}>
          What do I keep?
        </button>
        <button type="button" aria-pressed={mode === "target"} onClick={() => setMode("target")}>
          What price do I need?
        </button>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <h2 className="serif" style={{ marginTop: 0, fontSize: "1.2rem" }}>The sale</h2>
        <div className="grid3">
          <div className="field">
            <label htmlFor="sale-price">Sale price ($)</label>
            <input id="sale-price" name="salePrice" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
              value={price} onChange={(e) => setPrice(e.target.value)} placeholder="40.00…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="ship-charged">Buyer pays for shipping ($)</label>
            <input id="ship-charged" name="shipCharged" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
              value={shipCharged} onChange={(e) => setShipCharged(e.target.value)} placeholder="5.00…" autoComplete="off" />
            <p className="hint">0 if shipping is “free” (you bake it into the price)</p>
          </div>
          <div className="field">
            <label htmlFor="ship-cost">You pay for the label ($)</label>
            <input id="ship-cost" name="shipCost" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
              value={shipCost} onChange={(e) => setShipCost(e.target.value)} placeholder="5.50…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="item-cost">What the item cost you ($)</label>
            <input id="item-cost" name="itemCost" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
              value={itemCost} onChange={(e) => setItemCost(e.target.value)} placeholder="12.00…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="other-cost">Other costs ($)</label>
            <input id="other-cost" name="otherCost" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
              value={otherCost} onChange={(e) => setOtherCost(e.target.value)} placeholder="1.00…" autoComplete="off" />
            <p className="hint">Packaging, FBA fee, toll to the post office — whatever.</p>
          </div>
          {mode === "target" ? (
            <div className="field">
              <label htmlFor="target-profit">Profit you want to make ($)</label>
              <input id="target-profit" name="targetProfit" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={targetProfit} onChange={(e) => setTargetProfit(e.target.value)} placeholder="10.00…" autoComplete="off" />
            </div>
          ) : null}
        </div>

        <details style={{ marginTop: "0.4rem" }}>
          <summary style={{ fontWeight: 700, cursor: "pointer" }}>
            Fee settings — preset for {config.shortName} (tap to change)
          </summary>
          <p className="small muted" style={{ marginTop: "0.5rem" }}>
            {config.note}
          </p>
          <div className="grid3" style={{ marginTop: "0.6rem" }}>
            <div className="field">
              <label htmlFor="fee-pct">{config.tieredPoshmark ? "Fee over $15 (%)" : "Marketplace fee (%)"}</label>
              <input id="fee-pct" name="feePercent" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={feePct} onChange={(e) => setFeePct(e.target.value)} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor="fee-fixed">Marketplace fixed fee ($)</label>
              <input id="fee-fixed" name="feeFixed" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={feeFixed} onChange={(e) => setFeeFixed(e.target.value)} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor="pay-pct">Payment fee (%)</label>
              <input id="pay-pct" name="payPercent" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={payPct} onChange={(e) => setPayPct(e.target.value)} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor="pay-fixed">Payment fixed fee ($)</label>
              <input id="pay-fixed" name="payFixed" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={payFixed} onChange={(e) => setPayFixed(e.target.value)} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor="list-fixed">Listing / per-item fee ($)</label>
              <input id="list-fixed" name="listFixed" className="input num" type="number" inputMode="decimal" min="0" step="0.01"
                value={listFixed} onChange={(e) => setListFixed(e.target.value)} autoComplete="off" />
            </div>
          </div>
        </details>
      </div>

      <div className="receipt" aria-live="polite">
        <div className="receipt-head">
          <span className="rtitle">{config.shortName} — your money, line by line</span>
          <span className="note-hand">fees change. check before listing!</span>
        </div>
        <div className="receipt-rows">
          <div className="rrow"><span>Sale price</span><span className="rv">{fmt(calc.price)}</span></div>
          <div className="rrow"><span>Shipping buyer pays you</span><span className="rv">+ {fmt(calc.shipIn)}</span></div>
          <div className="rrow"><span>{config.shortName} fee{calc.poshFlat ? " (flat, under $15)" : ""}</span><span className="rv">− {fmt(calc.marketplaceFee)}</span></div>
          {(parse(payPct) > 0 || parse(payFixed) > 0) ? (
            <div className="rrow"><span>Payment processing</span><span className="rv">− {fmt(calc.paymentFee)}</span></div>
          ) : null}
          {calc.listFee > 0 ? (
            <div className="rrow"><span>Listing / per-item fee</span><span className="rv">− {fmt(calc.listFee)}</span></div>
          ) : null}
          <div className="rrow"><span>Shipping label (your cost)</span><span className="rv">− {fmt(calc.shipOut)}</span></div>
          <div className="rrow"><span>What the item cost you</span><span className="rv">− {fmt(calc.cost)}</span></div>
          {calc.other > 0 ? <div className="rrow"><span>Other costs</span><span className="rv">− {fmt(calc.other)}</span></div> : null}
          <div className="rrow total"><span>All fees</span><span className="rv">− {fmt(calc.totalFees)}</span></div>
          <div className={`rrow total ${loss ? "loss" : ""}`}>
            <span>{loss ? "You would lose" : "Your profit"}</span>
            <span className="rv">{fmt(calc.profit)}</span>
          </div>
          <div className="rrow"><span>Profit margin on what buyer pays</span><span className="rv">{Number.isFinite(calc.margin) ? `${calc.margin.toFixed(1)}%` : "—"}</span></div>
          <div className="rrow"><span>Break-even listing price</span><span className="rv">{Number.isFinite(calc.neededPrice) ? fmt(Math.max(0, (parse(itemCost) + parse(shipCost) + parse(otherCost) + parse(feeFixed) + parse(payFixed) + parse(listFixed)) / Math.max(0.05, 1 - parse(feePct) / 100 - parse(payPct) / 100) - parse(shipCharged))) : "—"}</span></div>
          {mode === "target" ? (
            <div className="rrow total"><span>Price needed for {fmt(target)} profit</span><span className="rv">{Number.isFinite(calc.neededPrice) ? fmt(calc.neededPrice) : "—"}</span></div>
          ) : null}
        </div>
        <div className="receipt-foot">
          {loss ? (
            <>That price loses money once fees and shipping are counted. Raise the price (or the shipping you charge), or pass on the item.</>
          ) : (
            <>Fee base here: {config.feeBase}. Sales tax, if your marketplace collects it, is not your money either way — it is not counted as profit above.</>
          )}{" "}
          <span className="note-hand" style={{ fontSize: "0.85rem" }}>saved only on this device</span>
        </div>
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
        <button type="button" className="btn secondary" onClick={saveToHistory}>
          Save this check on this device
        </button>
      </div>

      {history.length > 0 ? (
        <div className="card" style={{ marginTop: "1rem" }}>
          <h3 style={{ marginTop: 0 }}>Your last checks ({config.shortName})</h3>
          {history.map((h, i) => (
            <div className="history-item" key={`${h.when}-${h.price}-${i}`}>
              <span>{h.when} · listed at {fmt(h.price)}</span>
              <span style={{ color: h.profit < 0 ? "var(--rust)" : "var(--olive)", fontWeight: 700 }}>
                {h.profit < 0 ? "−" : "+"}{fmt(Math.abs(h.profit)).replace("$", "$")}
              </span>
            </div>
          ))}
          <button type="button" className="btn small secondary" onClick={clearHistory} style={{ marginTop: "0.7rem" }}>
            Clear history
          </button>
        </div>
      ) : null}
    </div>
  );
}
