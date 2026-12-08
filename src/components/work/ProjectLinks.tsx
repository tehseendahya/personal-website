import Image from "next/image";
import Link from "next/link";

// Demos, live sites and code are what visitors came for, so links are typed and ordered:
// something to watch or use first, then the write-up, then the code.

export type ProjectLink = { label: string; href: string };
type LinkKind = "demo" | "live" | "case" | "code" | "doc";

const kindOf = (l: ProjectLink): LinkKind => {
  const s = l.label.toLowerCase();
  if (/demo|video|pitch|walkthrough/.test(s)) return "demo";
  if (s === "live") return "live";
  if (s.startsWith("case study")) return "case";
  if (s === "code") return "code";
  return "doc";
};

const order: LinkKind[] = ["demo", "live", "case", "code", "doc"];

const text = (l: ProjectLink, k: LinkKind) =>
  ({
    demo: l.label === "Demo" ? "Watch demo" : `Watch ${l.label.toLowerCase()}`,
    live: "Try it live",
    case: "Case study",
    code: "Code",
    doc: l.label,
  })[k];

const Icon = ({ kind }: { kind: LinkKind }) => {
  if (kind === "demo")
    return (
      <svg aria-hidden="true" viewBox="0 0 12 12" className="h-[11px] w-[11px] fill-current">
        <path d="M2 1.2v9.6L10.5 6z" />
      </svg>
    );
  if (kind === "live")
    return (
      <span aria-hidden="true" className="relative inline-flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
    );
  return null;
};

const Arrow = ({ external }: { external: boolean }) => (
  <span aria-hidden="true" className="transition-transform group-hover/btn:translate-x-0.5">
    {external ? "↗" : "→"}
  </span>
);

// ---- Video thumbnails: people click pictures of a product far more than text links ----

// Loom doesn't put the thumbnail at a guessable URL, so known ones are listed (from Loom's oEmbed).
const loomThumbs: Record<string, string> = {
  "6ac44bc0f1f648fda3526a186f33fb4f":
    "https://cdn.loom.com/sessions/thumbnails/6ac44bc0f1f648fda3526a186f33fb4f-62f32f9de6e5e41f.jpg",
};

// YouTube's default frame is sometimes a blank moment; these use a better auto-captured frame.
const youtubeFrame: Record<string, string> = {
  "LLPPpxk0-ZA": "hq3", // Ember: the default is an empty white screen
};

const youtubeId = (href: string) =>
  href.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/)([\w-]{11})/)?.[1];

export function videoOf(links: ProjectLink[] = []) {
  for (const l of sortLinks(links)) {
    if (kindOf(l) !== "demo") continue;
    const yt = youtubeId(l.href);
    if (yt) return { href: l.href, label: l.label, thumb: `https://i.ytimg.com/vi/${yt}/${youtubeFrame[yt] ?? "hqdefault"}.jpg` };
    const loom = l.href.match(/loom\.com\/share\/(\w+)/)?.[1];
    if (loom && loomThumbs[loom]) return { href: l.href, label: l.label, thumb: loomThumbs[loom] };
  }
  return undefined;
}

/** A clickable 16:9 thumbnail with a play button. */
export function VideoThumb({ video, title, size = "lg" }: { video: NonNullable<ReturnType<typeof videoOf>>; title: string; size?: "lg" | "sm" }) {
  const play = size === "lg" ? "h-14 w-14" : "h-9 w-9";
  return (
    <a
      href={video.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch the ${title} ${video.label.toLowerCase()} on ${video.href.includes("loom") ? "Loom" : "YouTube"}`}
      className="group/thumb relative block aspect-video overflow-hidden rounded-[3px] bg-graphite"
    >
      <Image
        src={video.thumb}
        alt=""
        fill
        sizes={size === "lg" ? "(min-width: 1024px) 280px, (min-width: 768px) 50vw, 100vw" : "192px"}
        className="object-cover transition-transform duration-300 group-hover/thumb:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-graphite/10 transition-colors group-hover/thumb:bg-graphite/0" />
      <span
        className={`absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ballpoint text-white shadow-lg transition-transform group-hover/thumb:scale-110 ${play}`}
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`fill-current ${size === "lg" ? "ml-1 h-5 w-5" : "ml-0.5 h-3.5 w-3.5"}`}>
          <path d="M2 1.2v9.6L10.5 6z" />
        </svg>
      </span>
    </a>
  );
}

export const sortLinks = (links: ProjectLink[]) =>
  [...links].sort((a, b) => order.indexOf(kindOf(a)) - order.indexOf(kindOf(b)));

/** Big buttons for cards: the first link is the primary action. */
export function LinkButtons({ links, size = "lg", emphasize = size === "lg" }: { links: ProjectLink[]; size?: "lg" | "sm"; emphasize?: boolean }) {
  const sorted = sortLinks(links);
  const pad = size === "lg" ? "px-3.5 py-2 text-[15px]" : "px-2.5 py-1 text-[14px]";
  return (
    <div className="flex flex-wrap gap-2">
      {sorted.map((l, i) => {
        const k = kindOf(l);
        const external = !l.href.startsWith("/");
        const primary = i === 0 && emphasize;
        const cls = `group/btn inline-flex items-center gap-1.5 rounded-[4px] border-[1.5px] font-semibold leading-none transition-colors ${pad} ${
          primary
            ? "border-ballpoint bg-ballpoint text-white hover:bg-[#21369e] hover:border-[#21369e]"
            : "border-ballpoint/45 bg-sheet text-ballpoint hover:border-ballpoint hover:bg-[#e6eafb]"
        }`;
        const inner = (
          <>
            <Icon kind={k} />
            {text(l, k)}
            <Arrow external={external} />
          </>
        );
        return external ? (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
            {inner}
          </a>
        ) : (
          <Link key={l.href} href={l.href} className={cls}>
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
