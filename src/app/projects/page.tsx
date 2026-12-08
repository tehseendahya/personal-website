import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import WorkTimeline from "@/components/work/WorkTimeline";
import { LinkButtons, VideoThumb, videoOf } from "@/components/work/ProjectLinks";
import { archive, experience, lessons, type Kind } from "@/content/work";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Things Tehseen Dahya has built and shipped, with demos, live sites and code, plus an honest archive of smaller projects, hackathons and competitions.",
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type Card = { id: string; title: string; meta: string; note: string; links: { label: string; href: string }[]; aside?: string };

const fromExperience = (org: string, title: string, aside?: string): Card => {
  const e = experience.find((x) => x.org === org)!;
  return {
    id: slugify(org),
    title,
    meta: `${e.when} · ${e.role}`,
    note: e.summary,
    links: e.href ? [{ label: "Case study", href: e.href }] : [],
    aside,
  };
};

const fromArchive = (title: string): Card => {
  const a = archive.find((x) => x.title === title)!;
  return { id: slugify(a.title), title: a.title, meta: `${a.year} · ${a.kind}`, note: a.note, links: a.links ?? [] };
};

// Things you can watch first: these lead the page.
const demos: Card[] = ["Rabbithole", "Ember", "LinkedIn Mentor", "Daylee"].map(fromArchive);

// The deepest work, written up properly.
const caseStudies: Card[] = [
  fromExperience(
    "Clinic receptionist agents",
    "Receptionist agents for eight autism clinics",
    "The case study has an interactive walkthrough of a real message going through the system.",
  ),
  fromExperience("Palantir", "Document and procurement AI at Palantir"),
];

const isPitch = (k: Kind) => k === "Hackathon" || k === "Case competition" || k === "Competition pitch";
// Within each list, anything with a video goes first, because that's what people click.
const videoFirst = <T extends { links?: { label: string; href: string }[] }>(list: T[]) =>
  [...list].sort((x, y) => Number(!!videoOf(y.links)) - Number(!!videoOf(x.links)));
const winningPitches = archive.filter((a) => a.spotlight);
const rest = archive.filter((a) => !a.featured && !a.spotlight);
const otherBuilds = videoFirst(rest.filter((a) => !isPitch(a.kind)));
const pitches = videoFirst(rest.filter((a) => isPitch(a.kind)));

function Row({ id, when, kind, title, note, links }: { id: string; when: string; kind: string; title: string; note: string; links?: { label: string; href: string }[] }) {
  const video = videoOf(links);
  return (
    <li id={id} className="grid scroll-mt-24 grid-cols-1 gap-x-6 gap-y-3 border-b border-grid-major px-2 py-5 transition-colors target:bg-[#e6eafb] md:grid-cols-[9rem_1fr_13rem] md:items-start">
      <div className="text-[15px] text-graphite-soft">
        <p className="tabular">{when}</p>
        <p>{kind}</p>
      </div>
      <div>
        <h3 className="font-semibold text-graphite">{title}</h3>
        <p className="max-w-[64ch] text-[16px] leading-[25px] text-graphite">{note}</p>
        {links && links.length > 0 && (
          <div className="mt-3">
            <LinkButtons links={links} size="sm" />
          </div>
        )}
      </div>
      {video && (
        <div className="w-full max-w-[20rem] md:w-52">
          <VideoThumb video={video} title={title} size="sm" />
        </div>
      )}
    </li>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="lettering border-b-[1.5px] border-graphite pb-[10px] text-[32px] leading-[40px] text-graphite">
      {children}
    </h2>
  );
}

export default function WorkPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-6">
        <h1 className="lettering text-[48px] leading-[56px] text-graphite sm:text-[64px] sm:leading-[72px]">Projects</h1>
        <p className="mt-4 max-w-[60ch] text-[19px] leading-[30px] text-graphite">
          Things I&apos;ve built and shipped. Demos, live sites and code come first. Smaller
          projects and the things that broke are further down.
        </p>

        <section aria-labelledby="built" className="mt-12">
          <Heading id="built">Built and shipped</Heading>
          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {demos.map((c) => {
              const video = videoOf(c.links);
              return (
                <li key={c.id} id={c.id} className="sheet flex scroll-mt-24 flex-col p-4 target:outline-2 target:outline-ballpoint">
                  {video && <VideoThumb video={video} title={c.title} />}
                  <p className="mt-4 text-[14px] text-graphite-soft">{c.meta}</p>
                  <h3 className="lettering mt-0.5 text-[28px] leading-[34px] text-graphite">{c.title}</h3>
                  <p className="mt-2 text-[16px] leading-[24px] text-graphite">{c.note}</p>
                  <div className="mt-auto pt-4">
                    <LinkButtons links={c.links} size="sm" emphasize />
                  </div>
                </li>
              );
            })}
          </ul>

          <h3 className="mt-12 text-[15px] font-semibold tracking-wide text-graphite-soft uppercase">Case studies</h3>
          <ul className="mt-3 grid grid-cols-1 gap-5 md:grid-cols-2">
            {caseStudies.map((c) => (
              <li key={c.id} id={c.id} className="sheet flex scroll-mt-24 flex-col p-6 target:outline-2 target:outline-ballpoint">
                <p className="text-[14px] text-graphite-soft">{c.meta}</p>
                <h3 className="lettering mt-1 text-[30px] leading-[36px] text-graphite">{c.title}</h3>
                <p className="mt-3 max-w-[62ch] text-[16px] leading-[25px] text-graphite">{c.note}</p>
                {c.aside && <p className="pen mt-3 text-[18px] leading-[24px]">{c.aside}</p>}
                <div className="mt-auto pt-5">
                  <LinkButtons links={c.links} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="won" className="mt-18">
          <Heading id="won">Pitches that won</Heading>
          <p className="mt-4 max-w-[64ch] text-graphite-soft">
            These weren&apos;t built. They&apos;re pitches, and both won.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {winningPitches.map((a) => {
              const video = videoOf(a.links);
              return (
                <li
                  key={a.title}
                  id={slugify(a.title)}
                  className="sheet grid scroll-mt-24 grid-cols-1 gap-5 p-4 target:outline-2 target:outline-ballpoint sm:grid-cols-[15rem_1fr]"
                >
                  {video && <VideoThumb video={video} title={a.title} />}
                  <div className="flex flex-col">
                    <p className="pen text-[19px] leading-[24px]">{a.spotlight!.outcome}</p>
                    <h3 className="lettering mt-1 text-[24px] leading-[30px] text-graphite">{a.title}</h3>
                    <p className="mt-0.5 text-[14px] text-graphite-soft">
                      {a.year} · {a.kind}
                    </p>
                    <p className="mt-2 text-[15px] leading-[23px] text-graphite">{a.note}</p>
                    <div className="mt-auto pt-4">
                      <LinkButtons links={a.links ?? []} size="sm" emphasize />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="more" className="mt-18">
          <Heading id="more">More things I built</Heading>
          <p className="mt-4 max-w-[64ch] text-graphite-soft">
            Smaller side projects and the ones I built to learn something. A tutorial project is
            labelled as one.
          </p>
          <ul className="mt-2">
            {otherBuilds.map((a) => (
              <Row key={a.title} id={slugify(a.title)} when={a.year} kind={a.kind} title={a.title} note={a.note} links={a.links} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="pitches" className="mt-18">
          <Heading id="pitches">Other pitches and case competitions</Heading>
          <p className="mt-4 max-w-[64ch] text-graphite-soft">
            Pitches, concepts and decks. Most of these weren&apos;t built, and they&apos;re labelled that way.
          </p>
          <ul className="mt-2">
            {pitches.map((a) => (
              <Row key={a.title} id={slugify(a.title)} when={a.year} kind={a.kind} title={a.title} note={a.note} links={a.links} />
            ))}
          </ul>
          <div className="mt-10">
            <WorkTimeline />
          </div>
        </section>

        <section aria-labelledby="lessons" className="mt-18">
          <Heading id="lessons">Things that broke, or that I&apos;d do differently</Heading>
          <p className="mt-4 max-w-[64ch] text-graphite-soft">
            The interesting part of building something is usually where it goes wrong.
          </p>
          <div className="mt-2 hidden grid-cols-[10rem_1fr_1fr_1fr] gap-x-6 border-b-[1.5px] border-graphite py-3 text-[15px] font-semibold text-graphite md:grid">
            <p>Project</p>
            <p>What we did first</p>
            <p>What happened</p>
            <p>What I&apos;d do now</p>
          </div>
          <ul>
            {lessons.map((l) => (
              <li key={l.first} className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-grid-major py-5 md:grid-cols-[10rem_1fr_1fr_1fr]">
                <p className="text-[15px] text-graphite-soft">{l.project}</p>
                <p className="text-graphite"><span className="font-semibold md:hidden">First: </span>{l.first}</p>
                <p className="text-graphite"><span className="font-semibold md:hidden">Then: </span>{l.then}</p>
                <p className="pen text-[19px] leading-[25px]"><span className="font-sans text-[17px] font-semibold text-graphite md:hidden">Now: </span>{l.now}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
