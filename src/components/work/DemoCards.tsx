import { archive } from "@/content/work";
import { LinkButtons, VideoThumb, videoOf } from "@/components/work/ProjectLinks";

// Video-first cards. /projects shows the four product demos; the homepage swaps in the two winning
// pitches. A pitch card leads with its result (`spotlight.outcome`) so it never reads as a product.

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const demoTitles = ["Rabbithole", "Ember", "LinkedIn Mentor", "Daylee"];
// Homepage highlight reel: builds first, then the pitches that won.
export const homeTitles = ["Rabbithole", "Ember", "BenchSci case competition", "Photonix"];

export default function DemoCards({ titles = demoTitles, withIds = false }: { titles?: string[]; withIds?: boolean }) {
  const items = titles.map((t) => archive.find((a) => a.title === t)!);
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((a) => {
        const links = a.links ?? [];
        const video = videoOf(links);
        return (
          <li
            key={a.title}
            id={withIds ? slugify(a.title) : undefined}
            className="sheet flex scroll-mt-24 flex-col p-4 target:outline-2 target:outline-ballpoint"
          >
            {video && <VideoThumb video={video} title={a.title} />}
            {a.spotlight && <p className="pen mt-4 text-[18px] leading-[22px]">{a.spotlight.outcome}</p>}
            <p className={`${a.spotlight ? "mt-1" : "mt-4"} text-[14px] text-graphite-soft`}>
              {a.year} · {a.kind}
            </p>
            <h3 className="lettering mt-0.5 text-[28px] leading-[34px] text-graphite">{a.title}</h3>
            <p className="mt-2 text-[16px] leading-[24px] text-graphite">{a.note}</p>
            <div className="mt-auto pt-4">
              <LinkButtons links={links} size="sm" emphasize />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
