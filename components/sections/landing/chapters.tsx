import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { CHAPTERS } from "./data";

export function LandingChapters() {
  return (
    <section id="chapters" className="directory">
      <div className="wrap">
        <div className="directory-title">
          <h2>Chapters &amp; affinity group</h2>
          <p>
            Explore the three technical societies and Women in Engineering at
            Uva Wellassa University.
          </p>
          <Image
            className="directory-photo"
            src="/photos/liquid-crystal.jpg"
            alt="Liquid crystals under magnification"
            width={960}
            height={720}
            sizes="(max-width:960px) 90vw, 36vw"
          />
        </div>
        <ul className="chapter-grid">
          {CHAPTERS.map(({ href, title, description, logo }) => (
            <li key={href}>
              <Link href={href}>
                <Image
                  {...logo}
                  alt=""
                  sizes="(max-width: 760px) 55vw, 200px"
                />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
