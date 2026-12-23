"use client";

import { ChevronLeft, ChevronRight, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WorkCategory, WorkItem, workCategories } from "@/data/work";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const designAspectClass = {
  vertical: "design-card-vertical",
  square: "design-card-square",
  wide: "design-card-wide",
  portrait: "design-card-portrait"
};

function videoType(src: string) {
  return src.toLowerCase().includes(".mov") ? "video/quicktime" : "video/mp4";
}

function DesignPreview({
  items,
  activeIndex,
  onClose,
  onSelect
}: {
  items: WorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}) {
  const activeItem = activeIndex === null ? null : items[activeIndex];
  const dialogRef = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => setZoomed(false), [activeIndex]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!activeItem) return;
      const currentIndex = activeIndex ?? 0;
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onSelect((currentIndex + 1) % items.length);
      if (event.key === "ArrowLeft") onSelect((currentIndex - 1 + items.length) % items.length);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, activeItem, items.length, onClose, onSelect]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(activeItem));
    if (!activeItem) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const buttons = dialog?.querySelectorAll<HTMLButtonElement>(".design-preview-frame button");
    buttons?.[0]?.focus();
    function trap(event: KeyboardEvent) {
      if (event.key !== "Tab" || !buttons?.length) return;
      const first = buttons[0], last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    dialog?.addEventListener("keydown", trap);
    return () => {document.body.classList.remove("modal-open");dialog?.removeEventListener("keydown", trap);previous?.focus({preventScroll:true});};
  }, [activeItem]);

  if (!activeItem) return null;

  const currentIndex = activeIndex ?? 0;

  return (
    <div ref={dialogRef} className="design-preview-layer" role="dialog" aria-modal="true" aria-label="Design preview">
      <button className="design-preview-backdrop" onClick={onClose} aria-label="Close design preview" />
      <div className={`design-preview-frame ${zoomed ? "is-zoomed" : ""}`}>
        <button className="icon-button design-preview-close" onClick={onClose} aria-label="Close design preview">
          <X size={20} />
        </button>
        <button
          className="icon-button design-preview-nav left"
          onClick={() => onSelect((currentIndex - 1 + items.length) % items.length)}
          aria-label="Previous design"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="design-preview-image-area"><button className="design-preview-image" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Fit design to screen" : "Zoom into design"} aria-pressed={zoomed}><img src={activeItem.src} alt={`Portfolio design: ${activeItem.title.match(/^\d+$/) ? "thumbnail composition" : activeItem.title}`} /></button></div>
        <button className="icon-button design-preview-zoom" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Fit design to screen" : "Zoom into design"}>{zoomed ? <ZoomOut size={20}/> : <ZoomIn size={20}/>}</button>
        <span className="design-preview-caption">{currentIndex + 1} / {items.length} · Click the design to {zoomed ? "fit" : "zoom"}</span>
        <button
          className="icon-button design-preview-nav right"
          onClick={() => onSelect((currentIndex + 1) % items.length)}
          aria-label="Next design"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

function centeredOffset(rail: HTMLDivElement, card: HTMLElement) {
  return card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
}

function VideoShowcase({ videos, motion = false }: { videos: WorkItem[]; motion?: boolean }) {
  const count = videos.length;
  const initialIndex = count + (motion ? 0 : Math.max(0, videos.findIndex(
    video => video.title.toLowerCase().includes("brookside collab")
  )));
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const railRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !count) return;
    let frame = 0;
    const cards = Array.from(rail.children) as HTMLElement[];

    function shape() {
      if (!rail) return;
      frame = 0;
      const cycle = cards[count].offsetLeft - cards[0].offsetLeft;
      const left = rail.scrollLeft;
      // Swap to an identical stretch before either end becomes visible.
      if (left < cycle / 2) rail.scrollTo({ left: left + cycle, behavior: "instant" });
      if (left > cycle * 2.5 - rail.clientWidth) rail.scrollTo({ left: left - cycle, behavior: "instant" });
      const center = rail.scrollLeft + rail.clientWidth / 2;
      for (const card of cards) {
        const distance = Math.max(-1, Math.min(1,
          (card.offsetLeft + card.offsetWidth / 2 - center) / (rail.clientWidth / 2)
        ));
        card.style.setProperty("--film-angle", `${-distance * 24}deg`);
        card.style.setProperty("--film-stretch", `${1 + Math.abs(distance) * .16}`);
      }
    }

    function update() {
      if (!frame) frame = requestAnimationFrame(shape);
    }

    rail.scrollTo({ left: centeredOffset(rail, cards[initialIndex]), behavior: "instant" });
    shape();
    rail.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(rail);
    return () => {
      rail.removeEventListener("scroll", update);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count, initialIndex]);

  useEffect(() => {
    videoRef.current?.play()?.catch(() => undefined);
  }, [activeIndex]);

  function select(index: number) {
    const rail = railRef.current;
    if (!rail || !count) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    const cycle = cards[count].offsetLeft - cards[0].offsetLeft;
    let target = centeredOffset(rail, cards[index]);
    if (target < cycle / 2) {
      rail.scrollTo({ left: rail.scrollLeft + cycle, behavior: "instant" });
      index += count;
      target += cycle;
    } else if (target > cycle * 2.5 - rail.clientWidth) {
      rail.scrollTo({ left: rail.scrollLeft - cycle, behavior: "instant" });
      index -= count;
      target -= cycle;
    }
    setActiveIndex(index);
    rail.scrollTo({
      left: target,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }

  function step(direction: number) {
    const rail = railRef.current;
    if (!rail || !count) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    const activeDistance = Math.abs(centeredOffset(rail, cards[activeIndex]) - rail.scrollLeft);
    const nearest = cards.reduce((best, card, index) =>
      Math.abs(centeredOffset(rail, card) - rail.scrollLeft) <
      Math.abs(centeredOffset(rail, cards[best]) - rail.scrollLeft) ? index : best, 0);
    const index = activeDistance < rail.clientWidth / 2 ? activeIndex : nearest;
    select(Math.max(0, Math.min(cards.length - 1, index + direction)));
  }

  if (!count) return null;

  return (
    <div className="film-showcase" id={motion ? "motion" : "videos"}>
      <div className="film-heading">
        <div className="rail-heading">
          <span className="eyebrow">{motion ? "Featured Videos / Motion Design" : "01 / Featured Videos"}</span>
          <h3>{motion ? <>Graphics that <em>move</em></> : <>Videos that stop the <em>scroll</em></>}</h3>
          <p>{motion ? "Animated brand assets, intros, kinetic layouts, and motion experiments." : "Clean edits, reels, ads, and short-form stories built for attention."}</p>
        </div>
        <div className="film-controls">
          <button className="icon-button" aria-label={motion ? "Previous motion video" : "Previous featured video"} onClick={() => step(-1)}><ChevronLeft size={18} /></button>
          <button className="icon-button" aria-label={motion ? "Next motion video" : "Next featured video"} onClick={() => step(1)}><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="film-scroll" ref={railRef} role="region" aria-label={motion ? "Swipeable motion videos" : "Swipeable featured videos"} tabIndex={0}>
        {[...videos, ...videos, ...videos].map((item, index) => {
          const cover = !motion || ["fifa ad awai.mp4", "mansi gif 12th aug 2.mp4"].some(file => decodeURIComponent(item.src).endsWith(file)) ? item.cover : undefined;
          const active = index === activeIndex;
          return (
            <div className={cn("film-card", active && "is-active")} key={`${item.id}-${index}`}>
              {active ? (
                <video ref={videoRef} autoPlay muted loop controls playsInline preload="metadata" poster={cover} aria-label={item.title}>
                  <source src={item.src} type={videoType(item.src)} />
                </video>
              ) : (
                <button className="film-poster" onClick={() => select(index)} aria-label={`Play ${item.title}`} tabIndex={index < count || index >= count * 2 ? -1 : 0}>
                  {cover ? <img src={cover} alt="" loading="lazy" /> : (
                    <video className="film-preview-frame" muted playsInline preload="metadata" aria-hidden="true" onLoadedMetadata={(event) => { const video = event.currentTarget; video.currentTime = Math.min(1, video.duration / 2 || 0.1); }}>
                      <source src={item.src} type={videoType(item.src)} />
                    </video>
                  )}
                  <span className="film-play" aria-hidden="true"><Play size={20} fill="currentColor" /></span>
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="film-hint">Swipe to explore <span aria-hidden="true">← →</span></div>
    </div>
  );
}

function DesignRail({
  category,
  index,
  onOpenDesign
}: {
  category: WorkCategory;
  index: number;
  onOpenDesign: (item: WorkItem) => void;
}) {
  const titles: Record<string, [string, string]> = {
    logos: ["Logos with", "character"], "youtube-thumbnails": ["Thumbnails that get the", "click"],
    "instagram-thumbnails": ["Reels with a strong", "first impression"], "social-media": ["Social designs that", "connect"],
    posters: ["Posters that", "speak"], randoms: ["Room to", "experiment"]
  };
  const [lead, emphasis] = titles[category.id] ?? [category.name, ""];
  return <Reveal><div className="design-rail-group" id={category.id}>
    <div className="rail-heading"><span className="eyebrow">{String(index+2).padStart(2,"0")} / {category.name}</span><h3>{lead} <em>{emphasis}</em></h3><p>{category.description}</p></div>
    <div className={`design-track gallery-${category.id}`}>{category.items.map((item, itemIndex) => <button className={cn("design-card", designAspectClass[item.aspect])} key={item.id} onClick={() => onOpenDesign(item)} aria-label={`Open ${category.name} design ${itemIndex+1}: ${item.title}`}><img src={item.src} alt={`${category.name} portfolio piece ${itemIndex+1}: ${item.title.match(/^\d+$/) ? "creative visual composition" : item.title}`} loading="lazy" /></button>)}</div>
  </div></Reveal>;
}

export function ProjectCollections() {
  const [activeDesignId, setActiveDesignId] = useState<string | null>(null);
  const videoItems = workCategories
    .filter((category) => category.id === "videos")
    .flatMap((category) => category.items)
    .filter((item) => item.type === "video");

  const designCategories = workCategories
    .filter(category => category.id !== "instagram-thumbnails" && category.items.some(item => item.type === "image"))
    .map(category => category.id === "logos" ? {...category, items:category.items.filter(item => item.id !== "logos-9")} : category);
  const designItems = designCategories.flatMap((category) => category.items).filter((item) => item.type === "image");
  const activeDesignIndex = activeDesignId ? designItems.findIndex((item) => item.id === activeDesignId) : -1;

  return (
    <section id="projects" className="section projects-section">
      <Reveal><VideoShowcase videos={videoItems} /></Reveal>
      <Reveal><VideoShowcase motion videos={workCategories.find(category => category.id === "motion")?.items ?? []}/></Reveal>

      <div className="design-showcase" aria-label="Design work showcase">
        {designCategories.map((category, index) => (
          <DesignRail category={category} index={index} key={category.id} onOpenDesign={(item) => setActiveDesignId(item.id)} />
        ))}
      </div>

      <DesignPreview
        items={designItems}
        activeIndex={activeDesignIndex >= 0 ? activeDesignIndex : null}
        onClose={() => setActiveDesignId(null)}
        onSelect={(index) => setActiveDesignId(designItems[index]?.id ?? null)}
      />
    </section>
  );
}
