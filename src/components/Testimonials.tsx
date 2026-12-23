"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
// Suggested wording based on project scope; pending client approval.
export const testimonials = [
  {
    "name": "Parash Bhandari",
    "role": "AzuraBooking · Nataraj IT Solution",
    "photo": "/clients/Parash Bhandari.png",
    "quote": "Ganesh brings a clear visual story to our software content. From AzuraBooking reels and SaaS motion pieces to carousels for Nataraj IT Solution, his work helps turn technical ideas into content that feels approachable and consistent with our brand."
  },
  {
    "name": "Chef Jwai",
    "role": "Food content creator",
    "photo": "/clients/Chef Jwai.png",
    "quote": "Food videos need the right rhythm, and Ganesh understands that balance. His edits give the tastings, reactions and little moments room to breathe while keeping the vlog moving. The food stays at the heart of the story, and my personality still comes through."
  },
  {
    "name": "UGEC Canada",
    "role": "Education & immigration content",
    "photo": "/clients/UGEC Canada.jpg",
    "quote": "Our talking-head videos cover information people need to follow carefully. Ganesh gives them structure with clean cuts, readable captions and supporting visuals. He also helps with infographics and visa approval designs, keeping our content visually connected across formats."
  },
  {
    "name": "Bishal Sherpa",
    "role": "Video editor · Creative collaborator",
    "photo": "/clients/bishal sherpa.png",
    "quote": "As a video editor, I want the thumbnail to carry the same care as the edit. Ganesh builds strong visual hierarchy around the main idea, with clear type and thoughtful compositions. He is my creative partner for thumbnails, with posters and carousels in the mix too."
  },
  {
    "name": "Deepak Nepal",
    "role": "Bhawanika Pvt · Interior design",
    "photo": "/clients/Deepak Nepal.png",
    "quote": "Ganesh works across several sides of my content, from Bhawanika interior project videos to personal vlogs and talking-head edits. He adapts the pacing and presentation to each piece, and also creates graphics for our printed materials and social posts. It gives the work a cohesive feel."
  }
];
export function Testimonials() {
 const viewport = useRef<HTMLDivElement>(null);
 const [paused, setPaused] = useState(false);
 useEffect(() => {
   const el = viewport.current;
   if (!el) return;
   let frame = 0;
   let previous = 0;
   const reduced = matchMedia("(prefers-reduced-motion: reduce)");
   const cycle = () => el.querySelector<HTMLElement>(".testimonial-set")?.getBoundingClientRect().width ?? 0;
   if (el.scrollLeft === 0) el.scrollLeft = cycle();
   function tick(now: number) {
     if (!el) return;
     const width = cycle();
     if (previous && !paused && !reduced.matches) el.scrollLeft += width * Math.min(now - previous, 50) / 45000;
     if (width && el.scrollLeft >= width * 2) el.scrollLeft -= width;
     else if (width && el.scrollLeft < width) el.scrollLeft += width;
     previous = now;
     frame = requestAnimationFrame(tick);
   }
   frame = requestAnimationFrame(tick);
   return () => cancelAnimationFrame(frame);
 }, [paused]);
 function move(direction: number) {const el=viewport.current; if(el) el.scrollBy({left:direction*(el.querySelector("article")?.getBoundingClientRect().width ?? el.clientWidth)+direction*24, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});}
 return <section className="section testimonials-section" aria-label="Client feedback drafts"><Reveal><div className="section-heading"><span className="eyebrow">07 / Client feedback · Drafts for approval</span><h2>Creative partnerships, <em>in their words</em></h2></div><div className="testimonial-carousel continuous"><div className="testimonial-viewport" ref={viewport}><div className="testimonial-track">{[0,1,2].map(copy => <div className="testimonial-set" key={copy} aria-hidden={copy !== 1 ? true : undefined}>{testimonials.map((item,index) => <article className="testimonial-card" key={index}><span className="feedback-draft">Suggested feedback · Awaiting approval</span><span className="quote-mark" aria-hidden="true">“</span><p>{item.quote}</p><div className="client"><span className={`avatar ${item.name === "Chef Jwai" ? "avatar-chef" : ""}`}><img src={item.photo} alt={item.name} loading="lazy" /></span><div><strong>{item.name}</strong><small>{item.role}</small></div></div></article>)}</div>)}</div></div></div><div className="carousel-controls"><button className="icon-button" onClick={() => {move(-1);}} aria-label="Previous testimonial"><ArrowLeft size={18}/></button><button className="icon-button pause-carousel" onClick={() => {setPaused(!paused);}} aria-label={paused ? "Play testimonials" : "Pause testimonials"}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button><button className="icon-button" onClick={() => {move(1);}} aria-label="Next testimonial"><ArrowRight size={18}/></button></div></Reveal></section>;
}
