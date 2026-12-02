/**
 * IEEE UWU Student Branch — Centralized SRS v1.1 Data Layer & State Store
 *
 * Fully typed, hardcoded pre-seeded database embodying the complete
 * Software Requirements Specification (v1.1) for all 5 units:
 * SB, IAS, CS, RAS, and WIE.
 */

export type SocietyId = "sb" | "ias" | "cs" | "ras" | "wie";

export type UnitType = "branch" | "chapter" | "affinity_group";

export type Advisor = {
  id: string;
  name: string;
  designation: string;
  unitId: SocietyId;
  termLabel: string;
  imageUrl: string;
  isPublic: boolean;
};

export type BodTier = "senior" | "junior";

export type BodMember = {
  id: string;
  name: string;
  position: string;
  tier: BodTier;
  displayOrder: number;
  imageUrl: string;
  email: string;
  bio?: string;
};

export type BodTerm = {
  id: string;
  unitId: SocietyId;
  termLabel: string;
  startDate: string;
  endDate: string;
  state: "current" | "past";
  isPublished: boolean;
  members: BodMember[];
};

export type OrganisationalUnit = {
  id: SocietyId;
  name: string;
  abbreviation: string;
  type: UnitType;
  parentId: SocietyId | null;
  description: string;
  areas: string[];
  publicationState: "published" | "draft" | "archived";
  portalUrl: string;
  colour: {
    brand: string;
    ink: string;
  };
  logo: { src: string; width: number; height: number } | null;
  advisors: Advisor[];
};

export type EventMode = "physical" | "virtual" | "hybrid";
export type EventState = "draft" | "published" | "cancelled" | "archived";

export type FormFieldType =
  | "text"
  | "textarea"
  | "number"
  | "email"
  | "phone"
  | "single_choice"
  | "multiple_choice"
  | "dropdown"
  | "date"
  | "heading";

export type FormField = {
  id: string;
  key: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  helperText?: string;
  isRequired: boolean;
  options?: string[];
  coreMapping?: "attendee_name" | "attendee_email" | "student_id" | "phone";
};

export type FormDefinition = {
  id: string;
  eventId: string;
  purpose: "participant" | "oc";
  title: string;
  isEnabled: boolean;
  openAt: string;
  closeAt: string;
  fields: FormField[];
};

export type SrsEvent = {
  id: string;
  slug: string;
  unitId: SocietyId;
  title: string;
  description: string;
  cover: string;
  day: string;
  month: string;
  year: string;
  time: string;
  startTime: string;
  endTime: string;
  mode: EventMode;
  venue: string;
  state: EventState;
  capacityLimit: number;
  participantForm: FormDefinition;
  ocForm: FormDefinition;
  sponsors: string[];
  speaker?: {
    name: string;
    title: string;
    bio: string;
    photo: string;
  };
};

export type EventItem = SrsEvent;
export type DynamicForm = FormDefinition;

export type Submission = {
  id: string;
  eventId: string;
  formId: string;
  purpose: "participant" | "oc";
  referenceCode: string;
  status: "valid" | "invalidated";
  submittedAt: string;
  answers: Record<string, string | string[]>;
  attendeeName: string;
  attendeeEmail: string;
  studentRegNo?: string;
  phone?: string;
  qrToken?: string;
};

// =============================================================================
// PRE-SEEDED HARDCODED DATA STORE
// =============================================================================

export const INITIAL_UNITS: OrganisationalUnit[] = [
  {
    id: "sb",
    abbreviation: "SB",
    name: "IEEE UWU Student Branch",
    type: "branch",
    parentId: null,
    portalUrl: "/",
    description:
      "The apex governing student branch at Uva Wellassa University of Sri Lanka, overseeing governance, joint events, and overarching chapter operations.",
    areas: ["Branch governance", "Public events & congresses", "Inter-chapter initiatives"],
    publicationState: "published",
    colour: { brand: "#00629B", ink: "#00629B" },
    logo: null,
    advisors: [
      {
        id: "adv-sb-1",
        name: "Prof. K. W. S. K. Wickrama",
        designation: "Branch Counselor",
        unitId: "sb",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
      {
        id: "adv-sb-2",
        name: "Dr. D. M. C. Dassanayake",
        designation: "Branch Mentor",
        unitId: "sb",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
    ],
  },
  {
    id: "cs",
    abbreviation: "CS",
    name: "IEEE Computer Society Student Branch Chapter",
    type: "chapter",
    parentId: "sb",
    portalUrl: "/cs",
    description:
      "Computing practice end-to-end: systems, machine learning, cloud networks, cybersecurity, and coding competitions.",
    areas: ["Software engineering & AI", "Systems and networks", "Competitive coding"],
    publicationState: "published",
    colour: { brand: "#E8730C", ink: "#B4530A" },
    logo: { src: "/brand/chapters/uwu-cs.png", width: 936, height: 432 },
    advisors: [
      {
        id: "adv-cs-1",
        name: "Dr. N. Wickramasinghe",
        designation: "Faculty Advisor",
        unitId: "cs",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
      {
        id: "adv-cs-2",
        name: "Prof. S. Fernando",
        designation: "Chapter Co-Advisor",
        unitId: "cs",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
    ],
  },
  {
    id: "ias",
    abbreviation: "IAS",
    name: "IEEE Industry Applications Society Student Branch Chapter",
    type: "chapter",
    parentId: "sb",
    portalUrl: "/ias",
    description:
      "Bridging academia with heavy industry: process control, PLC automation, plant logic, instrumentation, and power distribution.",
    areas: ["Process automation", "PLC & industrial control", "Energy & power systems"],
    publicationState: "published",
    colour: { brand: "#00843D", ink: "#00622E" },
    logo: { src: "/brand/chapters/uwu-ias.png", width: 2100, height: 618 },
    advisors: [
      {
        id: "adv-ias-1",
        name: "Dr. P. Jayasena",
        designation: "Faculty Advisor",
        unitId: "ias",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
      {
        id: "adv-ias-2",
        name: "Prof. T. Sirisena",
        designation: "Chapter Co-Advisor",
        unitId: "ias",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
    ],
  },
  {
    id: "ras",
    abbreviation: "RAS",
    name: "IEEE Robotics and Automation Society Student Branch Chapter",
    type: "chapter",
    parentId: "sb",
    portalUrl: "/ras",
    description:
      "Mechatronics, robot perception, and control systems: intelligent autonomous mobile robots, computer vision, and embedded controllers.",
    areas: ["Embedded systems", "Robot design & PID control", "Autonomous navigation"],
    publicationState: "published",
    colour: { brand: "#A6192E", ink: "#8C1526" },
    logo: { src: "/brand/chapters/uwu-ras.png", width: 1920, height: 492 },
    advisors: [
      {
        id: "adv-ras-1",
        name: "Dr. A. Gunawardena",
        designation: "Faculty Advisor",
        unitId: "ras",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
      {
        id: "adv-ras-2",
        name: "Prof. R. Weerasinghe",
        designation: "Chapter Co-Advisor",
        unitId: "ras",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
    ],
  },
  {
    id: "wie",
    abbreviation: "WIE",
    name: "IEEE Women in Engineering Student Branch Affinity Group",
    type: "affinity_group",
    parentId: "sb",
    portalUrl: "/wie",
    description:
      "Fostering female leadership in STEM disciplines, career mentorship pipelines, technical workshops, and school outreach programs.",
    areas: ["Women in tech leadership", "STEM outreach & mentorship", "Professional development"],
    publicationState: "published",
    colour: { brand: "#702F8A", ink: "#5C2771" },
    logo: { src: "/brand/chapters/uwu-wie.png", width: 920, height: 136 },
    advisors: [
      {
        id: "adv-wie-1",
        name: "Dr. H. M. Fernando",
        designation: "Affinity Group Advisor",
        unitId: "wie",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
      {
        id: "adv-wie-2",
        name: "Prof. L. Chandrasiri",
        designation: "Affinity Group Co-Advisor",
        unitId: "wie",
        termLabel: "2025/2026",
        imageUrl: "/photos/committee-placeholder.jpg",
        isPublic: true,
      },
    ],
  },
];

// Helper to create BOD members
function makeMember(
  id: string,
  name: string,
  position: string,
  tier: BodTier,
  order: number,
  unitPrefix?: string,
  imageUrl = "/photos/committee-placeholder.jpg",
): BodMember {
  const surname = name.split(" ").pop()?.toLowerCase() ?? "member";
  const domain = unitPrefix ? `${unitPrefix}.ieeeuwu.org` : "ieeeuwu.org";
  return {
    id,
    name,
    position,
    tier,
    displayOrder: order,
    imageUrl,
    email: `${surname}@${domain}`,
  };
}

const EXCOM_2526_ROLES: readonly { position: string; tier: BodTier }[] = [
  { position: "Chairperson", tier: "senior" },
  { position: "Vice Chairperson", tier: "senior" },
  { position: "Secretary", tier: "senior" },
  { position: "Assistant Secretary", tier: "senior" },
  { position: "Treasurer", tier: "senior" },
  { position: "Webmaster", tier: "senior" },
  { position: "Public Visibility Head", tier: "senior" },
  { position: "Editorial Head", tier: "senior" },
  { position: "Membership Development Head", tier: "senior" },
  { position: "Public Visibility Team", tier: "junior" },
  { position: "Public Visibility Team", tier: "junior" },
  { position: "Editorial Team", tier: "junior" },
  { position: "Editorial Team", tier: "junior" },
  { position: "Membership Development Team", tier: "junior" },
  { position: "Membership Development Team", tier: "junior" },
];

function buildExCom2526(unit: SocietyId, names: readonly string[]): BodMember[] {
  return names.map((name, idx) => {
    const { position, tier } = EXCOM_2526_ROLES[idx];
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return makeMember(
      `${unit}-curr-${idx + 1}`,
      name,
      position,
      tier,
      idx + 1,
      unit,
      `/photos/excom/${unit}/${slug}.webp`,
    );
  });
}

export const INITIAL_BOD_TERMS: BodTerm[] = [
  // Computer Society (CS) Terms
  {
    id: "term-cs-2025-2026",
    unitId: "cs",
    termLabel: "2025/2026",
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    state: "current",
    isPublished: true,
    members: buildExCom2526("cs", [
      "Nayana Neranjana",
      "Nilesh Theekshana Peiris",
      "Samudi Himansha",
      "Manavi Manodya Magedara",
      "Chamal Lakshan",
      "Gehan Chamika",
      "Tharaka Dananjaya",
      "Pasindu Mihikalpa",
      "Sayuru Malshan",
      "Hirusha Suhan",
      "Heshani Dasanayaka",
      "Sandaruwi Dehani Siyapathi",
      "Binushi Nayanathara",
      "Bavanuja Kamalakkannan",
      "Warnitha Sankalpa Mallika",
    ]),
  },
  {
    id: "term-cs-2024-2025",
    unitId: "cs",
    termLabel: "2024/2025",
    startDate: "2024-03-01",
    endDate: "2025-02-28",
    state: "past",
    isPublished: true,
    members: [
      makeMember("cs-past-s1", "Chathura Priyashantha", "Immediate Past Chair", "senior", 1, "cs"),
      makeMember("cs-past-s2", "Dilani Senanayake", "Vice Chairperson", "senior", 2, "cs"),
      makeMember("cs-past-s3", "Ruwan Ranasinghe", "Secretary", "senior", 3, "cs"),
      makeMember("cs-past-s4", "Ishara Madushanka", "Treasurer", "senior", 4, "cs"),
      makeMember("cs-past-j1", "H. Wickrama", "Junior Officer", "junior", 5, "cs"),
      makeMember("cs-past-j2", "D. Amarasinghe", "Junior Tech Lead", "junior", 6, "cs"),
    ],
  },
  {
    id: "term-cs-2023-2024",
    unitId: "cs",
    termLabel: "2023/2024",
    startDate: "2023-03-01",
    endDate: "2024-02-28",
    state: "past",
    isPublished: true,
    members: [
      makeMember("cs-p23-s1", "Janaka Senarath", "Chairperson", "senior", 1, "cs"),
      makeMember("cs-p23-s2", "Kasunika Perera", "Secretary", "senior", 2, "cs"),
      makeMember("cs-p23-j1", "Chathura Priyashantha", "Junior Associate", "junior", 3, "cs"),
    ],
  },

  // Main SB Terms
  {
    id: "term-sb-2025-2026",
    unitId: "sb",
    termLabel: "2025/2026",
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    state: "current",
    isPublished: true,
    members: buildExCom2526("sb", [
      "Gihan Lahiru",
      "Kavindu Dimal",
      "Dinithi Tharindya",
      "Irudini Nawoda",
      "Mohomed Nazik",
      "Sanjeewa Liyanage",
      "Pubudu Harshana",
      "Pawani Attanayake",
      "Tharul Dulkith Wijayarathna",
      "Thimira Theekshana",
      "Himal Udayanga",
      "Nethmini Dhananjana Peiris",
      "Maneesha Demini",
      "Isuru Chathuranga",
      "Tharindu Isanka Anupama",
    ]),
  },
  {
    id: "term-sb-2024-2025",
    unitId: "sb",
    termLabel: "2024/2025",
    startDate: "2024-03-01",
    endDate: "2025-02-28",
    state: "past",
    isPublished: true,
    members: [
      makeMember("sb-past-s1", "Ravindu Lakshitha", "Chairperson", "senior", 1, "sb"),
      makeMember("sb-past-s2", "Harshani Jayakody", "Secretary", "senior", 2, "sb"),
      makeMember("sb-past-j1", "Kavindu Dimal", "Junior Treasurer", "junior", 3, "sb"),
    ],
  },

  // IAS Terms
  {
    id: "term-ias-2025-2026",
    unitId: "ias",
    termLabel: "2025/2026",
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    state: "current",
    isPublished: true,
    members: buildExCom2526("ias", [
      "Nadum Nimsara",
      "Navod Teshan Yashintha",
      "Hansika Parami",
      "Malshi Navodya",
      "Naveen Madhawa",
      "Ravindu Tharusha",
      "Manula Chandupa",
      "Dinedha Ranathunga",
      "Sathruwan Swarnahansa",
      "Heshani Madhushika",
      "Dileepa Priyasad",
      "Rashmini Udari Rajapaksha",
      "Thakshila Sandeepani",
      "Omindu Sandew",
      "Sandun Saranga",
    ]),
  },

  // RAS Terms
  {
    id: "term-ras-2025-2026",
    unitId: "ras",
    termLabel: "2025/2026",
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    state: "current",
    isPublished: true,
    members: buildExCom2526("ras", [
      "Darshana Vimukthi",
      "Uditha Eranga",
      "Malmi Sahanya",
      "Chamudi Dewmini Dissanayaka",
      "Ishan Lakshitha",
      "Nusara Nuwanupul",
      "Wiswa Induranga",
      "Deshani Hansika",
      "Lakindu Thihan",
      "Tharindu Dasun",
      "Hiran Anjana",
      "Irushi Prabodhya",
      "Sachini Wijekoon",
      "Chanidu Kaushika",
      "Yasith Shamal Karalliyadda",
    ]),
  },

  // WIE Terms
  {
    id: "term-wie-2025-2026",
    unitId: "wie",
    termLabel: "2025/2026",
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    state: "current",
    isPublished: true,
    members: buildExCom2526("wie", [
      "Ishini Dissanayaka",
      "Asha Janeshwari",
      "Chamandi Chandrasiri",
      "Himaya Nethmini Wijesiri",
      "Lenmini Somaratne",
      "Naduni Jayathilake",
      "Sachini Tharushika",
      "Mathangey Shanmugalingam",
      "Ronali Ranasinghe",
      "Pamithi Wijekulathilake",
      "Dhanushka Samithanjani",
      "Sanduni Ayeshika",
      "Siluni Imadya Wijesinghe",
      "Thushara Nethmini Dasanayaka",
      "Ruwanee Thakshila Rathnayaka",
    ]),
  },
];

// Helper to create standard form fields
function createParticipantFields(eventSlug: string): FormField[] {
  return [
    {
      id: `${eventSlug}-f1`,
      key: "fullName",
      type: "text",
      label: "Full Name (as to appear on certificate)",
      placeholder: "e.g. Sample Attendee",
      isRequired: true,
      coreMapping: "attendee_name",
    },
    {
      id: `${eventSlug}-f2`,
      key: "studentRegNo",
      type: "text",
      label: "University Registration Number",
      placeholder: "e.g. UWU/CST/2X/001",
      helperText: "Unique identifier for deduplication check",
      isRequired: true,
      coreMapping: "student_id",
    },
    {
      id: `${eventSlug}-f3`,
      key: "email",
      type: "email",
      label: "Email Address",
      placeholder: "e.g. attendee@example.edu",
      isRequired: true,
      coreMapping: "attendee_email",
    },
    {
      id: `${eventSlug}-f4`,
      key: "phone",
      type: "phone",
      label: "Contact Mobile / WhatsApp Number",
      placeholder: "e.g. 0771234567",
      isRequired: true,
      coreMapping: "phone",
    },
    {
      id: `${eventSlug}-f5`,
      key: "faculty",
      type: "dropdown",
      label: "Faculty",
      isRequired: true,
      options: [
        "Faculty of Applied Sciences",
        "Faculty of Science & Technology",
        "Faculty of Technological Studies",
        "Faculty of Management Studies",
      ],
    },
    {
      id: `${eventSlug}-f6`,
      key: "trackPreference",
      type: "single_choice",
      label: "Track / Stream Preference",
      isRequired: true,
      options: ["Software / AI Stream", "Hardware & Embedded Systems", "Open Innovation"],
    },
    {
      id: `${eventSlug}-f7`,
      key: "tshirtSize",
      type: "single_choice",
      label: "T-Shirt Size",
      isRequired: false,
      options: ["S", "M", "L", "XL", "2XL"],
    },
    {
      id: `${eventSlug}-f8`,
      key: "dietaryNotes",
      type: "text",
      label: "Dietary Restrictions / Emergency Notes",
      placeholder: "e.g. Vegetarian, None",
      isRequired: false,
    },
  ];
}

function createOcFields(eventSlug: string): FormField[] {
  return [
    {
      id: `${eventSlug}-oc-f1`,
      key: "fullName",
      type: "text",
      label: "Full Name",
      placeholder: "e.g. Sample Volunteer",
      isRequired: true,
      coreMapping: "attendee_name",
    },
    {
      id: `${eventSlug}-oc-f2`,
      key: "studentRegNo",
      type: "text",
      label: "University Registration Number",
      placeholder: "e.g. UWU/SCT/2X/001",
      isRequired: true,
      coreMapping: "student_id",
    },
    {
      id: `${eventSlug}-oc-f3`,
      key: "email",
      type: "email",
      label: "Email Address",
      placeholder: "e.g. volunteer@example.edu",
      isRequired: true,
      coreMapping: "attendee_email",
    },
    {
      id: `${eventSlug}-oc-f4`,
      key: "phone",
      type: "phone",
      label: "Contact Mobile Number",
      placeholder: "e.g. 0719876543",
      isRequired: true,
      coreMapping: "phone",
    },
    {
      id: `${eventSlug}-oc-f5`,
      key: "academicYear",
      type: "dropdown",
      label: "Academic Year / Batch",
      isRequired: true,
      options: ["1st Year (Junior Volunteer)", "2nd Year", "3rd Year", "4th Year"],
    },
    {
      id: `${eventSlug}-oc-f6`,
      key: "subTeams",
      type: "dropdown",
      label: "Primary Sub-Team Preference",
      isRequired: true,
      options: [
        "Media & Graphic Design",
        "Logistics & Venue Operations",
        "Program, Agenda & Flow",
        "Publicity & Campus Outreach",
        "Webmaster & Systems Desk",
        "Finance & Sponsor Liaison",
      ],
    },
    {
      id: `${eventSlug}-oc-f7`,
      key: "priorExperience",
      type: "textarea",
      label: "Past Volunteer / Organizing Experience",
      placeholder: "Describe prior IEEE, university, or school committee work...",
      isRequired: false,
    },
    {
      id: `${eventSlug}-oc-f8`,
      key: "statement",
      type: "textarea",
      label: "Statement of Intent (Why join this event OC?)",
      placeholder: "What skills do you bring and what do you hope to accomplish?",
      isRequired: true,
    },
    {
      id: `${eventSlug}-oc-f9`,
      key: "availability",
      type: "single_choice",
      label: "Commitment Availability",
      isRequired: true,
      options: [
        "Full commitment (Preparations + Event Day)",
        "Partial commitment (Event Day only)",
        "Flexible / On-call volunteer",
      ],
    },
  ];
}

export const INITIAL_EVENTS: SrsEvent[] = [
  {
    id: "evt-demo-sb",
    slug: "sample-branch-event",
    unitId: "sb",
    title: "Sample Branch Showcase (Demo)",
    description:
      "Placeholder branch-wide showcase event for demonstration purposes. Schedule, agenda, and session details will be updated once announced.",
    cover: "/photos/events/hack-night.jpg",
    day: "15",
    month: "JAN",
    year: "2027",
    time: "09:00 – 17:00",
    startTime: "2027-01-15T09:00:00+05:30",
    endTime: "2027-01-15T17:00:00+05:30",
    mode: "hybrid",
    venue: "Sample Hall (TBA)",
    state: "published",
    capacityLimit: 300,
    sponsors: ["Sample Partner (Placeholder)"],
    speaker: {
      name: "Sample Speaker",
      title: "Guest Speaker (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder Bio — speaker profile and session abstract will be updated prior to the event.",
    },
    participantForm: {
      id: "form-part-demo-sb",
      eventId: "evt-demo-sb",
      purpose: "participant",
      title: "Sample Branch Showcase Participant Registration",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-01-14T23:59:59+05:30",
      fields: createParticipantFields("sample-branch-event"),
    },
    ocForm: {
      id: "form-oc-demo-sb",
      eventId: "evt-demo-sb",
      purpose: "oc",
      title: "Sample Branch Showcase OC Recruitment",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-01-05T23:59:59+05:30",
      fields: createOcFields("sample-branch-event"),
    },
  },
  {
    id: "evt-demo-cs",
    slug: "sample-cs-workshop",
    unitId: "cs",
    title: "Sample Coding Workshop (Demo)",
    description:
      "Placeholder hands-on coding and software session hosted by the Computer Society chapter. Agenda and tracks are for preview only.",
    cover: "/photos/events/vision-code.jpg",
    day: "22",
    month: "JAN",
    year: "2027",
    time: "09:00 – 16:00",
    startTime: "2027-01-22T09:00:00+05:30",
    endTime: "2027-01-22T16:00:00+05:30",
    mode: "physical",
    venue: "Sample Hall (TBA)",
    state: "published",
    capacityLimit: 120,
    sponsors: ["Sample Partner (Placeholder)"],
    speaker: {
      name: "Sample Speaker",
      title: "Workshop Facilitator (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder Bio — facilitator details will be published once confirmed.",
    },
    participantForm: {
      id: "form-part-demo-cs",
      eventId: "evt-demo-cs",
      purpose: "participant",
      title: "Sample Coding Workshop Participant Registration",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-01-21T23:59:59+05:30",
      fields: createParticipantFields("sample-cs-workshop"),
    },
    ocForm: {
      id: "form-oc-demo-cs",
      eventId: "evt-demo-cs",
      purpose: "oc",
      title: "Sample Coding Workshop OC Recruitment",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-01-12T23:59:59+05:30",
      fields: createOcFields("sample-cs-workshop"),
    },
  },
  {
    id: "evt-demo-ras",
    slug: "sample-ras-lab",
    unitId: "ras",
    title: "Sample Robotics Lab (Demo)",
    description:
      "Placeholder robotics and embedded systems lab session for previewing event registration and check-in workflows.",
    cover: "/photos/events/ros-robot.jpg",
    day: "05",
    month: "FEB",
    year: "2027",
    time: "13:00 – 17:00",
    startTime: "2027-02-05T13:00:00+05:30",
    endTime: "2027-02-05T17:00:00+05:30",
    mode: "physical",
    venue: "Sample Hall (TBA)",
    state: "published",
    capacityLimit: 80,
    sponsors: ["Sample Partner (Placeholder)"],
    speaker: {
      name: "Sample Speaker",
      title: "Lab Instructor (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder Bio — instructor details and lab requirements will be announced later.",
    },
    participantForm: {
      id: "form-part-demo-ras",
      eventId: "evt-demo-ras",
      purpose: "participant",
      title: "Sample Robotics Lab Participant Registration",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-02-04T23:59:59+05:30",
      fields: createParticipantFields("sample-ras-lab"),
    },
    ocForm: {
      id: "form-oc-demo-ras",
      eventId: "evt-demo-ras",
      purpose: "oc",
      title: "Sample Robotics Lab OC Recruitment",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-01-25T23:59:59+05:30",
      fields: createOcFields("sample-ras-lab"),
    },
  },
  {
    id: "evt-demo-wie",
    slug: "sample-wie-session",
    unitId: "wie",
    title: "Sample Mentoring Session (Demo)",
    description:
      "Placeholder mentoring and career discussion session hosted by WIE. Topic and panel details will be finalized later.",
    cover: "/photos/events/cv-clinic.jpg",
    day: "12",
    month: "FEB",
    year: "2027",
    time: "16:00 – 18:30",
    startTime: "2027-02-12T16:00:00+05:30",
    endTime: "2027-02-12T18:30:00+05:30",
    mode: "hybrid",
    venue: "Sample Hall (TBA)",
    state: "published",
    capacityLimit: 200,
    sponsors: ["Sample Partner (Placeholder)"],
    speaker: {
      name: "Sample Speaker",
      title: "Panelist (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder Bio — guest mentor details are placeholders for UI preview.",
    },
    participantForm: {
      id: "form-part-demo-wie",
      eventId: "evt-demo-wie",
      purpose: "participant",
      title: "Sample Mentoring Session Participant Registration",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-02-11T23:59:59+05:30",
      fields: createParticipantFields("sample-wie-session"),
    },
    ocForm: {
      id: "form-oc-demo-wie",
      eventId: "evt-demo-wie",
      purpose: "oc",
      title: "Sample Mentoring Session OC Recruitment",
      isEnabled: false, // Closed window test
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2026-11-15T23:59:59+05:30",
      fields: createOcFields("sample-wie-session"),
    },
  },
  {
    id: "evt-demo-ias",
    slug: "sample-ias-seminar",
    unitId: "ias",
    title: "Sample Automation Seminar (Demo)",
    description:
      "Placeholder technical seminar on industrial systems and automation. Session schedule and speakers are demo copy only.",
    cover: "/photos/events/plc-panel.jpg",
    day: "19",
    month: "FEB",
    year: "2027",
    time: "09:00 – 16:30",
    startTime: "2027-02-19T09:00:00+05:30",
    endTime: "2027-02-19T16:30:00+05:30",
    mode: "physical",
    venue: "Sample Hall (TBA)",
    state: "published",
    capacityLimit: 150,
    sponsors: ["Sample Partner (Placeholder)"],
    speaker: {
      name: "Sample Speaker",
      title: "Seminar Presenter (TBA)",
      photo: "/photos/committee-placeholder.jpg",
      bio: "Placeholder Bio — presenter profile and session outline will be updated before launch.",
    },
    participantForm: {
      id: "form-part-demo-ias",
      eventId: "evt-demo-ias",
      purpose: "participant",
      title: "Sample Automation Seminar Participant Registration",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-02-18T23:59:59+05:30",
      fields: createParticipantFields("sample-ias-seminar"),
    },
    ocForm: {
      id: "form-oc-demo-ias",
      eventId: "evt-demo-ias",
      purpose: "oc",
      title: "Sample Automation Seminar OC Recruitment",
      isEnabled: true,
      openAt: "2026-10-01T00:00:00+05:30",
      closeAt: "2027-02-09T23:59:59+05:30",
      fields: createOcFields("sample-ias-seminar"),
    },
  },
];

export const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: "sub-demo-0101",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-0101",
    status: "valid",
    submittedAt: "2026-11-05T14:22:10+05:30",
    attendeeName: "Sample Attendee 1",
    attendeeEmail: "attendee1@example.edu",
    studentRegNo: "UWU/DEMO/2X/001",
    phone: "0770000101",
    qrToken: "QR-DEMO-9821-SEC-A1",
    answers: {
      fullName: "Sample Attendee 1",
      studentRegNo: "UWU/DEMO/2X/001",
      email: "attendee1@example.edu",
      phone: "0770000101",
      faculty: "Faculty of Applied Sciences",
      trackPreference: "Software / AI Stream",
      tshirtSize: "M",
    },
  },
  {
    id: "sub-demo-0102",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-0102",
    status: "valid",
    submittedAt: "2026-11-06T10:15:32+05:30",
    attendeeName: "Demo Student 2",
    attendeeEmail: "student2@example.edu",
    studentRegNo: "UWU/DEMO/2X/002",
    phone: "0770000102",
    qrToken: "QR-DEMO-8812-SEC-B2",
    answers: {
      fullName: "Demo Student 2",
      studentRegNo: "UWU/DEMO/2X/002",
      email: "student2@example.edu",
      phone: "0770000102",
      faculty: "Faculty of Applied Sciences",
      trackPreference: "Software / AI Stream",
      tshirtSize: "L",
    },
  },
  {
    id: "sub-demo-0103",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-0103",
    status: "valid",
    submittedAt: "2026-11-06T11:42:01+05:30",
    attendeeName: "Sample Attendee 3",
    attendeeEmail: "attendee3@example.edu",
    studentRegNo: "UWU/DEMO/2X/003",
    phone: "0770000103",
    qrToken: "QR-DEMO-7743-SEC-C3",
    answers: {
      fullName: "Sample Attendee 3",
      studentRegNo: "UWU/DEMO/2X/003",
      email: "attendee3@example.edu",
      phone: "0770000103",
      faculty: "Faculty of Science & Technology",
      trackPreference: "Hardware & Embedded Systems",
      tshirtSize: "XL",
    },
  },
  {
    id: "sub-demo-0104",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-0104",
    status: "valid",
    submittedAt: "2026-11-07T09:12:44+05:30",
    attendeeName: "Demo Student 4",
    attendeeEmail: "student4@example.edu",
    studentRegNo: "UWU/DEMO/2X/004",
    phone: "0770000104",
    qrToken: "QR-DEMO-6625-SEC-D4",
    answers: {
      fullName: "Demo Student 4",
      studentRegNo: "UWU/DEMO/2X/004",
      email: "student4@example.edu",
      phone: "0770000104",
      faculty: "Faculty of Technological Studies",
      trackPreference: "Open Innovation",
      tshirtSize: "S",
    },
  },
  {
    id: "sub-demo-0105",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-0105",
    status: "valid",
    submittedAt: "2026-11-07T16:55:18+05:30",
    attendeeName: "Sample Attendee 5",
    attendeeEmail: "attendee5@example.edu",
    studentRegNo: "UWU/DEMO/2X/005",
    phone: "0770000105",
    qrToken: "QR-DEMO-5519-SEC-E5",
    answers: {
      fullName: "Sample Attendee 5",
      studentRegNo: "UWU/DEMO/2X/005",
      email: "attendee5@example.edu",
      phone: "0770000105",
      faculty: "Faculty of Applied Sciences",
      trackPreference: "Software / AI Stream",
      tshirtSize: "M",
    },
  },
  {
    id: "sub-demo-revoked-01",
    eventId: "evt-demo-cs",
    formId: "form-part-demo-cs",
    purpose: "participant",
    referenceCode: "REG-DEMO-REVOKED-99",
    status: "invalidated",
    submittedAt: "2026-11-07T18:00:00+05:30",
    attendeeName: "Sample Attendee 6 (Revoked Pass)",
    attendeeEmail: "attendee6@example.edu",
    studentRegNo: "UWU/DEMO/2X/099",
    phone: "0770000099",
    qrToken: "QR-DEMO-REVOKED-TEST-99",
    answers: {
      fullName: "Sample Attendee 6",
      studentRegNo: "UWU/DEMO/2X/099",
      email: "attendee6@example.edu",
      phone: "0770000099",
    },
  },
  // OC Submissions (Isolated from participant records, FR-OC-02)
  {
    id: "sub-oc-demo-501",
    eventId: "evt-demo-cs",
    formId: "form-oc-demo-cs",
    purpose: "oc",
    referenceCode: "OC-DEMO-501",
    status: "valid",
    submittedAt: "2026-10-25T11:20:00+05:30",
    attendeeName: "Demo Volunteer 1",
    attendeeEmail: "volunteer1@example.edu",
    studentRegNo: "UWU/DEMO/2X/101",
    phone: "0770000501",
    answers: {
      fullName: "Demo Volunteer 1",
      studentRegNo: "UWU/DEMO/2X/101",
      email: "volunteer1@example.edu",
      phone: "0770000501",
      academicYear: "2nd Year",
      subTeams: "Media & Graphic Design",
      statement: "Sample volunteer statement for OC application preview.",
      availability: "Full commitment (Preparations + Event Day)",
    },
  },
  {
    id: "sub-oc-demo-502",
    eventId: "evt-demo-cs",
    formId: "form-oc-demo-cs",
    purpose: "oc",
    referenceCode: "OC-DEMO-502",
    status: "valid",
    submittedAt: "2026-10-26T15:40:12+05:30",
    attendeeName: "Demo Volunteer 2",
    attendeeEmail: "volunteer2@example.edu",
    studentRegNo: "UWU/DEMO/2X/102",
    phone: "0770000502",
    answers: {
      fullName: "Demo Volunteer 2",
      studentRegNo: "UWU/DEMO/2X/102",
      email: "volunteer2@example.edu",
      phone: "0770000502",
      academicYear: "3rd Year",
      subTeams: "Logistics & Venue Operations",
      statement: "Placeholder logistics experience note for demonstration purposes.",
      availability: "Full commitment (Preparations + Event Day)",
    },
  },
];

// =============================================================================
// CLIENT-SIDE LOCAL STORAGE STORE & HELPER FUNCTIONS
// =============================================================================

const STORAGE_KEYS = {
  SUBMISSIONS: "ieee_srs_submissions_v2",
  EVENTS: "ieee_srs_events_v2",
  UNITS: "ieee_srs_units_v1",
  TERMS: "ieee_srs_terms_v1",
};

function safeGetStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function safeSetStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or private mode
  }
}

/** Get all submissions (merging hardcoded defaults with client storage) */
export function getStoredSubmissions(): Submission[] {
  return safeGetStorage<Submission[]>(STORAGE_KEYS.SUBMISSIONS, INITIAL_SUBMISSIONS);
}

/** Save a new submission (e.g. from /events/[slug]/register or /apply-oc) */
export function saveSubmission(sub: Submission): void {
  const current = getStoredSubmissions();
  // Idempotency: prevent double submissions with same reference code (FR-REG-03, BR-08)
  if (current.some((s) => s.referenceCode === sub.referenceCode)) {
    return;
  }
  const updated = [sub, ...current];
  safeSetStorage(STORAGE_KEYS.SUBMISSIONS, updated);
}

/** Get all events */
export function getStoredEvents(): SrsEvent[] {
  return safeGetStorage<SrsEvent[]>(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
}

/** Get all units */
export function getStoredUnits(): OrganisationalUnit[] {
  return safeGetStorage<OrganisationalUnit[]>(STORAGE_KEYS.UNITS, INITIAL_UNITS);
}

/** Get BOD terms */
export function getStoredBodTerms(): BodTerm[] {
  return safeGetStorage<BodTerm[]>(STORAGE_KEYS.TERMS, INITIAL_BOD_TERMS);
}

