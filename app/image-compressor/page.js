import ImageCompressor from "@/components/ImageCompressor";
import Faq from "@/components/Faq";
import ToolHeader, { WebAppSchema } from "@/components/ToolHeader";

export const metadata = {
  title: "Image compressor — shrink images in your browser, nothing uploaded",
  description:
    "Compress photos and images right in your browser for listings, thumbnails or forms. Your files are never uploaded to a server. Free image compressor with a quality slider.",
};

const faqs = [
  {
    q: "What does the quality slider actually do?",
    a: "It sets how hard the image is compressed. Higher quality keeps more detail and a larger file; lower quality throws away more data, giving a smaller file that may look softer or show artefacts around edges and text. There is no magic setting — try the slider, download, and check the result looks fine at the size you will actually use it.",
  },
  {
    q: "Will compressing blur my image?",
    a: "It can, if you push quality too low, especially on photos with fine detail like hair, grass or fabric patterns — exactly what marketplace buyers zoom into. For listing photos, keep quality high enough that texture still reads. For a form photo or a thumbnail, a lower setting is usually invisible.",
  },
  {
    q: "Is my image uploaded anywhere?",
    a: "No. Compression happens in your browser on your own device, in memory. The original and the compressed file never leave your computer — there is no server involved, so there is nothing to delete afterwards and no copy sitting on someone else's machine.",
  },
];

export default function ImageCompressorPage() {
  return (
    <div className="wrap">
      <WebAppSchema
        name="Image compressor"
        description="Compress images locally in the browser. Files are never uploaded to a server."
        url="https://flipcalc-chi.vercel.app/image-compressor"
      />

      <ToolHeader
        crumbs={[{ href: "/tools", label: "Tools" }]}
        title="Image compressor"
        lede="Shrink a photo for a listing, a thumbnail or an upload form. Nothing is uploaded — your image is compressed in your browser and never leaves your device."
      />

      <ImageCompressor />

      <div className="prose">
        <h2>Which format for what</h2>
        <p>
          <strong>WebP</strong> is the best default for the web: usually much
          smaller than JPEG at the same visual quality, and supported by all
          modern browsers. Use it for site images and anything you are
          uploading to a modern platform.
        </p>
        <p>
          <strong>JPEG</strong> suits photographs — product shots, faces,
          scenes with gradients — where a little softness is not noticeable.
          It is the format most forms and older systems still expect.
        </p>
        <p>
          <strong>PNG</strong> is for things with crisp edges or transparency:
          logos, screenshots, diagrams and text. It keeps lines sharp but
          files are often larger, and compressing a photo to PNG gains you
          nothing.
        </p>
        <h2>A sensible way to use the slider</h2>
        <p>
          Start around the middle-to-high range, download, and look at the
          actual pixels you care about — fabric texture on a listing photo,
          small text on a screenshot. Drop quality only until you can see a
          difference, then back off one step. The smallest file nobody can
          read is not a saving.
        </p>
      </div>

      <Faq items={faqs} />
    </div>
  );
}
