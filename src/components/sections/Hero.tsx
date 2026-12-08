import Image from "next/image";
import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import { site } from "@/content/site";

const elsewhere = [
  { name: "GitHub", href: site.links.github },
  { name: "LinkedIn", href: site.links.linkedin },
  { name: "Substack", href: site.links.substack },
];

const Hero = () => (
  <section className="mx-auto max-w-6xl px-4 pt-20 pb-20 sm:px-6">
    <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-6">
      <div className="lg:col-span-8">
        <h1 className="lettering text-[48px] leading-[56px] text-graphite sm:text-[64px] sm:leading-[72px]">
          Hey, I&apos;m Tehseen.
        </h1>
        <p className="mt-6 max-w-[40ch] text-[22px] leading-[32px] text-graphite sm:text-[24px] sm:leading-[36px]">
          I study electrical and computer engineering at Duke, build software for messy real-world
          problems, and go down a lot of rabbit holes about how the world actually runs.
        </p>
        <p className="mt-5 max-w-[48ch] text-[18px] leading-[28px] text-graphite-soft">
          Most recently: AI receptionist agents for eight autism clinics, and a summer at Palantir
          building document and procurement AI.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/projects#built"
            className="group inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-ballpoint bg-ballpoint px-4 py-2.5 text-[16px] font-semibold leading-none text-white transition-colors hover:border-[#21369e] hover:bg-[#21369e]"
          >
            <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 fill-current">
              <path d="M2 1.2v9.6L10.5 6z" />
            </svg>
            Watch the demos
          </Link>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-ballpoint/45 bg-sheet px-4 py-2.5 text-[16px] font-semibold leading-none text-ballpoint transition-colors hover:border-ballpoint hover:bg-[#e6eafb]"
          >
            See all projects <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-ballpoint/45 bg-sheet px-4 py-2.5 text-[16px] font-semibold leading-none text-ballpoint transition-colors hover:border-ballpoint hover:bg-[#e6eafb]"
          >
            More about me <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
        <div className="mt-8">
          <CopyEmail />
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {elsewhere.map((link) => (
              <li key={link.name}>
                <Link href={link.href} target="_blank" rel="noopener noreferrer" className="ink-link">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figure className="print self-start justify-self-center w-[15rem] sm:w-[17rem] lg:col-span-4 lg:mt-2 lg:justify-self-end">
        <Image
          src="/images/me/tehseen-mic.jpg"
          alt="Tehseen speaking into a microphone on a panel"
          width={421}
          height={333}
          priority
          sizes="(min-width: 640px) 17rem, 15rem"
          className="block h-auto w-full"
        />
      </figure>
    </div>

  </section>
);

export default Hero;
