"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Clapperboard, Film, Image, PenTool, Scan } from "lucide-react";
import { whatsappHref } from "@/data/contact";
const services = [
  { name: "Poster Design", description: "Bold, print-ready visuals", icon: Image, href: "#posters", tilt: -6 },
  { name: "Motion Design", description: "Graphics that move", icon: Film, href: "#motion", tilt: 3 },
  { name: "VIDEO EDITING", description: "Reels, shorts and long-form", icon: Clapperboard, href: "#videos", tilt: 0 },
  { name: "Thumbnail Design", description: "Made to get the click", icon: Scan, href: "#youtube-thumbnails", tilt: -3 },
  { name: "Logo & Branding", description: "Identity with character", icon: PenTool, href: "#logos", tilt: 5 }
];
export function Hero() {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = row.current;
    if (el && matchMedia("(max-width: 760px)").matches) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);
  return <section id="top" className="hero-section">
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}><defs><linearGradient id="service-icon-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#77716c" /><stop offset="45%" stopColor="#39332e" /><stop offset="100%" stopColor="#080604" /></linearGradient></defs></svg>
    <div className="mesh" aria-hidden="true" /><div className="grain" aria-hidden="true" />
    <div className="hero-copy">
      <h1><span>Crafted to look <em>good.</em></span><span>Built to <em>work.</em></span></h1>
      <p className="hero-tagline">Video, motion and design for brands and creators<br className="desktop-break" /> who want to be taken seriously.</p>
      <div className="hero-actions"><a href="#projects" className="button primary">See My Work <ArrowDown size={16} /></a><a href={whatsappHref} className="button button-outline" target="_blank" rel="noreferrer">WhatsApp Me <ArrowUpRight size={16} /></a></div>
    </div>
    <div className="service-label">Pick a service ↓</div>
    <div className="clothesline">
      <svg className="rope" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 12 Q720 210 1460 12" /></svg>
      <div className="service-row" ref={row} aria-label="Creative services">
        {services.map((service, index) => { const Icon = service.icon; return <div className={`service-slot slot-${index}`} key={service.name} style={{ "--tilt": `${service.tilt}deg`, "--delay": `${-index * 1.4}s` } as CSSProperties}>
          <a href={service.href} className={`hanging-card ${index === 2 ? "featured-service" : ""}`}><span className="paperclip" aria-hidden="true" /><span className="service-index">0{index + 1}</span><Icon className="service-icon" size={40} strokeWidth={1.25} /><strong>{service.name}</strong><small>{service.description}</small><ArrowUpRight className="service-arrow" size={16} /></a>
        </div>; })}
      </div>
    </div>
  </section>;
}
