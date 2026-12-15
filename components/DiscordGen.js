"use client";

import { useEffect, useMemo, useState } from "react";
import CopyButton from "./CopyButton";

const STYLES = [
  { code: "t", name: "Short time", example: "4:30 PM" },
  { code: "T", name: "Long time", example: "4:30:00 PM" },
  { code: "d", name: "Short date", example: "16/12/2026" },
  { code: "D", name: "Long date", example: "16 December 2026" },
  { code: "f", name: "Short date/time", example: "16 December 2026, 4:30 PM" },
  { code: "F", name: "Long date/time", example: "Wednesday, 16 December 2026 4:30 PM" },
  { code: "R", name: "Relative", example: "in 3 days" },
];

function localToInputValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function DiscordGen() {
  const [value, setValue] = useState("");
  const [nowTick, setNowTick] = useState(Date.now());

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + 60);
    setValue(localToInputValue(d));
    const id = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const unix = useMemo(() => {
    if (!value) return null;
    const ms = new Date(value).getTime();
    return Number.isFinite(ms) ? Math.floor(ms / 1000) : null;
  }, [value]);

  const previewDate = useMemo(() => (value ? new Date(value) : null), [value]);
  const tz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return "your device";
    }
  }, []);

  function fmt(styleCode) {
    if (!previewDate || Number.isNaN(previewDate.getTime())) return "—";
    const opts = {
      t: { hour: "numeric", minute: "2-digit" },
      T: { hour: "numeric", minute: "2-digit", second: "2-digit" },
      d: { day: "numeric", month: "numeric", year: "numeric" },
      D: { day: "numeric", month: "long", year: "numeric" },
      f: { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" },
      F: { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" },
      R: null,
    }[styleCode];
    if (!opts) {
      const diffSec = Math.round((previewDate.getTime() - nowTick) / 1000);
      const abs = Math.abs(diffSec);
      const units = [
        ["year", 31536000], ["month", 2592000], ["week", 604800],
        ["day", 86400], ["hour", 3600], ["minute", 60],
      ];
      for (const [name, secs] of units) {
        if (abs >= secs) {
          const v = Math.round(diffSec / secs);
          const word = `${name}${Math.abs(v) === 1 ? "" : "s"}`;
          return v >= 0 ? `in ${v} ${word}` : `${Math.abs(v)} ${word} ago`;
        }
      }
      return "just now";
    }
    return new Intl.DateTimeFormat("en-GB", opts).format(previewDate);
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="grid2">
          <div className="field">
            <label htmlFor="dt-input">Date and time (your time: {tz})</label>
            <input id="dt-input" name="datetime" className="input" type="datetime-local"
              value={value} onChange={(e) => setValue(e.target.value)} />
            <p className="hint">Discord converts it for every member automatically. That is the whole point of these codes.</p>
          </div>
          <div className="field">
            <label>Quick picks</label>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {[
                ["Now", 0],
                ["In 1 hour", 60],
                ["Tomorrow same time", 1440],
                ["Next Sunday 7 PM", null],
              ].map(([label, mins]) => (
                <button
                  key={label}
                  type="button"
                  className="btn small secondary"
                  onClick={() => {
                    const d = new Date();
                    if (mins === null) {
                      const day = (7 - d.getDay()) % 7 || 7;
                      d.setDate(d.getDate() + day);
                      d.setHours(19, 0, 0, 0);
                    } else {
                      d.setMinutes(d.getMinutes() + mins);
                    }
                    setValue(localToInputValue(d));
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {unix !== null ? (
        <div aria-live="polite">
          <div className="receipt" style={{ marginBottom: "1.25rem" }}>
            <div className="receipt-head"><span className="rtitle">How it looks in your server</span><span className="small muted">preview in your timezone</span></div>
            <div className="receipt-rows">
              <div className="rrow"><span>Short date/time</span><span>{fmt("f")}</span></div>
              <div className="rrow"><span>Relative (updates by itself)</span><span className="rv">{fmt("R")}</span></div>
              <div className="rrow"><span>Long date/time</span><span>{fmt("F")}</span></div>
            </div>
            <div className="receipt-foot">
              Try this sentence in Discord: <span className="kbd">Game night starts &lt;t:{unix}:F&gt; — don’t be late</span>
            </div>
          </div>

          <h2>Copy a format</h2>
          <p className="muted small">Paste any of these into a Discord message. Members see it in their own timezone and language.</p>
          <div style={{ overflowX: "auto" }}>
            <table className="data">
              <thead><tr><th>Style</th><th>Looks like</th><th>Code to copy</th><th aria-label="Copy code" /></tr></thead>
              <tbody>
                {STYLES.map((s) => {
                  const code = `<t:${unix}:${s.code}>`;
                  return (
                    <tr key={s.code}>
                      <td><strong>{s.name}</strong><br /><span className="small muted mono">&lt;t:…:{s.code}&gt;</span></td>
                      <td>{fmt(s.code)}</td>
                      <td className="mono" style={{ whiteSpace: "nowrap" }}>{code}</td>
                      <td className="r"><CopyButton text={code} label="Copy" /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="small muted">Unix time for this moment: <span className="mono">{unix}</span> — Discord only needs this number, which is why the same code works in every timezone.</p>
        </div>
      ) : (
        <p className="muted">Pick a date and time above.</p>
      )}
    </div>
  );
}
