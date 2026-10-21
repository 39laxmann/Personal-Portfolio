"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

const navItems = [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Blog", href: "/blog" }, { label: "Moments", href: "/moments" }];
export function SiteHeader() {
  const pathname = usePathname();
  return <header className="site-header"><Link href="/" className="identity" aria-label="Laxman Thapa Magar, home">{siteContent.person.profileImage ? <img className="avatar" src={siteContent.person.profileImage} alt="Laxman Thapa Magar" /> : <span className="avatar avatar-initials" aria-hidden="true">{siteContent.person.initials}</span>}<span className="identity-copy"><strong>{siteContent.person.name}</strong><span>{siteContent.person.role}</span></span></Link><nav className="nav-pill" aria-label="Primary navigation">{navItems.map((item) => { const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={active ? "active" : ""}>{item.label}</Link>; })}<ThemeToggle /></nav></header>;
}
