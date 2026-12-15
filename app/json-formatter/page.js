import JsonTool from "@/components/JsonTool";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "JSON formatter — format, validate and minify JSON",
  description:
    "Format, validate and minify JSON in your browser, with a plain-English error when something is broken. Your data is never sent to a server. Free JSON formatter, no sign-up.",
};

const faqs = [
  {
    q: "Does this tool send my JSON anywhere?",
    a: "No. Formatting, validating and minifying all happen in your browser on your own device. The text you paste is never uploaded to a server, so there is no copy of it anywhere else — safe for config files, API responses and anything you would not paste into a random website otherwise.",
  },
  {
    q: "My JSON shows an error. What does that mean?",
    a: "It means the text is not valid JSON — usually a missing comma, an unclosed bracket or quote, a trailing comma, or a value like yes/no where true/false belongs. The error message points near where parsing stopped. Fix that spot, and keep an eye out for the usual suspects: single quotes instead of double, and comments, which JSON does not allow.",
  },
];

export default function JsonFormatterPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="JSON formatter"
        description="Format, validate and minify JSON locally in the browser, with an error message when the JSON is invalid."
        url="https://flipcalc-chi.vercel.app/json-formatter"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="JSON formatter"
        lede="Paste JSON to format it readably, validate it, or minify it down to one line. Everything happens in your browser — your data is not sent anywhere."
      />

      <JsonTool />

      <div className="prose">
        <h2>Format, validate, minify — when each one helps</h2>
        <p>
          Formatting turns a one-line blob into something a human can read:
          the thing to do with an API response you are about to debug.
          Validating just answers &quot;is this legal JSON, and if not, where
          does it break?&quot;. Minifying does the reverse of formatting —
          strips the whitespace for when the JSON is going into a file or a
          request and every byte counts.
        </p>
        <p>
          If the error message points at a spot and nothing looks wrong there,
          check the character just before it: a missing comma between two
          items also breaks everything after it. JSON is strict in a few
          boring ways — double quotes only, no trailing commas, no comments —
          and most broken files fail on exactly those.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
