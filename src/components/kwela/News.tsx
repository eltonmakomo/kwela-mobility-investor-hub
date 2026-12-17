import p1 from "@/assets/launch-backdrop.webp.asset.json";
import p2 from "@/assets/launch-speaker-1.webp.asset.json";
import p3 from "@/assets/launch-group-wide.webp.asset.json";
import p4 from "@/assets/kwela-car-front.webp.asset.json";
import p5 from "@/assets/launch-speaker-2.webp.asset.json";
import p6 from "@/assets/launch-speaker-3.webp.asset.json";
import p7 from "@/assets/launch-group.webp.asset.json";
import p8 from "@/assets/launch-speaker-4.webp.asset.json";
import { launchStory, offer } from "@/config/offer";
import { linkClass, Section, SectionIntro } from "./ui";

// People are named only where consent is confirmed, so captions stay general for now.
const photos = [
  {
    src: p1.url,
    caption: "The launch backdrop at Quest's head office.",
    alt: "A banner showing the Quest and Kwela logos with the logos of the Offer's advisers, beside a Quest pull-up stand",
  },
  {
    src: p4.url,
    caption: "A Kwela car on display at the launch.",
    alt: "Front view of a silver Kwela car with the Kwela logo on its bonnet",
  },
  {
    src: p3.url,
    caption: "Guests and the Quest team after the launch.",
    alt: "A large group of people standing in a row in front of the launch banner outside Quest's office",
  },
  {
    src: p2.url,
    caption: "A speaker addresses guests at the launch.",
    alt: "A man in a dark suit speaking at a clear lectern, with a screen behind him",
  },
  {
    src: p5.url,
    caption: "Remarks at the launch of Kwela Mobility Tokens.",
    alt: "A man in a suit and red tie speaking into a microphone at a lectern decorated with flowers",
  },
  {
    src: p6.url,
    caption: "A speaker at the launch.",
    alt: "A man wearing glasses and a dark suit speaking at a lectern while guests look on",
  },
  {
    src: p7.url,
    caption: "Guests at the launch, 11 December 2026.",
    alt: "A group of people standing in a row in front of the launch banner",
  },
  {
    src: p8.url,
    caption: "Remarks from the Issuer Sponsor's team.",
    alt: "A man in a grey suit and red tie speaking at a lectern with the Quest logo",
  },
];

export function News() {
  return (
    <Section id="news">
      <SectionIntro
        label="News"
        heading="News and photos"
        sentence="Announcements about the Kwela Mobility Tokens, newest first."
      />

      <article className="rounded-2xl border border-border p-6 md:p-10">
        <p className="text-sm font-medium text-muted-foreground">
          <time dateTime="2026-12-11">11 December 2026</time> · Harare
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-primary">
          Quest launches Kwela Mobility Tokens from US$50
        </h3>
        <p className="mt-4 max-w-[46rem]">{launchStory[0]}</p>
        <details className="mt-3 max-w-[46rem]">
          <summary className={`${linkClass} flex min-h-11 cursor-pointer items-center`}>
            Read the full story
          </summary>
          <div className="mt-2 space-y-4">
            {launchStory.slice(1).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p>
              <a href={offer.prospectus.url} target="_blank" rel="noreferrer" className={linkClass}>
                Download the prospectus (PDF, {offer.prospectus.sizeLabel})
              </a>
            </p>
          </div>
        </details>
      </article>

      <h3 className="mt-12 text-lg font-semibold text-primary">Photos from the launch</h3>
      <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {photos.map((photo) => (
          <li key={photo.src}>
            <figure>
              <img
                src={photo.src}
                alt={photo.alt}
                width={768}
                height={512}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
