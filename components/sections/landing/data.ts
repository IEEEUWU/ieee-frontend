/**
 * Landing page content.
 *
 * Every string, link and count here is transcribed from the source design:
 * this file exists so the section components stay layout-only and the copy
 * stays auditable in one place.
 */
import {
  Envelope,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { BodMember } from "@/lib/srs-data";

/**
 * Primary navigation. Hrefs are root-absolute so the shared nav works from
 * any route: on the homepage a same-document `/#anchor` still jumps without
 * a reload, and from `/events` it returns to the homepage section.
 */
export const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#chapters", label: "Chapters" },
  { href: "/#events", label: "Events" },
  { href: "/#committee", label: "Committee" },
] as const;

export const STATS = [
  { value: "3", label: "Technical society chapters" },
  { value: "1", label: "Affinity group" },
  { value: "400k+", label: "IEEE members worldwide" },
  { value: "160+", label: "Countries in the network" },
] as const;

export const CHAPTERS = [
  {
    tag: "CHAPTER 01",
    href: "/cs",
    logo: { src: "/brand/chapters/uwu-cs.png", width: 936, height: 432 },
    title: "Computer Society",
    description:
      "Software, AI, cybersecurity and cloud: hackathons, coding nights and talks with industry engineers.",
    dark: false,
  },
  {
    tag: "CHAPTER 02",
    href: "/ias",
    logo: { src: "/brand/chapters/uwu-ias.png", width: 2100, height: 618 },
    title: "Industry Applications Society",
    description:
      "Bridging classroom theory and industry practice through industrial visits, power systems and process engineering projects.",
    dark: false,
  },
  {
    tag: "CHAPTER 03",
    href: "/ras",
    logo: { src: "/brand/chapters/uwu-ras.png", width: 1920, height: 492 },
    title: "Robotics and Automation Society",
    description:
      "Designing, building and programming intelligent machines: from line followers to autonomous systems.",
    dark: false,
  },
  {
    tag: "AFFINITY GROUP",
    href: "/wie",
    logo: { src: "/brand/chapters/uwu-wie.png", width: 920, height: 136 },
    title: "Women in Engineering",
    description:
      "Inspiring and empowering women in STEM through mentorship, leadership programs and outreach.",
    dark: true,
  },
] as const;

/**
 * Where an event happens.
 *
 * The branch publishes all three shapes: `in-person` and `hybrid` events give
 * the room, `online` events say how to join. Nothing about the venue is
 * inferred — an event without one never reaches this file.
 */
export type EventVenue = {
  readonly mode: "online" | "in-person" | "hybrid";
  readonly place: string;
};

/**
 * The organisation running the event beside the host chapter: another
 * chartered chapter inside the hierarchy, or a body outside IEEE. The chapter
 * case resolves to its portal where one exists, so the credit links home.
 */
export type EventCollaboration = {
  readonly name: string;
  readonly kind: "chapter" | "external";
  readonly description: string;
};

/**
 * The session's presenter. The photograph is the branch's people placeholder
 * until a portrait is supplied — never a stranger's face standing in.
 */
export type EventSpeaker = {
  readonly name: string;
  readonly title: string;
  readonly photo: string;
  readonly bio: string;
};

/** One attendee's words, attributed the way the site attributes people. */
export type EventFeedback = {
  readonly quote: string;
  readonly name: string;
  readonly role: string;
};

/**
 * Milestone in an event timeline (e.g. Call for Papers, Submissions, Registrations, Event Day).
 */
export type EventMilestone = {
  readonly date: string;
  readonly title: string;
  readonly description?: string;
  readonly highlight?: boolean;
  readonly badge?: string;
  readonly status?: "completed" | "active" | "upcoming";
};

/**
 * The published programme: one entry per event that has a preview page at
 * `/events/[slug]`, addressed by `slug`.
 *
 * Each row carries the full record that page renders — identity (title,
 * description, tag, cover), the facts (date, time, venue), the partners
 * (collaboration and sponsors), and the content bands (gallery, feedbacks,
 * speaker). Cards elsewhere in the site read the shared subset through
 * `EventRecord`, so a richer row never changes their layout.
 */
export const EVENTS = [
  {
    slug: "sample-branch-event",
    day: "15",
    month: "JAN",
    title: "Sample Branch Showcase (Demo)",
    description:
      "Placeholder branch-wide showcase featuring sample project demos, overview talks, and networking sessions.",
    tag: "IEEE Student Branch",
    cover: "/photos/events/hack-night.jpg",
    time: "09:00 – 17:00",
    venue: {
      mode: "hybrid",
      place: "Sample Hall (TBA)",
    },
    collaboration: {
      name: "Sample Partner Organization (Demo)",
      kind: "external",
      description:
        "Placeholder collaboration description for a sample partner organization supporting this demonstration event.",
    },
    sponsors: [
      "Sample Sponsor A (Placeholder)",
      "Sample Partner B (Placeholder)",
    ],
    gallery: [
      "/photos/events/hack-night.jpg",
      "/photos/events/vision-code.jpg",
      "/photos/control-panel.jpg",
    ],
    speaker: {
      name: "Sample Speaker",
      title: "Guest Speaker (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder speaker biography for the sample branch showcase event. Details will be updated when an official session is announced.",
    },
    feedbacks: [
      {
        quote:
          "Placeholder quote from an earlier sample showcase session highlighting hands-on demonstrations and Q&A.",
        name: "Sample Attendee 1",
        role: "Sample Student Participant",
      },
      {
        quote:
          "Sample feedback entry demonstrating how participant testimonials appear on the event preview page.",
        name: "Sample Attendee 2",
        role: "Sample Volunteer",
      },
    ],
    timeline: [
      {
        date: "DEC 15",
        title: "Sample Registration Opens",
        description:
          "Placeholder milestone for initial participant registration opening.",
        status: "completed",
      },
      {
        date: "JAN 05",
        title: "Sample Schedule Published",
        description:
          "Placeholder milestone for releasing the demo session schedule.",
        status: "active",
      },
      {
        date: "JAN 10",
        title: "Sample Registration Closes",
        description:
          "Placeholder cutoff date for confirming attendee seats.",
        status: "upcoming",
      },
      {
        date: "JAN 15",
        title: "Sample Showcase Day",
        description:
          "Placeholder main event day with sample talks and project booths.",
        badge: "Demo Event",
        highlight: true,
        status: "upcoming",
      },
    ],
  },
  {
    slug: "sample-cs-workshop",
    day: "22",
    month: "JAN",
    title: "Sample Coding Workshop (Demo)",
    description:
      "Placeholder hands-on coding workshop covering sample software workflows, team exercises, and guided practice.",
    tag: "Computer Society",
    cover: "/photos/events/vision-code.jpg",
    time: "09:00 – 16:00",
    venue: {
      mode: "in-person",
      place: "Sample Lab (TBA)",
    },
    collaboration: {
      name: "Sample Tech Partner (Demo)",
      kind: "external",
      description:
        "Placeholder description for a sample external partner supporting this demonstration coding workshop.",
    },
    sponsors: [
      "Sample Sponsor A (Placeholder)",
      "Sample Community Partner (Placeholder)",
    ],
    gallery: [
      "/photos/events/hack-night.jpg",
      "/photos/events/vision-code.jpg",
      "/photos/control-panel.jpg",
    ],
    speaker: {
      name: "Guest Speaker (TBA)",
      title: "Sample Workshop Facilitator",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder bio for the sample coding workshop facilitator. Real presenter details are added once confirmed.",
    },
    feedbacks: [
      {
        quote:
          "Placeholder participant feedback on the sample coding exercises and guided walkthrough.",
        name: "Sample Attendee 3",
        role: "Sample Undergraduate",
      },
      {
        quote:
          "Demo testimonial noting collaborative problem solving during the sample workshop.",
        name: "Sample Attendee 4",
        role: "Sample Participant",
      },
    ],
    timeline: [
      {
        date: "JAN 02",
        title: "Sample Sign-Ups Open",
        description:
          "Placeholder milestone for opening workshop participant registration.",
        status: "completed",
      },
      {
        date: "JAN 14",
        title: "Sample Setup Guide Shared",
        description:
          "Placeholder milestone for sharing sample starter materials.",
        status: "completed",
      },
      {
        date: "JAN 22",
        title: "Sample Workshop Day",
        description:
          "Placeholder on-site coding session and demo walkthrough.",
        badge: "In-Person",
        highlight: true,
        status: "active",
      },
    ],
  },
  {
    slug: "sample-ras-lab",
    day: "05",
    month: "FEB",
    title: "Sample Robotics Lab (Demo)",
    description:
      "Placeholder practical robotics lab session exploring sample sensors, control basics, and test-track trials.",
    tag: "RAS",
    cover: "/photos/events/ros-robot.jpg",
    time: "13:00 – 17:00",
    venue: {
      mode: "in-person",
      place: "Sample Robotics Room (TBA)",
    },
    collaboration: {
      name: "Sample Partner Chapter (Demo)",
      kind: "chapter",
      description:
        "Placeholder description for a sample chapter collaboration supporting the demonstration robotics lab.",
    },
    sponsors: ["Sample Hardware Partner (Placeholder)"],
    gallery: [
      "/photos/events/ros-robot.jpg",
      "/photos/events/plc-panel.jpg",
      "/photos/robotics-arm.jpg",
    ],
    speaker: {
      name: "Sample Speaker",
      title: "Sample Robotics Mentor (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder biography for the sample robotics lab mentor. Real instructor details will replace this copy before launch.",
    },
    feedbacks: [
      {
        quote:
          "Placeholder attendee comment about testing sample hardware kits on the practice track.",
        name: "Sample Attendee 5",
        role: "Sample Lab Participant",
      },
      {
        quote:
          "Demo feedback describing how the sample lab walkthrough helped clarify basic sensor tuning.",
        name: "Sample Attendee 6",
        role: "Sample Student Member",
      },
    ],
    timeline: [
      {
        date: "JAN 18",
        title: "Sample Registration Opens",
        description:
          "Placeholder milestone for lab team sign-ups and safety notes.",
        status: "completed",
      },
      {
        date: "JAN 29",
        title: "Sample Kit Briefing",
        description:
          "Placeholder pre-lab orientation on sample components and tools.",
        status: "completed",
      },
      {
        date: "FEB 05",
        title: "Sample Lab Session",
        description:
          "Placeholder hands-on build and track testing afternoon.",
        badge: "Lab Demo",
        highlight: true,
        status: "upcoming",
      },
    ],
  },
  {
    slug: "sample-wie-session",
    day: "12",
    month: "FEB",
    title: "Sample Mentoring Session (Demo)",
    description:
      "Placeholder mentoring and career discussion session featuring sample panel talks and open Q&A.",
    tag: "WIE",
    cover: "/photos/events/cv-clinic.jpg",
    time: "16:00 – 19:00",
    venue: {
      mode: "hybrid",
      place: "Sample Auditorium (TBA)",
    },
    collaboration: {
      name: "Sample Career Unit (Demo)",
      kind: "external",
      description:
        "Placeholder collaboration text describing sample advisory support for this demonstration mentoring session.",
    },
    sponsors: ["Sample Affinity Partner (Placeholder)"],
    gallery: [
      "/photos/events/cv-clinic.jpg",
      "/photos/liquid-crystal.jpg",
      "/photos/events/hack-night.jpg",
    ],
    speaker: {
      name: "Guest Speaker (TBA)",
      title: "Sample Industry Mentor",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder speaker bio for the sample mentoring session. Confirmed speaker information will appear here once scheduled.",
    },
    feedbacks: [
      {
        quote:
          "Placeholder feedback highlighting helpful sample career tips and open Q&A discussions.",
        name: "Sample Attendee 7",
        role: "Sample Mentee",
      },
      {
        quote:
          "Demo quote illustrating student reflections after a sample mentoring roundtable.",
        name: "Sample Attendee 8",
        role: "Sample Student Participant",
      },
    ],
    timeline: [
      {
        date: "JAN 25",
        title: "Sample Applications Open",
        description:
          "Placeholder milestone for opening mentoring session RSVPs.",
        status: "completed",
      },
      {
        date: "FEB 04",
        title: "Sample Panel Preview",
        description:
          "Placeholder milestone for announcing sample discussion topics.",
        status: "completed",
      },
      {
        date: "FEB 12",
        title: "Sample Mentoring Evening",
        description:
          "Placeholder panel talk and breakout Q&A session.",
        badge: "Hybrid",
        highlight: true,
        status: "upcoming",
      },
    ],
  },
  {
    slug: "sample-ias-seminar",
    day: "19",
    month: "FEB",
    title: "Sample Automation Seminar (Demo)",
    description:
      "Placeholder technical seminar introducing sample industrial control concepts, simulations, and system architecture.",
    tag: "Industry Applications Society",
    cover: "/photos/events/plc-panel.jpg",
    time: "09:00 – 16:30",
    venue: {
      mode: "in-person",
      place: "Sample Seminar Hall (TBA)",
    },
    collaboration: {
      name: "Sample Partner Chapter (Demo)",
      kind: "chapter",
      description:
        "Placeholder collaboration description for a sample partner chapter co-hosting this demonstration seminar.",
    },
    sponsors: ["Sample Industry Partner (Placeholder)"],
    gallery: [
      "/photos/events/plc-panel.jpg",
      "/photos/control-panel.jpg",
      "/photos/liquid-crystal.jpg",
    ],
    speaker: {
      name: "Sample Speaker",
      title: "Sample Seminar Presenter (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder biography for the sample automation seminar speaker. Actual speaker details will be published later.",
    },
    feedbacks: [
      {
        quote:
          "Placeholder attendee feedback on the sample control panel walkthrough and simulation demo.",
        name: "Sample Attendee 9",
        role: "Sample Seminar Participant",
      },
    ],
    timeline: [
      {
        date: "JAN 28",
        title: "Sample Seat Booking Opens",
        description:
          "Placeholder milestone for opening seminar participant bookings.",
        status: "completed",
      },
      {
        date: "FEB 11",
        title: "Sample Agenda Released",
        description:
          "Placeholder milestone for publishing sample session topics.",
        status: "completed",
      },
      {
        date: "FEB 19",
        title: "Sample Seminar Day",
        description:
          "Placeholder technical seminar and demonstration booths.",
        badge: "Demo Seminar",
        highlight: true,
        status: "upcoming",
      },
    ],
  },
] as const;

/**
 * The branch's archive: days that have already run.
 *
 * Card-shaped only — no `slug`, because there is no preview page for an event
 * that is over, so these cards read but never link (the shared card keeps a
 * slugless record a plain article by construction). The events page shows
 * them behind its Past tab; a chapter's own demo archive stays in
 * `unit/demo-data.ts`.
 */
export const PAST_EVENTS = [
  {
    day: "10",
    month: "DEC",
    title: "Sample Past Workshop (Demo)",
    description:
      "Placeholder archive entry representing a past hands-on workshop held during an earlier term.",
    tag: "Computer Society",
    cover: "/photos/events/hack-night.jpg",
  },
  {
    day: "18",
    month: "NOV",
    title: "Sample Past Seminar (Demo)",
    description:
      "Placeholder archive entry representing a past technical seminar and Q&A session.",
    tag: "RAS",
    cover: "/photos/events/vision-code.jpg",
  },
  {
    day: "24",
    month: "OCT",
    title: "Sample Past Meetup (Demo)",
    description:
      "Placeholder archive entry representing a past student mentoring and networking meetup.",
    tag: "WIE",
    cover: "/photos/events/cv-clinic.jpg",
  },
] as const;

/**
 * One published calendar row, slug included.
 *
 * Every section that renders an event takes this shape: the cards on the
 * homepage's neighbours (`/events`, the preview route's closing grid), the
 * dated rows on the homepage, the tabbed cards on a chapter page, and the
 * preview route at `/events/[slug]`, addressed by `slug`. The demo entries in
 * `unit/demo-data.ts` carry the same fields without one, so a placeholder
 * event can never be linked to a page that does not exist.
 *
 * `registration` is the form URL and stays optional: until the branch
 * publishes one, the preview page's registration row renders its designed
 * opens-soon state instead of pointing at a form that does not exist.
 */
export type CalendarEvent = (typeof EVENTS)[number] & {
  readonly registration?: string;
  readonly timeline?: readonly EventMilestone[];
};

export type Member = {
  name: string;
  role: string;
  email: string;
  imageUrl?: string;
};

const LEADERSHIP_ROLES = new Set(["Chairperson", "Vice Chairperson"]);
const OFFICER_ROLES = new Set([
  "Secretary",
  "Assistant Secretary",
  "Treasurer",
  "Webmaster",
]);
const HEAD_ROLES = new Set([
  "Public Visibility Head",
  "Editorial Head",
  "Membership Development Head",
]);

function chunkIntoRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

/** Group BOD members into hierarchical display sections (or 2-tier fallback for archived terms). */
export function bodTermGroups(members: readonly BodMember[]) {
  const sorted = [...members].sort((a, b) => a.displayOrder - b.displayOrder);
  const toMember = (m: BodMember): Member => ({
    name: m.name,
    role: m.position,
    email: m.email,
    imageUrl: m.imageUrl,
  });
  const senior = sorted.filter((m) => m.tier === "senior").map(toMember);
  const junior = sorted.filter((m) => m.tier === "junior").map(toMember);

  const hasStructuredHierarchy =
    senior.some((m) => HEAD_ROLES.has(m.role)) &&
    senior.every(
      (m) =>
        LEADERSHIP_ROLES.has(m.role) ||
        OFFICER_ROLES.has(m.role) ||
        HEAD_ROLES.has(m.role),
    );

  const seniorGroups = hasStructuredHierarchy
    ? [
        {
          label: "LEADERSHIP",
          narrow: false,
          rows: senior
            .filter((m) => LEADERSHIP_ROLES.has(m.role))
            .map((m) => [m]),
        },
        {
          label: "EXECUTIVE OFFICERS",
          narrow: false,
          rows: [senior.filter((m) => OFFICER_ROLES.has(m.role))],
        },
        {
          label: "TEAM HEADS",
          narrow: false,
          rows: [senior.filter((m) => HEAD_ROLES.has(m.role))],
        },
      ].filter((g) => g.rows.some((r) => r.length > 0))
    : senior.length > 0
      ? [{ label: "SENIOR EXECUTIVE COMMITTEE", rows: chunkIntoRows(senior, 3) }]
      : [];

  const juniorGroups =
    junior.length > 0
      ? [
          {
            label: hasStructuredHierarchy
              ? "TEAM MEMBERS"
              : "JUNIOR COMMITTEE & ASSOCIATES",
            narrow: hasStructuredHierarchy,
            rows: hasStructuredHierarchy ? [junior] : chunkIntoRows(junior, 3),
          },
        ]
      : [];

  return { seniorGroups, juniorGroups };
}

/**
 * Committee member shorthand. The branch addresses every member at
 * `<first-name>@ieeeuwu.org`, so the email derives from the name.
 */
const member = (name: string, role: string): Member => ({
  name,
  role,
  email: `${name.split(" ")[0].toLowerCase()}@ieeeuwu.org`,
});

/**
 * The committee renders as labelled groups. Leadership holds one card per
 * row (chair, then vice chair); the last group is capped at 760px so six
 * cards wrap three-by-three instead of running the full content width.
 */
export const COMMITTEE_GROUPS: {
  label: string;
  narrow: boolean;
  rows: Member[][];
}[] = [
  {
    label: "LEADERSHIP",
    narrow: false,
    rows: [
      [member("Kavindu Dimal", "Chairperson")],
      [member("Kavindu Dimal", "Vice Chairperson")],
    ],
  },
  {
    label: "EXECUTIVE OFFICERS",
    narrow: false,
    rows: [
      [
        member("Kavindu Dimal", "Secretary"),
        member("Kavindu Dimal", "Assistant Secretary"),
        member("Kavindu Dimal", "Treasurer"),
        member("Kavindu Dimal", "Webmaster"),
      ],
    ],
  },
  {
    label: "TEAM HEADS",
    narrow: false,
    rows: [
      [
        member("Kavindu Dimal", "Media & Design Head"),
        member("Kavindu Dimal", "Publicity Head"),
        member("Kavindu Dimal", "Editorial Head"),
      ],
    ],
  },
  {
    label: "TEAM MEMBERS",
    narrow: true,
    rows: [
      [
        member("Kavindu Dimal", "Media & Design Team"),
        member("Kavindu Dimal", "Media & Design Team"),
        member("Kavindu Dimal", "Publicity Team"),
        member("Kavindu Dimal", "Publicity Team"),
        member("Kavindu Dimal", "Editorial Team"),
        member("Kavindu Dimal", "Editorial Team"),
      ],
    ],
  },
];

/** The four buttons every member card carries, in source order. */
export const MEMBER_SOCIALS: {
  name: string;
  icon: Icon;
  href: (m: Member) => string;
  label: (m: Member) => string;
}[] = [
  {
    name: "LinkedIn",
    icon: LinkedinLogo,
    href: () => "https://www.linkedin.com/",
    label: (m) => `${m.name} on LinkedIn`,
  },
  {
    name: "GitHub",
    icon: GithubLogo,
    href: () => "https://github.com/",
    label: (m) => `${m.name} on GitHub`,
  },
  {
    name: "Email",
    icon: Envelope,
    href: (m) => `mailto:${m.email}`,
    label: (m) => `Email ${m.name}`,
  },
  {
    name: "X",
    icon: XLogo,
    href: () => "https://x.com/",
    label: (m) => `${m.name} on X`,
  },
];

export const COMMITTEE_PHOTO = "/photos/committee-placeholder.jpg";
