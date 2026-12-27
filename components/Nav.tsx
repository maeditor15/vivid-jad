"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home", v: "home" },
  { href: "/portfolio", label: "Portfolio", v: "portfolio" },
  { href: "/about", label: "About", v: "about" },
  { href: "/contact", label: "Contact", v: "contact" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      <Link className="logo" href="/">
        <i></i>Vivid Jad
      </Link>
      <div className="nl" id="nl">
        {LINKS.map((l) => (
          <Link key={l.v} href={l.href} data-v={l.v} className={path === l.href ? "on" : undefined}>
            {l.label}
          </Link>
        ))}
      </div>
      <Link className="btn pri" href="/contact">
        Hire me
      </Link>
    </nav>
  );
}
