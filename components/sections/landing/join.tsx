import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";

export function LandingJoin() {
  return (
    <section id="join">
      <div>
        <h2>Join IEEE at UWU</h2>
        <p>
          Become a student member for access to IEEE events, resources and a
          global community of engineers.
        </p>
        <a
          className="action"
          href="https://www.ieee.org/membership/join"
          target="_blank"
          rel="noreferrer"
        >
          Join IEEE <ArrowUpRight weight="bold" />
        </a>
      </div>
      <Image
        className="join-image"
        alt="Industrial controls on a training bench"
        src="/photos/control-panel.jpg"
        width={1600}
        height={1065}
        sizes="(max-width:760px) 90vw, 45vw"
      />
    </section>
  );
}
