import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteHeader, { type SiteNavSection } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";
import "./globals.css";
import "./orbit-expansion.css";

export const metadata: Metadata = {
  title: {
    default: "ORBIT & ORIGIN — Exploring the Universe",
    template: "%s | ORBIT & ORIGIN",
  },
  description: "An independent science and astronomy publication.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://orbit-and-origin-international-scie.vercel.app"),
};

const publicNavSections: SiteNavSection[] = [
  {
    label: "Read",
    items: [
      { label: "Issues", href: "/issues" },
      { label: "Special Issues", href: "/special-issues" },
    ],
  },
  {
    label: "Explore",
    items: [
      { label: "Tapestry of Worlds", href: "/departments/tapestry-of-worlds" },
      { label: "Frontier Tech", href: "/departments/frontier-tech" },
      { label: "The Universal Record", href: "/departments/universal-record" },
      { label: "Sky Explorer", href: "/sky-explorer" },
    ],
  },
  {
    label: "Science",
    items: [
      { label: "Visual Archive", href: "/gallery" },
      { label: "Science Desk", href: "/science-desk" },
      { label: "Science Observatory", href: "/observatory" },
    ],
  },
  {
    label: "About",
    items: [{ label: "About the publication", href: "/about" }],
  },
];

async function getNavigationAccess() {
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const isAdmin = Boolean(
      user &&
      user.app_metadata?.role === "admin" &&
      configuredAdminEmail &&
      user.email?.toLowerCase() === configuredAdminEmail
    );
    return { isAdmin, isReader: Boolean(user && !isAdmin) };
  } catch {
    return { isAdmin: false, isReader: false };
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, isReader } = await getNavigationAccess();
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "adarshkanojia15octchess@gmail.com";
  const navSections: SiteNavSection[] = isReader
    ? [publicNavSections[0]]
    : isAdmin
      ? [
          ...publicNavSections,
          { label: "Workspace", items: [{ label: "Founder Workspace", href: "/founder/portal" }] },
        ]
      : publicNavSections;

  return (
    <html lang="en">
      <body>
        <SiteHeader sections={navSections} isReader={isReader} isAdmin={isAdmin} />
        {children}
        <footer className={"site-footer" + (isReader ? " reader-mode-footer" : "")}>
          <div>
            <Link className="footer-brand" href={isReader ? "/issues" : "/"} aria-label="ORBIT & ORIGIN home"><Image src="/images/orbit-origin-mark.webp" alt="" width={58} height={58} /><span className="wordmark">ORBIT <span>&amp;</span> ORIGIN</span></Link>
            <p>Exploring the Universe, Understanding Our Place.</p>
            <p className="footer-book-credit">“Cosmic Neighbourhood” is inspired by <cite>Tapestry of Worlds: Beyond Solar System and Universe</cite>, written by Adarsh Kanojia (author) and Rishi K. Pal (co-author).</p>
            {!isReader && <p className="footer-contact"><a href={"mailto:" + contactEmail}>{contactEmail}</a></p>}
          </div>
          <div className="footer-links">
            {isReader ? (
              <>
                <Link href="/issues">Issue archive</Link>
                <Link href="/special-issues">Special Issues</Link>
                <Link href="/account">Reader account</Link>
                <Link href="/privacy">Privacy</Link>
              </>
            ) : (
              <>
                <Link href="/about">About</Link>
                <Link href="/gallery">Visual Archive</Link>
                <Link href="/science-desk">Science Desk</Link>
                <Link href="/special-issues">Special Issues</Link>
                <Link href="/editorial-standards">Editorial Standards</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/subscribe">Subscribe</Link>
                <Link href="/account">Reader sign in</Link>
                {isAdmin && <Link href="/founder/portal">Founder Workspace</Link>}
              </>
            )}
          </div>
          <p className="footer-hubble-credit">
            Homepage film: <a href="https://science.nasa.gov/asset/hubble/the-hubble-space-telescope-three-decades-of-discovery/" target="_blank" rel="noopener noreferrer">“The Hubble Space Telescope: Three Decades of Discovery”</a>.
            Credit: NASA, ESA, D. Player, J. DePasquale, and M. Carruthers (STScI). The homepage cut is silent.
          </p>
          <small>© 2026 Adarsh Kanojia. All rights reserved.<span>Independent science publishing. Accuracy before sensationalism.</span></small>
        </footer>
      </body>
    </html>
  );
}
