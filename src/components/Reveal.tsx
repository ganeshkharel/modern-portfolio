"use client";
import { useEffect, useRef, type ReactNode } from "react";
export function Reveal({children}: {children: ReactNode}) {
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => {
  const el = ref.current;
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {if(entries[0].isIntersecting) {el.classList.remove("reveal-pending"); observer.disconnect();}}, {threshold: 0.06});
  if(el.getBoundingClientRect().top > innerHeight) el.classList.add("reveal-pending");
  observer.observe(el); return () => observer.disconnect();
 }, []);
 return <div ref={ref} className="reveal">{children}</div>;
}
