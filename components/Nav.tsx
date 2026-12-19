"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./Brand";
import { ThemeToggle } from "./ThemeToggle";
import { CONTACT } from "@/lib/data";

const PRIMARY: [string, string][] = [
  ["Why Space", "/why-space"],
  ["Evidence", "/evidence"],
  ["Flight Heritage", "/flight-heritage"],
  ["About", "/about"]
];

const MENU: { group: string; links: [label: string, href: string, note?: string][] }[] = [
  {
    group: "Services",
    links: [
      // ADI-Lab (/adi-lab) is hidden until its details are confirmed.
      // To restore: rename app/_adi-lab back, and re-add the link here, in Footer.tsx and in app/sitemap.ts.
      ["MagRise", "/magrise", "Ground screening · RPM"],
      ["ADI-CellVoyage", "/adi-cellvoyage", "ISS biology · Aug 2027"],
      ["CellVoyage 3D Explorer", "/adi-cellvoyage/explorer", "7 microfluidic slides · 3D"],
      ["How It Works", "/how-it-works"],
      ["Applications", "/applications"],
      ["First Mission", "/first-mission"]
    ]
  },
  {
    group: "Science",
    links: [
      ["Why Space", "/why-space"],
      ["Evidence", "/evidence"],
      ["ROI & Go/No-Go", "/roi"],
      ["References", "/references"],
      ["FAQ", "/faq"]
    ]
  },
  {
    group: "Company",
    links: [
      ["About", "/about"],
      ["Flight Heritage", "/flight-heritage", "Three suborbital flights"],
      ["Contact", "/contact"]
    ]
  }
];

function ArrowUpRight() {
  return (
    <svg className="nav-enquire-arw" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the menu, close on Escape, and move focus in and back out.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const is = (p: string) => pathname === p;
  const closedProps = open ? {} : ({ inert: "" } as Record<string, string>);

  return (
    <>
      <header className={"nav" + (scrolled ? " nav--scrolled" : "")}>
        <div className="nav-inner">
          <Brand />
          <div className="nav-right">
            <nav className="nav-links" aria-label="Primary">
              {PRIMARY.map(([label, href]) => (
                <Link key={href} className="nav-link" href={href} data-active={is(href)} aria-current={is(href) ? "page" : undefined}>
                  {label}
                </Link>
              ))}
            </nav>
            <Link className="nav-enquire" href="/contact">
              Enquire <ArrowUpRight />
            </Link>
            <ThemeToggle />
            <button
              ref={menuBtn}
              className="nav-menu"
              aria-label="Open site menu"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span>Menu</span>
              <span className="nav-menu-icon" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <div className={"menu" + (open ? " menu--open" : "")} aria-hidden={!open} {...closedProps}>
        <button className="menu-scrim" tabIndex={-1} aria-hidden="true" onClick={() => setOpen(false)} />
        <div className="menu-panel" id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="menu-top">
            <span className="menu-label">Menu</span>
            <button
              ref={closeBtn}
              className="nav-menu"
              aria-label="Close site menu"
              onClick={() => {
                setOpen(false);
                menuBtn.current?.focus();
              }}
            >
              <span>Close</span>
              <span className="nav-menu-icon nav-menu-icon--x" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
          <nav className="menu-groups" aria-label="All pages">
            {MENU.map((g, gi) => (
              <div className="menu-group" key={g.group} style={{ ["--i" as string]: gi }}>
                <p className="menu-group-h">{g.group}</p>
                <ul>
                  {g.links.map(([label, href, note]) => (
                    <li key={href}>
                      <Link className="menu-link" href={href} onClick={() => setOpen(false)} data-active={is(href)} aria-current={is(href) ? "page" : undefined}>
                        <span className="menu-link-t">{label}</span>
                        {note ? <span className="menu-link-d">{note}</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="menu-foot">
            <Link className="btn btn--primary" href="/contact" onClick={() => setOpen(false)}>Book a feasibility call</Link>
            <a className="menu-mail" href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}
