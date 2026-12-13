"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type SiteNavItem = {
  label: string;
  href: string;
};

export type SiteNavSection = {
  label: string;
  items: SiteNavItem[];
};

type SiteHeaderProps = {
  sections: SiteNavSection[];
  isReader: boolean;
  isAdmin: boolean;
};

function isActivePath(pathname: string | null, href: string) {
  return Boolean(pathname && (pathname === href || (href !== "/" && pathname.startsWith(href + "/"))));
}

export default function SiteHeader({ sections, isReader, isAdmin }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const accountHref = isAdmin ? "/founder/portal" : "/account";
  const accountLabel = isAdmin ? "Publisher workspace" : isReader ? "Reader account" : "Reader sign in";

  return (
    <header
      className={"site-header" + (isReader ? " reader-mode-header" : "")}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setMenuOpen(false);
        event.currentTarget.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((group) => {
          group.open = false;
        });
        event.currentTarget.querySelector<HTMLButtonElement>(".site-menu-toggle")?.focus();
      }}
    >
      <Link
        className="site-brand"
        href={isReader ? "/issues" : "/"}
        aria-label="ORBIT & ORIGIN home"
        onClick={closeMenu}
      >
        <Image src="/images/orbit-origin-mark.webp" alt="" width={44} height={44} priority />
        <span className="wordmark">ORBIT <span>&amp;</span> ORIGIN</span>
      </Link>

      <button
        className={"site-menu-toggle" + (menuOpen ? " is-open" : "")}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        className={"site-navigation" + (menuOpen ? " is-open" : "")}
        id="site-navigation"
        aria-label="Main navigation"
      >
        {sections.map((section) => {
          const activeItem = section.items.find((item) => isActivePath(pathname, item.href));
          if (section.items.length === 1) {
            const item = section.items[0];
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                className={"site-nav-single" + (active ? " is-active" : "")}
                href={item.href}
                key={item.href}
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          }

          return (
            <details className={"site-nav-group" + (activeItem ? " is-active" : "")} key={section.label}>
              <summary>
                <span>{section.label}</span>
                <span className="site-nav-current">{activeItem?.label}</span>
              </summary>
              <div className="site-nav-menu" role="group" aria-label={section.label + " links"}>
                {section.items.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <Link
                      href={item.href}
                      key={item.href}
                      aria-current={active ? "page" : undefined}
                      className={active ? "is-active" : ""}
                      onClick={(event) => {
                        closeMenu();
                        const group = event.currentTarget.closest("details");
                        if (group) group.open = false;
                      }}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>
            </details>
          );
        })}
      </nav>

      <div className="header-actions">
        <Link className="reader-link" href={accountHref} onClick={closeMenu}>
          {accountLabel}
        </Link>
        {!isReader && (
          <Link className="subscribe-link" href="/subscribe" onClick={closeMenu}>
            Subscribe <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </header>
  );
}
