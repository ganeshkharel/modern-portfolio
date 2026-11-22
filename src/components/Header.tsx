"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
const links = [["Home", "#top"], ["Work", "#projects"], ["About", "#about"], ["Contact", "#contact"]];
export function Header() {
 const [open, setOpen] = useState(false);
 return <header className="site-header"><a href="#top" className="monogram" aria-label="Home">GK<span>®</span></a>
 <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
 <div className="header-actions"><a className="button primary hire-button" href="#contact">Hire Me ↗</a><button className="icon-button menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
 {open && <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" onKeyDown={e => {if(e.key === "Escape") setOpen(false);}}>{links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}</header>;
}
