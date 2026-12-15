import DiscordGen from "@/components/DiscordGen";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "Discord timestamp generator — copy-paste <t:unix:F> codes",
  description:
    "Pick a date and time, copy the Discord timestamp code, and it displays correctly in every member's timezone. Free Discord timestamp generator with F, R and all styles. No sign-up.",
};

const faqs = [
  {
    q: "When should I use the F style instead of R?",
    a: "Use F (long date/time, e.g. Wednesday, 16 December 2026, 4:30 PM) when people need to know the actual moment — event start times, deadlines, scheduled streams. Use R (relative, e.g. in 3 days) when how far away it is matters more than the exact time. Event announcements usually read best with both in the message.",
  },
  {
    q: "Why does Discord show different times to different people?",
    a: "Because the code stores one absolute moment (a Unix timestamp), and Discord renders it in each viewer's own timezone. That is the whole point: you post once, and a member in Mumbai and a member in Ohio each see their local time. No more “what timezone is that in?” replies.",
  },
  {
    q: "Does the timestamp update on its own?",
    a: "The F, f, D, d and time styles are fixed at the moment you picked. The R style is relative, so Discord keeps it current — “in 3 days” becomes “in 2 days”, then “today”. If you need a countdown that updates, R is the one to use.",
  },
];

export default function DiscordTimestampPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="Discord timestamp generator"
        description={"Generate Discord timestamp codes like <t:unix:F> for a chosen date and time, displayed correctly in every timezone."}
        url="https://flipcalc-chi.vercel.app/discord-timestamp-generator"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="Discord timestamp generator"
        lede="Pick a date and time, copy the code, paste it into Discord. Everyone sees it in their own timezone — no converting, no “8pm whose time?” confusion."
      />

      <DiscordGen />

      <div className="prose">
        <h2>How Discord timestamps work</h2>
        <p>
          Discord accepts a code in the form <code>{"<t:unix:F>"}</code>, where
          the number is a Unix timestamp — seconds since 1 January 1970 — for
          the moment you picked, and the letter at the end is the display
          style. The generator above does the conversion for you: choose the
          date and time in your timezone, copy the matching code, done.
        </p>
        <h3>The timezone trick</h3>
        <p>
          The number in the code is one fixed moment in time. Discord renders
          it locally for each reader, so the same message shows the right
          local time in Mumbai, London and Ohio at once. That is why this
          works for events, deadlines and raid times in a way plain text
          never can.
        </p>
        <h3>F versus R, in practice</h3>
        <p>
          <strong>F</strong> is the long date/time style —{" "}
          <code>{"<t:...:F>"}</code> reads as &quot;Wednesday, 16 December
          2026, 4:30 PM&quot;. Use it when the actual moment matters: when
          does the event start, when is the deadline. <strong>R</strong> is
          relative — <code>{"<t:...:R>"}</code> reads as &quot;in 3 days&quot;
          and updates itself as time passes. Use it when distance matters
          more than the clock, and pair the two in one announcement if you
          can: &quot;Starts <code>{"<t:...:F>"}</code> (
          <code>{"<t:...:R>"}</code>)&quot;.
        </p>
        <p>
          The shorter styles (t, T, d, D, f) are the same codes with less
          detail — handy in embeds and bot messages where space is tight.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
