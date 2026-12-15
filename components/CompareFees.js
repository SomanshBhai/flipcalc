"use client";

import { useMemo, useState } from "react";
import { marketplaces } from "@/lib/marketplaces";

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

export default function CompareFees() {
  const [price, setPrice] = useState("40");
  const [shipCharged, setShipCharged] = useState("5");
  const [shipCost, setShipCost] = useState("5.50");
  const [itemCost, setItemCost] = useState("12");
  const [otherCost, setOtherCost] = useState("1");

  const rows = useMemo(() => {
    const p = parse(price);
    const shipIn = parse(shipCharged);
    const shipOut = parse(shipCost);
    const cost = parse(itemCost);
    const other = parse(otherCost);
    const shippingAndCosts = shipOut + cost + other;
    const gross = p + shipIn;

    const computed = marketplaces.map((m) => {
      const feeBaseAmount = m.tieredPoshmark
        ? p
        : m.feeBase && m.feeBase.includes("+ shipping")
          ? p + shipIn
          : p;

      let marketplaceFee;
      if (m.tieredPoshmark) {
        marketplaceFee = p < 15 && p > 0 ? 2.95 : p * ((m.feePercent || 0) / 100);
      } else {
        marketplaceFee = feeBaseAmount * ((m.feePercent || 0) / 100) + (m.feeFixed || 0);
      }

      const paymentFee = p * ((m.paymentPercent || 0) / 100) + (m.paymentFixed || 0);
      const listingFee = m.listingFixed || 0;
      const totalFees = marketplaceFee + paymentFee + listingFee;
      const profit = gross - totalFees - shippingAndCosts;
      const margin = gross > 0 ? (profit / gross) * 100 : 0;

      return {
        marketplace: m,
        fees: totalFees,
        shippingAndCosts,
        profit,
        margin,
      };
    });

    let best = null;
    for (const row of computed) {
      if (!best || row.profit > best.profit) best = row;
    }

    return { rows: computed, best, shippingAndCosts };
  }, [price, shipCharged, shipCost, itemCost, otherCost]);

  const best = rows.best;

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid3">
          <div className="field">
            <label htmlFor="compare-sale-price">Sale price ($)</label>
            <input
              id="compare-sale-price"
              name="salePrice"
              className="input num"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="40.00…"
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor="compare-ship-charged">Shipping buyer pays ($)</label>
            <input
              id="compare-ship-charged"
              name="shipCharged"
              className="input num"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={shipCharged}
              onChange={(e) => setShipCharged(e.target.value)}
              placeholder="5.00…"
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor="compare-ship-cost">Shipping you pay ($)</label>
            <input
              id="compare-ship-cost"
              name="shipCost"
              className="input num"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={shipCost}
              onChange={(e) => setShipCost(e.target.value)}
              placeholder="5.50…"
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor="compare-item-cost">Item cost ($)</label>
            <input
              id="compare-item-cost"
              name="itemCost"
              className="input num"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={itemCost}
              onChange={(e) => setItemCost(e.target.value)}
              placeholder="12.00…"
              autoComplete="off"
            />
          </div>
          <div className="field">
            <label htmlFor="compare-other-cost">Other costs ($)</label>
            <input
              id="compare-other-cost"
              name="otherCost"
              className="input num"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={otherCost}
              onChange={(e) => setOtherCost(e.target.value)}
              placeholder="1.00…"
              autoComplete="off"
            />
            <p className="hint">Packaging, tolls, tape — anything else it costs you to sell it.</p>
          </div>
        </div>
      </div>

      <div className="callout" aria-live="polite">
        <p style={{ margin: 0 }} className="num">
          {best
            ? `Best for this item: ${best.marketplace.shortName || best.marketplace.name} — you keep ${fmt(best.profit)}`
            : "Best for this item: —"}
        </p>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="data">
          <thead>
            <tr>
              <th scope="col">Marketplace</th>
              <th scope="col" className="r">Fees</th>
              <th scope="col" className="r">You pay for shipping + costs</th>
              <th scope="col" className="r">Profit</th>
              <th scope="col" className="r">Margin</th>
            </tr>
          </thead>
          <tbody>
            {rows.rows.map((row) => {
              const isBest = best && row.marketplace.slug === best.marketplace.slug && row.profit === best.profit;
              return (
                <tr
                  key={row.marketplace.slug}
                  style={isBest ? { backgroundColor: "var(--mustard-soft)" } : undefined}
                >
                  <td>
                    {row.marketplace.url ? (
                      <a href={row.marketplace.url}>{row.marketplace.name}</a>
                    ) : (
                      row.marketplace.name
                    )}
                    {isBest ? <span className="chip">best</span> : null}
                  </td>
                  <td className="r num">{fmt(row.fees)}</td>
                  <td className="r num">{fmt(row.shippingAndCosts)}</td>
                  <td className="r num" style={{ fontWeight: isBest ? 700 : undefined }}>
                    {fmt(row.profit)}
                  </td>
                  <td className="r num">{Number.isFinite(row.margin) ? `${row.margin.toFixed(1)}%` : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="small muted">
        These are preset fees only, so you can compare marketplaces side by side. Poshmark uses its
        flat $2.95 fee on sales under $15. To change a fee, select a marketplace name above to open
        its individual calculator, where the percentages and fixed fees are editable.
      </p>
    </div>
  );
}
