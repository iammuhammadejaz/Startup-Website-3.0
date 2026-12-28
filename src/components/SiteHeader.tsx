"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HomeLink } from "@/components/HomeLink";
import { aboutPath, contactPath, mockupPath } from "@/lib/site";

type Item = { menu: string; path: string };

export function SiteHeader({ patches, artwork, current }: { patches: Item[]; artwork: Item[]; current?: string }) {
  // The homepage and the service pages have their own questions. Other pages link to the homepage's.
  const hasFaq = !current || [...patches, ...artwork].some((p) => p.path === current);
  const [open, setOpen] = useState(false);
  const [list, setList] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Mouse users open the services list by pointing at it. Touch and keyboard use the button. */
  const canHover = () => matchMedia("(hover: hover) and (min-width: 1001px)").matches;
  const hover = (over: boolean) => {
    clearTimeout(leaving.current);
    if (!canHover()) return;
    if (over) setList(true);
    else leaving.current = setTimeout(() => setList(false), 180);
  };
  const close = () => { setOpen(false); setList(false); };

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) close(); };
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("pointerdown", away); clearTimeout(leaving.current); };
  }, []);

  const group = (title: string, items: Item[]) => (
    <div>
      <b>{title}</b>
      <ul>{items.map((p) => <li key={p.path}><Link href={p.path} onClick={close} aria-current={p.path === current ? "page" : undefined}>{p.menu}</Link></li>)}</ul>
    </div>
  );

  return (
    <header className="top" ref={bar} onKeyDown={(e) => e.key === "Escape" && close()}>
      <HomeLink aria-label="Patch Makers home" onClick={close}>
        <Image src="/logo.png" alt="Patch Makers" width={517} height={306} loading="eager" fetchPriority="low" />
      </HomeLink>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav" aria-label="Main" data-open={open}>
        <HomeLink onClick={close}>Home</HomeLink>
        <div className="has-mega" onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
        <button className="drop" aria-expanded={list} aria-controls="all-services"
          onClick={(e) => setList(e.detail && canHover() ? true : !list)}><span>Services</span></button>
        <div className="mega" id="all-services" data-open={list}>
          {group("Patches and transfers", patches)}
          {group("Artwork services", artwork)}
        </div>
        </div>
        <Link href="/our-work" onClick={close} aria-current={current === "/our-work" ? "page" : undefined}>See our work</Link>
        <Link href={mockupPath} onClick={close} aria-current={current === mockupPath ? "page" : undefined}>Mockup studio</Link>
        <Link href={aboutPath} onClick={close} aria-current={current === aboutPath ? "page" : undefined}>About us</Link>
        {hasFaq ? <a href="#faq" onClick={close}>FAQ</a> : <Link href="/#faq" onClick={close}>FAQ</Link>}
        <Link href={contactPath} onClick={close} aria-current={current === contactPath ? "page" : undefined}>Contact us</Link>
      </nav>
      <a className="btn" href="#quote" onClick={close}>Get a quote</a>
    </header>
  );
}
