import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { CHAPTERS } from "./data";

export type FooterIdentity = {
  readonly name: string;
  readonly wordmark: string;
  readonly brand: string;
};

const footerGroups = [
  {
    label: "Technical chapters",
    links: CHAPTERS.filter(({ tag }) => tag !== "AFFINITY GROUP"),
  },
  {
    label: "Affinity group",
    links: CHAPTERS.filter(({ tag }) => tag === "AFFINITY GROUP"),
  },
];

const layerDepth = 45;
const ridgeCount = 18;

/** Stack impressions of one line of type, with the lower copies cropped at the page edge. */
function FooterWordmark({ text }: { text: string }) {
  return (
    <svg
      aria-hidden="true"
      className="footer-type"
      viewBox="0 0 800 240"
      preserveAspectRatio="none"
    >
      <defs>
        <text
          id="footer-letters"
          x="400"
          y="110"
          textAnchor="middle"
          textLength="794"
          lengthAdjust="spacingAndGlyphs"
          fontSize="146"
          letterSpacing="-5"
          fontWeight="450"
        >
          {text}
        </text>
        <filter id="footer-shadow" x="-5%" y="-15%" width="110%" height="145%">
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="2.6"
            floodColor="currentColor"
            floodOpacity="0.68"
          />
        </filter>
        <g id="footer-layer">
          {Array.from({ length: ridgeCount }, (_, index) => (
            <use
              key={index}
              href="#footer-letters"
              y={layerDepth * (1 - index / ridgeCount)}
              className="footer-ridge"
            />
          ))}
          <g filter="url(#footer-shadow)">
            <use href="#footer-letters" y="3" fill="currentColor" />
            <use href="#footer-letters" className="footer-face" />
          </g>
        </g>
      </defs>
      {[4, 3, 2, 1, 0].map((offset) => (
        <use key={offset * layerDepth} href="#footer-layer" y={offset * layerDepth} />
      ))}
    </svg>
  );
}

export function LandingFooter({
  identity,
  children,
}: {
  identity?: FooterIdentity;
  children?: ReactNode;
}) {
  return (
    <footer className="closing">
      {children && <div className="wrap">{children}</div>}
      <div
        id="footer"
        data-land="footer"
        className="site-footer"
        style={{ "--footer-brand": identity?.brand ?? "#00629B" } as CSSProperties}
      >
        <div className="wrap">
          <div className="footer-content">
            <div>
              <p className="footer-title">{identity?.name ?? "IEEE Student Branch"}</p>
              <address>
                Uva Wellassa University
                <br />
                Passara Road, Badulla, Sri Lanka
              </address>
              <Link href="/events" className="footer-events">
                Events <ArrowRight aria-hidden />
              </Link>
            </div>
            <nav aria-label="Chapters and affinity group">
              {footerGroups.map(({ label, links }) => (
                <div key={label}>
                  <p>{label}</p>
                  {links.map(({ href, title }) => (
                    <Link key={href} href={href}>
                      {title}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>
          <div className="footer-credit">© 2026 IEEE UWU</div>
        </div>
        <FooterWordmark text={identity?.wordmark ?? "IEEEUWU"} />
      </div>
    </footer>
  );
}
