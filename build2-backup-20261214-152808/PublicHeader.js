"use client";

import { useState } from "react";
import Link from "next/link";

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="publicHeader">
      <div className="publicNavShell">
        <Link className="publicBrand" href="/" aria-label="Business Core home" onClick={close}>
          <span className="publicBrandMark" aria-hidden="true"><i/><i/><i/><i/></span>
          <span>Business Core</span>
          <b>Preview</b>
        </Link>

        <button className="publicMenuButton" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>
          <span/><span/><span/>
        </button>

        <nav className={open ? "publicNav open" : "publicNav"} aria-label="Public navigation">
          <a href="#features" onClick={close}>Features</a>
          <a href="#workflow" onClick={close}>How it works</a>
          <a href="#modules" onClick={close}>Modules</a>
          <a href="#pricing" onClick={close}>Pricing</a>
        </nav>

        <div className={open ? "publicActions open" : "publicActions"}>
          <Link className="publicSignIn" href="/workspace" onClick={close}>Sign in</Link>
          <Link className="publicPrimaryButton small" href="/workspace" onClick={close}>Get started</Link>
        </div>
      </div>
    </header>
  );
}
