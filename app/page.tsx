import type { Metadata } from "next";
import { LandingNav } from "@/components/sections/landing/nav";
import { LandingHero } from "@/components/sections/landing/hero";

import { LandingChapters } from "@/components/sections/landing/chapters";
import { LandingAbout } from "@/components/sections/landing/about";
import { LandingEvents } from "@/components/sections/landing/events";
import { LandingCommittee } from "@/components/sections/landing/committee";
import { LandingJoin } from "@/components/sections/landing/join";
import { LandingFooter } from "@/components/sections/landing/footer";

const SITE_URL = "https://ieee-uwu-student-branch.vercel.app";
const TITLE = "IEEE Student Branch – Uva Wellassa University";
const DESCRIPTION =
  "IEEE Student Branch of Uva Wellassa University: chapters, affinity groups, events and membership.";
const OG_IMAGE = "/photos/robotics-arm.jpg";

export const metadata: Metadata = {
  // Absolute, so the layout's title template is bypassed on the homepage.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // A child openGraph replaces the parent's wholesale in Next's metadata
  // resolution, so every field worth keeping is restated here.
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "IEEE UWU Student Branch",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1800,
        height: 1198,
        alt: "IEEE Uva Wellassa Student Branch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <LandingNav />
      <main
        id="main"
        className="landing-page flex min-h-screen w-full flex-col items-center overflow-clip bg-[#F7F9FB] font-plex leading-[1.2] normal-nums"
      >
        <LandingHero />
        <LandingAbout />
        <LandingChapters />
        <LandingEvents />
        <LandingCommittee />
      </main>
      <LandingFooter>
        <LandingJoin />
      </LandingFooter>
    </>
  );
}
