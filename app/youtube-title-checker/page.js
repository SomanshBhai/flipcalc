import YoutubeChecker from "@/components/YoutubeChecker";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "YouTube title checker — length, caps and clutter check",
  description:
    "Paste a title before you upload and check its length, caps use and clutter. YouTube allows around 100 characters, but only about 60-70 show on a phone. Free, no sign-up.",
};

const faqs = [
  {
    q: "How long can a YouTube title be?",
    a: "YouTube allows roughly 100 characters, but that is the upload limit, not what viewers see. On a phone only about 60–70 characters are typically visible before it gets cut off, and less in some app views. Put the important part first — if the payoff is at the end, many viewers will never see it.",
  },
  {
    q: "Should the thumbnail text repeat the title?",
    a: "Usually not word for word. The title and thumbnail are seen together, so use them to say two halves of one idea: the title sets it up, 3–4 big words on the thumbnail land the punch. If the thumbnail text just repeats the title, you have wasted the space on the image that takes up most of the screen.",
  },
  {
    q: "Does a good score here guarantee clicks?",
    a: "No, and any tool claiming otherwise is selling something. This checker only looks at mechanical things — length, caps, punctuation clutter, repeated words. Whether people click depends on the idea, the thumbnail, and your audience. A clean title gives a good idea a fair chance; it does not create one.",
  },
];

export default function YoutubeTitleCheckerPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="YouTube title checker"
        description="Check a YouTube title for length, caps, punctuation clutter and repetition before uploading."
        url="https://flipcalc-chi.vercel.app/youtube-title-checker"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="YouTube title checker"
        lede="Paste your title before you upload. It checks the length against what actually shows on a phone, flags too many caps and clutter, and reminds you what the thumbnail still has to do. Nothing you paste is uploaded anywhere."
      />

      <YoutubeChecker />

      <div className="prose">
        <h2>Length: the limit is not the visible part</h2>
        <p>
          YouTube lets you enter around 100 characters, but on a phone only
          roughly 60–70 characters are visible before the title is cut off —
          sometimes less, depending on the screen. So the honest check is not
          &quot;does it fit the limit?&quot; but &quot;does the important part
          survive at 65 characters?&quot;. Front-load the subject and the
          payoff, and let the rest be a bonus.
        </p>
        <h2>Let the thumbnail do its own job</h2>
        <p>
          Title, thumbnail and viewer see all three at once. If your
          thumbnail repeats the title word for word, you have spent the
          biggest, boldest space you own saying the same thing twice. Three
          or four large words on the thumbnail is usually enough — the rest
          belongs in the title, where it can be searched.
        </p>
        <h2>What this checker cannot tell you</h2>
        <p>
          It can catch a title that will be truncated, shouted in all caps,
          or padded with symbols. It cannot tell you whether the idea is
          worth clicking, and no tool can. Read the title out loud, picture
          it at phone size next to nine others, and ask whether you would
          stop scrolling. That five-second test is worth more than any score.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
