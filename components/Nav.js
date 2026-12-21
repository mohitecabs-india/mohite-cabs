"use client";
import { useState } from "react";
import { TEL } from "../lib/config";

const LINKS = [["Home", "/"], ["Fleet", "/#fleet"], ["Fares", "/#fares"], ["One-Way", "/one-way-cab"], ["Local", "/local-taxi"], ["Tours", "/tours"], ["Gallery", "/#gallery"], ["Contact", "/#enquiry"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="top">
      <div className="top-in">
        <a className="logo" href="/" onClick={close}><img src="/img/logo.webp" alt="Mohite Tours & Travels logo" width="42" height="42" /><span>Mohite<b>Tours &amp; Travels</b></span></a>
        <nav className={open ? "open" : ""} aria-label="Main">
          {LINKS.map(([t, h]) => <a key={t} href={h} onClick={close}>{t}</a>)}
        </nav>
        <a className="hcall" href={TEL}>&#128222; <span>84595 50087</span></a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  );
}
