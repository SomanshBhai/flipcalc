"use client";

import { useMemo, useState } from "react";

const THUMB_BACKGROUNDS = [
  { label: "dark red", value: "#7f1d1d" },
  { label: "dark blue-grey", value: "#334155" },
  { label: "black", value: "#171717" },
  { label: "olive", value: "#55663a" },
];

function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function countEmoji(text) {
  try {
    const matches = text.match(/\p{Extended_Pictographic}/gu);
    return matches ? matches.length : 0;
  } catch {
    try {
      const matches = text.match(/[\u{2600}-\u{27BF}\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}]/gu);
      return matches ? matches.length : 0;
    } catch {
      return 0;
    }
  }
}

function cleanWord(word) {
  return word.replace(/[^A-Za-z0-9]/g, "");
}

function capsWordCount(text) {
  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean) : [];
  return words.filter((word) => {
    const cleaned = cleanWord(word);
    return cleaned.length > 2 && cleaned === cleaned.toUpperCase() && cleaned !== cleaned.toLowerCase();
  }).length;
}

export default function YoutubeChecker() {
  const [title, setTitle] = useState("");
  const [thumbText, setThumbText] = useState("");
  const [thumbBg, setThumbBg] = useState(THUMB_BACKGROUNDS[0].value);

  const charCount = title.length;
  const wordCount = countWords(title);
  const emojiCount = countEmoji(title);
  const capsCount = capsWordCount(title);
  const capsPercent = wordCount > 0 && capsCount > 0 ? Math.round((capsCount / wordCount) * 100) : 0;
  const exclamations = (title.match(/!/g) || []).length;
  const hasNumber = /\d/.test(title);
  const hasQuestion = title.includes("?");

  const titleCaseCheck = useMemo(() => {
    const words = title.trim() ? title.trim().split(/\s+/).filter(Boolean) : [];
    const meaningful = words.map(cleanWord).filter((w) => /[A-Za-z]/.test(w));
    if (meaningful.length === 0) {
      return "Title case or sentence case both work — it mainly changes the tone, not whether people click.";
    }
    const capitalised = meaningful.filter((w) => /^[A-Z]/.test(w) && !/^[A-Z]+$/.test(w)).length;
    const mostlyLower = meaningful.filter((w) => /^[a-z]/.test(w) || /^[A-Z][a-z]+$/.test(w)).length;
    if (capitalised >= Math.max(1, meaningful.length / 2)) {
      return "This reads as title case. Title case and sentence case both work — pick the tone that fits your channel.";
    }
    if (mostlyLower >= 1) {
      return "This reads as sentence case. Sentence case and title case both work — pick the tone that fits your channel.";
    }
    return "Title case or sentence case both work — it mainly changes the tone, not whether people click.";
  }, [title]);

  const thumbWordCount = countWords(thumbText);
  const thumbCapsCount = capsWordCount(thumbText);

  let lengthCheck;
  if (charCount === 0) {
    lengthCheck = { cls: "warn", text: "Title is empty — add a title so viewers know what the video is about." };
  } else if (charCount <= 60) {
    lengthCheck = { cls: "ok", text: `${charCount} characters — fits on most screens without getting cut.` };
  } else if (charCount <= 100) {
    lengthCheck = {
      cls: "warn",
      text: `${charCount} characters — long — YouTube cuts titles around 60-70 characters on phones, so put the important words first.`,
    };
  } else {
    lengthCheck = {
      cls: "bad",
      text: `${charCount} characters — over YouTube's 100 character limit, it will be truncated. Shorten it and keep the key words at the start.`,
    };
  }

  const capsCheck =
    wordCount > 0 && capsPercent > 30
      ? {
          cls: "warn",
          text: `${capsCount} of ${wordCount} words are in ALL CAPS (${capsPercent}%). A lot of shouting can put people off — try caps on one key word only.`,
        }
      : {
          cls: "ok",
          text: "Not much shouting in caps. Keeping caps to a word or two usually reads better than a whole title in capitals.",
        };

  const repeatedCheck =
    title.includes("!!") || title.includes("??") || exclamations > 1
      ? {
          cls: "warn",
          text: "Repeated punctuation (like !! or ??, or more than one !) can look like clickbait. One exclamation mark is usually plenty.",
        }
      : {
          cls: "ok",
          text: "Punctuation looks calm — no repeated exclamation or question marks.",
        };

  const numberCheck = hasNumber
    ? { cls: "ok", text: "Has a number — numbers stand out in a list of titles and make the promise feel concrete." }
    : { cls: "warn", text: "No number. That is fine for many videos, but a number can stand out in a list of titles when it honestly fits." };

  const questionCheck = hasQuestion
    ? { cls: "ok", text: "Has a question mark — question titles get clicked because viewers want the answer." }
    : { cls: "warn", text: "No question mark. Statements work too, but a question can get clicked when viewers want the answer." };

  const emojiCheck =
    emojiCount > 2
      ? {
          cls: "warn",
          text: `Found ${emojiCount} emoji or symbol characters. More than a couple can clutter the title and may render differently on different devices.`,
        }
      : {
          cls: "ok",
          text: emojiCount > 0
            ? `Found ${emojiCount} emoji or symbol character${emojiCount === 1 ? "" : "s"} — a small amount is readable.`
            : "No emoji or symbol clutter in the title.",
        };

  let thumbWordsCheck;
  if (thumbWordCount === 0) {
    thumbWordsCheck = { cls: "warn", text: "Thumbnail text is empty — add a few short words people can read at a glance." };
  } else if (thumbWordCount <= 4) {
    thumbWordsCheck = { cls: "ok", text: `${thumbWordCount} word${thumbWordCount === 1 ? "" : "s"} — short enough to read fast on a phone.` };
  } else if (thumbWordCount <= 7) {
    thumbWordsCheck = {
      cls: "warn",
      text: `${thumbWordCount} words — hard to read fast on a phone. Try cutting it down to the few words that matter most.`,
    };
  } else {
    thumbWordsCheck = {
      cls: "bad",
      text: `${thumbWordCount} words — too much text for a thumbnail. Most viewers will not read it in time; aim for 4 words or fewer.`,
    };
  }

  const thumbCapsCheck =
    thumbCapsCount > 0
      ? {
          cls: "ok",
          text: "ALL CAPS is fine on a thumbnail — a few big capital words are easier to scan in a feed.",
        }
      : {
          cls: "ok",
          text: "Mixed case is fine on a thumbnail too. Short, big words matter more than caps or no caps.",
        };

  return (
    <div>
      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div className="field">
          <label htmlFor="youtube-title">Video title</label>
          <textarea
            id="youtube-title"
            name="videoTitle"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="I Tried Selling Clothes for 30 Days…"
            rows={3}
            autoComplete="off"
          />
          <p className="hint num" aria-live="polite">
            {charCount} / 100 characters · {wordCount} word{wordCount === 1 ? "" : "s"}
          </p>
        </div>

        <div aria-live="polite">
          <ul className="check-list">
            <li className={lengthCheck.cls}>{lengthCheck.text}</li>
            <li className={capsCheck.cls}>{capsCheck.text}</li>
            <li className={repeatedCheck.cls}>{repeatedCheck.text}</li>
            <li className={numberCheck.cls}>{numberCheck.text}</li>
            <li className={questionCheck.cls}>{questionCheck.text}</li>
            <li className={emojiCheck.cls}>
              Brackets and emoji: {emojiCheck.text}
            </li>
            <li className="ok">{titleCaseCheck}</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <h3 className="serif" style={{ marginTop: 0 }}>Thumbnail text</h3>
        <div className="field">
          <label htmlFor="youtube-thumbnail-text">Thumbnail text</label>
          <input
            id="youtube-thumbnail-text"
            name="thumbnailText"
            className="input"
            type="text"
            value={thumbText}
            onChange={(e) => setThumbText(e.target.value)}
            placeholder="30 DAYS LATER…"
            autoComplete="off"
          />
          <p className="hint num" aria-live="polite">
            {thumbText.length} characters · {thumbWordCount} word{thumbWordCount === 1 ? "" : "s"}
          </p>
        </div>

        <div aria-live="polite">
          <ul className="check-list">
            <li className={thumbWordsCheck.cls}>{thumbWordsCheck.text}</li>
            <li className={thumbCapsCheck.cls}>{thumbCapsCheck.text}</li>
            <li className={thumbText.length > 26 ? "warn" : "ok"}>
              {thumbText.length > 26
                ? `${thumbText.length} characters is a lot to fit legibly on a small thumbnail — bigger, fewer words usually win.`
                : "Character count looks manageable for big thumbnail lettering."}
            </li>
          </ul>
        </div>

        <div className="field" style={{ marginTop: "1rem" }}>
          <span style={{ display: "block", fontWeight: 600, fontSize: "0.92rem", marginBottom: "0.3rem" }}>
            Thumbnail preview background
          </span>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {THUMB_BACKGROUNDS.map((bg) => (
              <button
                key={bg.value}
                type="button"
                aria-label={`Thumbnail background ${bg.label}`}
                aria-pressed={thumbBg === bg.value}
                onClick={() => setThumbBg(bg.value)}
                style={{
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "999px",
                  border: thumbBg === bg.value ? "2px solid var(--ink)" : "1px solid var(--line-dark)",
                  backgroundColor: bg.value,
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        <div className="thumb-preview" style={{ backgroundColor: thumbBg }} aria-live="polite">
          <span>{thumbText.trim() ? thumbText : "Your thumbnail text here"}</span>
        </div>
        <p className="small muted" style={{ marginTop: "0.6rem" }}>
          Preview only — check contrast and legibility at small size on a phone.
        </p>
      </div>

      <div className="callout">
        <p>
          No checker can guarantee clicks. Your title and thumbnail get someone to look, but the title,
          thumbnail and the first 30 seconds together decide whether they stay and watch.
        </p>
      </div>
    </div>
  );
}
