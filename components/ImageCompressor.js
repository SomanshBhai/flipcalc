"use client";

import { useEffect, useRef, useState } from "react";

const MAX_BYTES = 25 * 1024 * 1024;

const FORMATS = {
  webp: { mime: "image/webp", ext: "webp", label: "WebP" },
  jpeg: { mime: "image/jpeg", ext: "jpg", label: "JPEG" },
  png: { mime: "image/png", ext: "png", label: "PNG" },
};

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(bytes / 1024)} KB`;
  }
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(bytes / (1024 * 1024))} MB`;
}

export default function ImageCompressor() {
  const [quality, setQuality] = useState(80);
  const [maxWidth, setMaxWidth] = useState("original");
  const [format, setFormat] = useState("webp");
  const [dragging, setDragging] = useState(false);

  const [fileName, setFileName] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [originalDims, setOriginalDims] = useState(null);

  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(0);
  const [compressedDims, setCompressedDims] = useState(null);
  const [compressedTypeLabel, setCompressedTypeLabel] = useState("");

  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const originalUrlRef = useRef("");
  const compressedUrlRef = useRef("");

  useEffect(() => {
    return () => {
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
      if (compressedUrlRef.current) URL.revokeObjectURL(compressedUrlRef.current);
    };
  }, []);

  function clearCompressed() {
    if (compressedUrlRef.current) {
      URL.revokeObjectURL(compressedUrlRef.current);
      compressedUrlRef.current = "";
    }
    setCompressedUrl("");
    setCompressedSize(0);
    setCompressedDims(null);
    setCompressedTypeLabel("");
  }

  function handleFile(file) {
    setError("");
    setStatus("");

    if (!file) return;

    if (!file.type || !file.type.startsWith("image/")) {
      setError("That file does not look like an image. Please choose a valid image file (such as JPG, PNG, WebP or GIF).");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("That is a big file — please choose an image under 25 MB. Very large photos can overwhelm a browser tab.");
      return;
    }

    if (originalUrlRef.current) {
      URL.revokeObjectURL(originalUrlRef.current);
    }
    clearCompressed();

    const url = URL.createObjectURL(file);
    originalUrlRef.current = url;
    setOriginalUrl(url);
    setFileName(file.name || "image");
    setOriginalSize(file.size);
    setOriginalDims(null);
    setStatus(`Loaded ${file.name || "image"}. Choose your settings, then press “Compress image”.`);
  }

  function onInputChange(e) {
    handleFile(e.target.files && e.target.files[0]);
    // Allow picking the same file again after clearing/compressing.
    e.target.value = "";
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files && e.dataTransfer.files[0]);
  }

  async function compress() {
    setError("");
    setStatus("");

    if (!originalUrl) {
      setError("Choose an image first, then press “Compress image”.");
      return;
    }

    const chosen = FORMATS[format] || FORMATS.webp;
    const limit = maxWidth === "original" ? 0 : parseInt(maxWidth, 10);

    try {
      const img = await new Promise((resolve, reject) => {
        const probe = new window.Image();
        probe.onload = () => resolve(probe);
        probe.onerror = () => reject(new Error("Could not load that image. It may be damaged or in an unsupported format."));
        probe.src = originalUrl;
      });

      const naturalWidth = img.naturalWidth || img.width;
      const naturalHeight = img.naturalHeight || img.height;
      if (!naturalWidth || !naturalHeight) {
        throw new Error("Could not read the image dimensions. Try a different file.");
      }

      const scale = limit > 0 && naturalWidth > limit ? limit / naturalWidth : 1;
      const outWidth = Math.max(1, Math.round(naturalWidth * scale));
      const outHeight = Math.max(1, Math.round(naturalHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is not available in this browser.");

      if (chosen.mime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, outWidth, outHeight);
      }
      ctx.drawImage(img, 0, 0, outWidth, outHeight);

      const blob = await new Promise((resolve) => {
        canvas.toBlob((b) => resolve(b), chosen.mime, quality / 100);
      });
      if (!blob) {
        throw new Error(`Your browser could not create a ${chosen.label} image. Try JPEG instead.`);
      }

      clearCompressed();
      const url = URL.createObjectURL(blob);
      compressedUrlRef.current = url;
      setCompressedUrl(url);
      setCompressedSize(blob.size);
      setCompressedDims({ width: outWidth, height: outHeight });
      setCompressedTypeLabel(chosen.label);
      setStatus(`Compressed to ${chosen.label} — ${formatBytes(blob.size)}.`);
    } catch (err) {
      setError(err && err.message ? err.message : "Something went wrong while compressing that image.");
    }
  }

  const percentSaved =
    originalSize > 0 && compressedSize >= 0 && compressedUrl
      ? ((originalSize - compressedSize) / originalSize) * 100
      : null;

  const downloadName = `flipcalc-compressed.${(FORMATS[format] || FORMATS.webp).ext}`;

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div
          className={`dropzone${dragging ? " drag" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <p style={{ marginTop: 0, fontWeight: 700 }}>Drop an image here</p>
          <p className="small muted">or choose a file below. JPG, PNG, WebP and similar images work.</p>
          <div className="field" style={{ marginBottom: 0, textAlign: "left", marginTop: "1rem" }}>
            <label htmlFor="image-file">Image file</label>
            <input
              id="image-file"
              name="imageFile"
              className="input"
              type="file"
              accept="image/*"
              onChange={onInputChange}
            />
          </div>
        </div>

        <div style={{ marginTop: "1.1rem" }} aria-live="polite">
          {error ? (
            <div className="callout" role="alert" style={{ margin: "0 0 1rem" }}>
              <p style={{ margin: 0 }}>{error}</p>
            </div>
          ) : null}
          {status ? <p className="small" style={{ margin: "0 0 1rem" }}>{status}</p> : null}
        </div>

        <div className="grid3">
          <div className="field">
            <label htmlFor="image-quality">Quality — <span className="num">{quality}%</span></label>
            <input
              id="image-quality"
              name="quality"
              type="range"
              min="10"
              max="95"
              step="1"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value, 10))}
            />
            <p className="hint">Lower is smaller; higher keeps more detail. PNG ignores quality.</p>
          </div>
          <div className="field">
            <label htmlFor="image-max-width">Max width</label>
            <select
              id="image-max-width"
              name="maxWidth"
              className="input"
              value={maxWidth}
              onChange={(e) => setMaxWidth(e.target.value)}
            >
              <option value="original">Original</option>
              <option value="1920">1920px</option>
              <option value="1280">1280px</option>
              <option value="800">800px</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="image-format">Output format</label>
            <select
              id="image-format"
              name="format"
              className="input"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="webp">WebP</option>
              <option value="jpeg">JPEG</option>
              <option value="png">PNG</option>
            </select>
          </div>
        </div>

        <button type="button" className="btn" onClick={compress}>
          Compress image
        </button>
        <p className="small muted" style={{ marginTop: "0.8rem", marginBottom: 0 }}>
          Your image never leaves this device. Compression happens in your browser.
        </p>
      </div>

      {originalUrl ? (
        <div className="card" style={{ marginBottom: "1.25rem" }}>
          <h3 className="serif" style={{ marginTop: 0 }}>Before</h3>
          <p className="small muted num">
            {fileName} · {formatBytes(originalSize)}
            {originalDims ? ` · ${originalDims.width} × ${originalDims.height}px` : ""}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="img-preview"
            src={originalUrl}
            alt={`Original image preview${fileName ? `: ${fileName}` : ""}`}
            width={originalDims ? originalDims.width : undefined}
            height={originalDims ? originalDims.height : undefined}
            onLoad={(e) => {
              setOriginalDims({
                width: e.currentTarget.naturalWidth,
                height: e.currentTarget.naturalHeight,
              });
            }}
          />
        </div>
      ) : null}

      {compressedUrl ? (
        <div className="card" style={{ marginBottom: "1.25rem" }}>
          <h3 className="serif" style={{ marginTop: 0 }}>After</h3>
          <div aria-live="polite">
            <div className="receipt" style={{ marginBottom: "1rem" }}>
              <div className="receipt-head">
                <span className="rtitle">Size comparison</span>
              </div>
              <div className="receipt-rows">
                <div className="rrow"><span>Before</span><span className="rv num">{formatBytes(originalSize)}</span></div>
                <div className="rrow"><span>After ({compressedTypeLabel})</span><span className="rv num">{formatBytes(compressedSize)}</span></div>
                <div className="rrow total">
                  <span>% saved</span>
                  <span className="rv num">
                    {percentSaved === null ? "—" : `${percentSaved > 0 ? "" : ""}${percentSaved.toFixed(1)}%${percentSaved < 0 ? " larger" : ""}`}
                  </span>
                </div>
              </div>
              <div className="receipt-foot num">
                {percentSaved !== null && percentSaved >= 0
                  ? `You saved ${formatBytes(Math.max(0, originalSize - compressedSize))} (${percentSaved.toFixed(1)}%).`
                  : percentSaved !== null
                    ? `This format/quality made the file ${formatBytes(Math.max(0, compressedSize - originalSize))} larger. Try WebP or a lower quality for photos.`
                    : " "}
              </div>
            </div>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="img-preview"
            src={compressedUrl}
            alt="Compressed image preview"
            width={compressedDims ? compressedDims.width : undefined}
            height={compressedDims ? compressedDims.height : undefined}
          />
          <p style={{ marginTop: "1rem" }}>
            <a className="btn" href={compressedUrl} download={downloadName}>
              Download compressed image
            </a>
          </p>
          <p className="small muted num" style={{ marginBottom: 0 }}>
            Saves as {downloadName}
            {compressedDims ? ` · ${compressedDims.width} × ${compressedDims.height}px` : ""}
          </p>
        </div>
      ) : null}
    </div>
  );
}
