import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import "./branch.css";
import "./committee.css";

const SITE_URL = "https://ieee-uwu-student-branch.vercel.app";
const TITLE = "IEEE Student Branch | Uva Wellassa University";
const DESCRIPTION =
  "Three technical chapters and one affinity group at Uva Wellassa University in Badulla, Sri Lanka.";

export const metadata: Metadata = {
  other: { "page-type": "service", "site-kind": "other" },
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | IEEE UWU Student Branch",
  },
  description: DESCRIPTION,
  applicationName: "IEEE UWU Student Branch",
  keywords: [
    "IEEE",
    "student branch",
    "Uva Wellassa University",
    "IEEE Sri Lanka Section",
    "engineering students",
    "Badulla",
    "Sri Lanka",
  ],
  authors: [{ name: "IEEE Uva Wellassa Student Branch" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "IEEE UWU Student Branch",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/photos/robotics-arm.jpg",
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
    images: ["/photos/robotics-arm.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/**
 * Structured data, describing the organisation rather than the page.
 *
 * Only fields that are actually true are included. A founding date, a member
 * count or a contact point that the branch has not published is left out
 * entirely rather than emitted as a placeholder, because a schema.org claim is a
 * factual assertion to a machine and a wrong one is worse than a missing one.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "IEEE Uva Wellassa Student Branch",
  url: SITE_URL,
  description: DESCRIPTION,
  parentOrganization: {
    "@type": "Organization",
    name: "IEEE Sri Lanka Section",
  },
  areaServed: {
    "@type": "Place",
    name: "Uva Wellassa University, Badulla, Sri Lanka",
  },
} as const;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-type="service" className="m-enter">
      <body>
        <script
          type="application/ld+json"
          // Static, author-controlled object literal. No user input reaches it.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
