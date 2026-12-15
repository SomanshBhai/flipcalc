"use client";

import { useMemo, useState } from "react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const inr2 = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const fmt0 = (n) => (Number.isFinite(n) ? inr.format(Math.round(n)) : "—");
const parse = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

/* ---------------- EMI ---------------- */
export function EmiCalculator() {
  const [principal, setPrincipal] = useState("500000");
  const [rate, setRate] = useState("9.5");
  const [years, setYears] = useState("5");

  const calc = useMemo(() => {
    const P = parse(principal);
    const r = parse(rate) / 100 / 12;
    const n = Math.round(parse(years) * 12);
    if (P <= 0 || n <= 0) return null;
    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - P;

    // Year-wise breakup
    let bal = P;
    const rows = [];
    let yInterest = 0;
    let yPrincipal = 0;
    for (let m = 1; m <= n; m++) {
      const intPart = bal * r;
      const prinPart = emi - intPart;
      yInterest += intPart;
      yPrincipal += prinPart;
      bal -= prinPart;
      if (m % 12 === 0 || m === n) {
        rows.push({ year: Math.ceil(m / 12), interest: yInterest, principal: yPrincipal, balance: Math.max(0, bal) });
        yInterest = 0;
        yPrincipal = 0;
      }
    }
    return { emi, total, interest, rows };
  }, [principal, rate, years]);

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid3">
          <div className="field">
            <label htmlFor="emi-principal">Loan amount (₹)</label>
            <input id="emi-principal" name="principal" className="input num" type="number" inputMode="decimal" min="0" step="1000"
              value={principal} onChange={(e) => setPrincipal(e.target.value)} placeholder="500000…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="emi-rate">Interest rate (% per year)</label>
            <input id="emi-rate" name="rate" className="input num" type="number" inputMode="decimal" min="0" step="0.1"
              value={rate} onChange={(e) => setRate(e.target.value)} placeholder="9.5…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="emi-years">Tenure (years)</label>
            <input id="emi-years" name="years" className="input num" type="number" inputMode="decimal" min="0" step="0.5"
              value={years} onChange={(e) => setYears(e.target.value)} placeholder="5…" autoComplete="off" />
            <p className="hint">Half-years work too, e.g. 2.5</p>
          </div>
        </div>
      </div>

      {calc ? (
        <div aria-live="polite">
          <div className="receipt">
            <div className="receipt-head"><span className="rtitle">Your EMI result</span><span className="small muted">reducing-balance interest</span></div>
            <div className="receipt-rows">
              <div className="rrow total"><span>Monthly EMI</span><span className="rv">{inr2.format(calc.emi)}</span></div>
              <div className="rrow"><span>Total interest</span><span className="rv">{fmt0(calc.interest)}</span></div>
              <div className="rrow"><span>Total you pay back</span><span className="rv">{fmt0(calc.total)}</span></div>
              <div className="rrow"><span>Loan amount</span><span className="rv">{fmt0(parse(principal))}</span></div>
            </div>
          </div>

          <h3>Year by year — interest vs principal</h3>
          <p className="small muted">Early years are mostly interest. That is normal for an EMI, not a mistake by the bank.</p>
          <div style={{ overflowX: "auto" }}>
            <table className="data">
              <thead><tr><th>Year</th><th className="r">Interest paid</th><th className="r">Principal paid</th><th className="r">Balance left</th></tr></thead>
              <tbody>
                {calc.rows.map((r) => (
                  <tr key={r.year}>
                    <td>{r.year}</td>
                    <td className="r">{inr.format(Math.round(r.interest))}</td>
                    <td className="r">{inr.format(Math.round(r.principal))}</td>
                    <td className="r">{inr.format(Math.round(r.balance))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p className="muted">Enter a loan amount and tenure above and the EMI will appear here.</p>
      )}
    </div>
  );
}

/* ---------------- SIP ---------------- */
export function SipCalculator() {
  const [monthly, setMonthly] = useState("10000");
  const [years, setYears] = useState("10");
  const [ret, setRet] = useState("12");

  const calc = useMemo(() => {
    const m = parse(monthly);
    const y = parse(years);
    const annual = parse(ret) / 100;
    const months = Math.round(y * 12);
    if (m <= 0 || months <= 0) return null;
    const i = annual / 12;
    const fv = i === 0 ? m * months : m * (((Math.pow(1 + i, months) - 1) / i) * (1 + i));
    const invested = m * months;
    return { fv, invested, gains: fv - invested, months };
  }, [monthly, years, ret]);

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid3">
          <div className="field">
            <label htmlFor="sip-monthly">Monthly SIP (₹)</label>
            <input id="sip-monthly" name="monthly" className="input num" type="number" inputMode="decimal" min="0" step="500"
              value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="10000…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="sip-years">Time (years)</label>
            <input id="sip-years" name="years" className="input num" type="number" inputMode="decimal" min="0" step="1"
              value={years} onChange={(e) => setYears(e.target.value)} placeholder="10…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="sip-return">Expected return (% per year)</label>
            <input id="sip-return" name="return" className="input num" type="number" inputMode="decimal" min="0" step="0.5"
              value={ret} onChange={(e) => setRet(e.target.value)} placeholder="12…" autoComplete="off" />
            <p className="hint">12% is a common assumption, not a promise.</p>
          </div>
        </div>
      </div>
      {calc ? (
        <div className="receipt" aria-live="polite">
          <div className="receipt-head"><span className="rtitle">If returns stay steady</span><span className="small muted">{calc.months} monthly payments</span></div>
          <div className="receipt-rows">
            <div className="rrow"><span>You put in</span><span className="rv">{fmt0(calc.invested)}</span></div>
            <div className="rrow"><span>Estimated gains</span><span className="rv">+ {fmt0(calc.gains)}</span></div>
            <div className="rrow total"><span>Value at the end</span><span className="rv">{fmt0(calc.fv)}</span></div>
          </div>
          <div className="receipt-foot">Real funds do not grow smoothly at a fixed %. Treat this as maths practice, not advice. Inflation and tax are not included.</div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- GST ---------------- */
export function GstCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState("add"); // add | remove
  const [inside, setInside] = useState("cgst"); // cgst | igst

  const calc = useMemo(() => {
    const amt = parse(amount);
    const r = parse(rate) / 100;
    if (amt <= 0) return null;
    if (mode === "add") {
      const gst = amt * r;
      return { base: amt, gst, total: amt + gst };
    }
    const base = amt / (1 + r);
    return { base, gst: amt - base, total: amt };
  }, [amount, rate, mode]);

  return (
    <div>
      <div className="segments" role="group" aria-label="GST mode">
        <button type="button" aria-pressed={mode === "add"} onClick={() => setMode("add")}>Add GST to a price</button>
        <button type="button" aria-pressed={mode === "remove"} onClick={() => setMode("remove")}>Remove GST from a total</button>
      </div>
      <div className="segments" role="group" aria-label="GST type">
        <button type="button" aria-pressed={inside === "cgst"} onClick={() => setInside("cgst")}>CGST + SGST (within state)</button>
        <button type="button" aria-pressed={inside === "igst"} onClick={() => setInside("igst")}>IGST (inter-state)</button>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid2">
          <div className="field">
            <label htmlFor="gst-amount">{mode === "add" ? "Price before GST (₹)" : "Total including GST (₹)"}</label>
            <input id="gst-amount" name="amount" className="input num" type="number" inputMode="decimal" min="0" step="1"
              value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1000…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="gst-rate">GST rate (%)</label>
            <select id="gst-rate" name="rate" className="input num" value={rate} onChange={(e) => setRate(e.target.value)}>
              <option value="0">0%</option>
              <option value="5">5%</option>
              <option value="12">12%</option>
              <option value="18">18%</option>
              <option value="28">28%</option>
              <option value="3">3% (jewellery etc.)</option>
            </select>
            <p className="hint">Pick the rate for your item. If yours is not listed, your CA will know.</p>
          </div>
        </div>
      </div>

      {calc ? (
        <div className="receipt" aria-live="polite">
          <div className="receipt-head"><span className="rtitle">GST breakup</span><span className="small muted">{rate}% GST</span></div>
          <div className="receipt-rows">
            <div className="rrow"><span>Taxable value (before GST)</span><span className="rv">{inr2.format(calc.base)}</span></div>
            {inside === "cgst" ? (
              <>
                <div className="rrow"><span>CGST ({parse(rate) / 2}%)</span><span className="rv">{inr2.format(calc.gst / 2)}</span></div>
                <div className="rrow"><span>SGST ({parse(rate) / 2}%)</span><span className="rv">{inr2.format(calc.gst / 2)}</span></div>
              </>
            ) : (
              <div className="rrow"><span>IGST ({rate}%)</span><span className="rv">{inr2.format(calc.gst)}</span></div>
            )}
            <div className="rrow total"><span>Invoice total</span><span className="rv">{inr2.format(calc.total)}</span></div>
          </div>
          <div className="receipt-foot">For a rough invoice split. Rounding to whole rupees on a real invoice may differ by a rupee or two.</div>
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- Percentage ---------------- */
export function PercentageCalculator() {
  const [mode, setMode] = useState("of"); // of | whatpercent | change
  const [a, setA] = useState("15");
  const [b, setB] = useState("200");

  const result = useMemo(() => {
    const x = parse(a);
    const y = parse(b);
    if (mode === "of") {
      return { label: `${x}% of ${y}`, value: (x / 100) * y, suffix: "" };
    }
    if (mode === "whatpercent") {
      if (y === 0) return null;
      return { label: `${x} is what % of ${y}?`, value: (x / y) * 100, suffix: "%" };
    }
    if (x === 0) return null;
    const change = ((y - x) / Math.abs(x)) * 100;
    return {
      label: `Change from ${x} to ${y}`,
      value: change,
      suffix: "%",
      note: change >= 0 ? "increase" : "decrease",
    };
  }, [mode, a, b]);

  const labels = {
    of: ["Percent (%)", "Of this number"],
    whatpercent: ["Part", "Whole"],
    change: ["From", "To"],
  }[mode];

  return (
    <div>
      <div className="segments" role="group" aria-label="Percentage mode">
        <button type="button" aria-pressed={mode === "of"} onClick={() => setMode("of")}>What is X% of Y?</button>
        <button type="button" aria-pressed={mode === "whatpercent"} onClick={() => setMode("whatpercent")}>X is what % of Y?</button>
        <button type="button" aria-pressed={mode === "change"} onClick={() => setMode("change")}>Increase / decrease</button>
      </div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid2">
          <div className="field">
            <label htmlFor="pct-a">{labels[0]}</label>
            <input id="pct-a" name="a" className="input num" type="number" inputMode="decimal" step="any"
              value={a} onChange={(e) => setA(e.target.value)} placeholder="15…" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="pct-b">{labels[1]}</label>
            <input id="pct-b" name="b" className="input num" type="number" inputMode="decimal" step="any"
              value={b} onChange={(e) => setB(e.target.value)} placeholder="200…" autoComplete="off" />
          </div>
        </div>
      </div>
      {result ? (
        <div className="receipt" aria-live="polite">
          <div className="receipt-rows">
            <div className="rrow total">
              <span>{result.label}{result.note ? ` (${result.note})` : ""}</span>
              <span className="rv num">
                {new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 }).format(result.value)}
                {result.suffix}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <p className="muted">Check the numbers — division by zero makes percentages sad.</p>
      )}

      <div className="callout">
        <p><strong>Discount shortcut:</strong> for “15% off ₹999”, use the first mode: 15% of 999 is the discount amount, subtract it from 999.</p>
      </div>
    </div>
  );
}
