"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [["Explore", "/explore"], ["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["About", "/about"], ["Support", "/support"]];
export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <header className="publicHeader dcrPublicHeader"><div className="publicNavShell">
    <Link className="publicBrand" href="/" onClick={() => setOpen(false)}><span className="descraveLogoPlaceholder" aria-hidden="true">D</span><span>Descrave</span><b>Business Suite</b></Link>
    <button className="publicMenuButton" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="public-site-nav" onClick={() => setOpen(v => !v)}><span/><span/><span/></button>
    <nav id="public-site-nav" aria-label="Main navigation" className={`publicNav ${open ? "open" : ""}`}>
      {links.map(([label, url]) => <Link key={url} href={url} aria-current={path === url ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      <div className="dcrMobileNavActions"><Link href="/login" onClick={() => setOpen(false)}>Sign in</Link><Link href="/signup" onClick={() => setOpen(false)}>Get started →</Link></div>
    </nav>
    <div className="publicActions"><Link className="publicSignIn" href="/login">Sign in</Link><Link className="publicPrimaryButton small" href="/signup">Get started →</Link></div>
  </div></header>;
}
