import Image from "next/image";
import { ArrowRight, ArrowDown } from "@phosphor-icons/react/ssr";
import { LandingStats } from "./stats";

export function LandingHero() {
  return (
    <section className="hero" data-enter="">
      <div className="wrap">
        <div className="hero-stage hero-text">
          <div className="hero-copy">
            <h1>
              <span className="branch-label">IEEE Student Branch</span>{" "}
              Advancing
              <br />
              technology
              <br />
              <span>for humanity.</span>
            </h1>
            <p className="intro">
              Uva Wellassa University students come together for workshops,
              competitions and hands-on engineering projects.
            </p>
            <div className="hero-actions">
              <a className="action" href="#join">
                Join IEEE <ArrowRight weight="bold" />
              </a>
              <a className="action secondary" href="#chapters">
                Explore chapters <ArrowDown weight="bold" />
              </a>
            </div>
          </div>
          <div className="network" data-visual="">
            <Image
              src="/network.webp"
              alt="IEEE’s global network radiating from Sri Lanka"
              width={1400}
              height={1400}
              sizes="(max-width: 760px) 90vw, (max-width: 1440px) 45vw, 660px"
              preload
            />
          </div>
        </div>
        <LandingStats />
      </div>
    </section>
  );
}
