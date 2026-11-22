"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
// Replace these five samples with approved client quotes. All editable content is here.
export const testimonials = [
 {name:"[Client Name]", role:"[Role / Business]", country:"[Country]", quote:"[SAMPLE: replace with a real client quote, 2-3 sentences about the work, speed, and results.]"},
 {name:"[Client Name]", role:"[Role / Business]", country:"[Country]", quote:"[SAMPLE: replace with a real client quote, 2-3 sentences about the work, speed, and results.]"},
 {name:"[Client Name]", role:"[Role / Business]", country:"[Country]", quote:"[SAMPLE: replace with a real client quote, 2-3 sentences about the work, speed, and results.]"},
 {name:"[Client Name]", role:"[Role / Business]", country:"[Country]", quote:"[SAMPLE: replace with a real client quote, 2-3 sentences about the work, speed, and results.]"},
 {name:"[Client Name]", role:"[Role / Business]", country:"[Country]", quote:"[SAMPLE: replace with a real client quote, 2-3 sentences about the work, speed, and results.]"}
];
export function Testimonials() {
 const viewport = useRef<HTMLDivElement>(null);
 const [paused, setPaused] = useState(false);
 const [touched, setTouched] = useState(false);
 function move(direction: number) {const el=viewport.current; if(el) el.scrollBy({left:direction*(el.querySelector("article")?.getBoundingClientRect().width ?? el.clientWidth)+direction*24, behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});}
 return <section className="section testimonials-section" aria-label="Sample client testimonials"><Reveal><div className="section-heading"><span className="eyebrow">07 / Testimonials · Sample content</span><h2>Words from people I&apos;ve <em>worked with</em></h2></div><div className={`testimonial-carousel ${paused || touched ? "paused" : ""} ${touched ? "manual" : ""}`} onTouchStart={() => setTouched(true)}><div className="testimonial-viewport" ref={viewport}><div className="testimonial-track">{[0,1].map(copy => <div className="testimonial-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{testimonials.map((item,index) => <article className="testimonial-card" key={index}><span className="quote-mark" aria-hidden="true">“</span><p>{item.quote}</p><div className="client"><span className="avatar" aria-hidden="true">{item.name.replace(/[\[\]]/g, "").split(" ").map(word => word[0]).slice(0,2).join("")}</span><div><strong>{item.name}</strong><small>{item.role} · {item.country}</small></div></div></article>)}</div>)}</div></div></div><div className="carousel-controls"><button className="icon-button" onClick={() => {setTouched(true); move(-1);}} aria-label="Previous testimonial"><ArrowLeft size={18}/></button><button className="icon-button pause-carousel" onClick={() => {setPaused(!paused);setTouched(false);}} aria-label={paused ? "Play testimonials" : "Pause testimonials"}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button><button className="icon-button" onClick={() => {setTouched(true); move(1);}} aria-label="Next testimonial"><ArrowRight size={18}/></button></div></Reveal></section>;
}
