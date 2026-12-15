"use client";

import { useState } from "react";
import CopyButton from "@/components/CopyButton";

const SAMPLE = `{
  "title": "FlipCalc sample",
  "price": 40,
  "tags": ["vintage", "tested"],
  "seller": {
    "name": "Alex",
    "shipsFrom": "Austin, TX"
  },
  "inStock": true
}`;

const INDENTS = {
  "2": "  ",
  "4": "    ",
  tab: "\t",
};

function topLevelType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function byteSize(text) {
  try {
    return new TextEncoder().encode(text).length;
  } catch {
    return text.length;
  }
}

function formatKb(bytes) {
  if (bytes < 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / 1024).toFixed(2)} KB`;
}

export default function JsonTool() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState("2");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  function parseInput() {
    if (!input.trim()) {
      throw new Error("Enter some JSON first — the box above is empty.");
    }
    return JSON.parse(input);
  }

  function succeed(text, parsed) {
    const type = topLevelType(parsed);
    const isPlainObject = type === "object";
    setOutput(text);
    setError("");
    setStats({
      type,
      keyCount: isPlainObject ? Object.keys(parsed).length : null,
      sizeKb: formatKb(byteSize(text)),
      bytes: byteSize(text),
    });
  }

  function fail(err) {
    setOutput("");
    setStats(null);
    setError(err && err.message ? err.message : "That is not valid JSON.");
  }

  function doFormat() {
    try {
      const parsed = parseInput();
      succeed(JSON.stringify(parsed, null, INDENTS[indent] || "  "), parsed);
    } catch (err) {
      fail(err);
    }
  }

  function doMinify() {
    try {
      const parsed = parseInput();
      succeed(JSON.stringify(parsed), parsed);
    } catch (err) {
      fail(err);
    }
  }

  function doValidate() {
    try {
      const parsed = parseInput();
      succeed(JSON.stringify(parsed, null, INDENTS[indent] || "  "), parsed);
    } catch (err) {
      fail(err);
    }
  }

  function doClear() {
    setInput("");
    setOutput("");
    setStats(null);
    setError("");
  }

  function loadSample() {
    setInput(SAMPLE);
    setOutput("");
    setStats(null);
    setError("");
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="field">
          <label htmlFor="json-input">JSON input</label>
          <textarea
            id="json-input"
            name="jsonInput"
            className="input mono"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError("");
            }}
            placeholder={'{"hello": "world"}'}
            rows={10}
            autoComplete="off"
            spellCheck={false}
          />
          <p className="hint num">{byteSize(input)} bytes in the box</p>
        </div>

        <div className="field" style={{ maxWidth: "220px" }}>
          <label htmlFor="json-indent">Indent</label>
          <select
            id="json-indent"
            name="jsonIndent"
            className="input"
            value={indent}
            onChange={(e) => setIndent(e.target.value)}
          >
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button type="button" className="btn small" onClick={doFormat}>
            Format ({indent === "tab" ? "tab" : `${indent} spaces`})
          </button>
          <button type="button" className="btn small secondary" onClick={doMinify}>
            Minify
          </button>
          <button type="button" className="btn small secondary" onClick={doValidate}>
            Validate
          </button>
          <button type="button" className="btn small secondary" onClick={loadSample}>
            Load sample
          </button>
          <button type="button" className="btn small secondary" onClick={doClear}>
            Clear
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {error ? (
          <div className="callout" role="alert">
            <p style={{ marginTop: 0 }}>
              <strong>Not valid JSON.</strong>{" "}
              <span className="mono">{error}</span>
            </p>
            <p style={{ marginBottom: 0 }}>
              Hint: check the last comma and the quotes. JSON needs double quotes around keys and
              strings, and no trailing comma after the last item.
            </p>
          </div>
        ) : null}
      </div>

      {output ? (
        <div aria-live="polite">
          <div className="receipt" style={{ marginBottom: "1rem" }}>
            <div className="receipt-head">
              <span className="rtitle">Valid JSON</span>
              <span className="num">Valid ✓</span>
            </div>
            <div className="receipt-rows">
              <div className="rrow"><span>Status</span><span className="rv">Valid ✓</span></div>
              <div className="rrow"><span>Top-level type</span><span className="rv num">{stats ? stats.type : "—"}</span></div>
              {stats && stats.keyCount !== null ? (
                <div className="rrow"><span>Key count</span><span className="rv num">{stats.keyCount}</span></div>
              ) : null}
              <div className="rrow"><span>Size</span><span className="rv num">{stats ? stats.sizeKb : "—"}</span></div>
            </div>
          </div>

          <pre className="codebox"><code>{output}</code></pre>

          <div style={{ marginTop: "0.8rem" }}>
            <CopyButton text={output} label="Copy result" className="btn small secondary" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
