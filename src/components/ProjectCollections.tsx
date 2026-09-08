"use client";

import { ChevronLeft, ChevronRight, Play, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { WorkCategory, WorkItem, workCategories } from "@/data/work";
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

function categoryLabel(item: WorkItem) {
  return workCategories.find((category) => category.items.some((work) => work.id === item.id))?.name ?? "Video";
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
    return () => document.body.classList.remove("modal-open");
  }, [activeItem]);

  if (!activeItem) return null;

  const currentIndex = activeIndex ?? 0;

  return (
    <div className="design-preview-layer">
      <button className="design-preview-backdrop" onClick={onClose} aria-label="Close design preview" />
      <div className="design-preview-frame">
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
        <img src={activeItem.src} alt={activeItem.title} />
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

function VideoShowcase({ videos }: { videos: WorkItem[] }) {
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      videos.findIndex((video) => video.title.toLowerCase().includes("brookside collab"))
    )
  );
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeVideo = videos[activeIndex];
  const visibleVideos = useMemo(() => {
    if (!videos.length) return [];

    return [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((offset) => {
      const index = (activeIndex + offset + videos.length) % videos.length;
      return { item: videos[index], index, offset };
    });
  }, [activeIndex, videos]);
  const leftVideos = visibleVideos.filter((video) => video.offset < 0);
  const rightVideos = visibleVideos.filter((video) => video.offset > 0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.load();
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => undefined);
    }
  }, [activeIndex]);

  if (!activeVideo) return null;

  return (
    <div className="video-showcase">
      <div className="video-showcase-copy">
        <span>Featured Videos</span>
        <h3>Videos made to stop the scroll.</h3>
      </div>

      <div className="video-stage" aria-label="Featured video carousel">
        <div className="video-side-row left">
          {leftVideos.map(({ item, index, offset }) => (
            <button
              className="video-side-card"
              data-distance={Math.abs(offset)}
              key={`${item.id}-${offset}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Play ${item.title}`}
            >
              {item.cover ? <img src={item.cover} alt="" loading="lazy" /> : <span className="video-cover-fallback" />}
            </button>
          ))}
        </div>

        <div className="video-phone-frame">
          <video
            ref={videoRef}
            key={activeVideo.id}
            autoPlay
            loop
            muted={muted}
            playsInline
            preload="metadata"
            controls
            poster={activeVideo.cover}
            aria-label={activeVideo.title}
          >
            <source src={activeVideo.src} type={videoType(activeVideo.src)} />
          </video>
          <div className="video-top-pill">
            <Play size={14} fill="currentColor" />
            {categoryLabel(activeVideo)}
          </div>
          <button
            className="video-audio-toggle"
            onClick={() => setMuted((current) => !current)}
            aria-label={muted ? "Turn video audio on" : "Turn video audio off"}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>

        <div className="video-side-row right">
          {rightVideos.map(({ item, index, offset }) => (
            <button
              className="video-side-card"
              data-distance={Math.abs(offset)}
              key={`${item.id}-${offset}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Play ${item.title}`}
            >
              {item.cover ? <img src={item.cover} alt="" loading="lazy" /> : <span className="video-cover-fallback" />}
            </button>
          ))}
        </div>
      </div>

      <div className="video-picker" aria-label="Choose a video">
        {videos.slice(0, 10).map((video, index) => (
          <button
            className={cn("video-dot", index === activeIndex && "active")}
            key={video.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Play ${video.title}`}
          />
        ))}
      </div>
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
  const railItems = useMemo(() => [...category.items, ...category.items], [category.items]);
  const [active, setActive] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let frame = 0;

    function updateRailState() {
      frame = 0;
      const currentRail = railRef.current;
      if (!currentRail) return;

      const rect = currentRail.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const centerStart = window.innerHeight * 0.28;
      const centerEnd = window.innerHeight * 0.72;
      setActive(center >= centerStart && center <= centerEnd);
    }

    function requestUpdate() {
      if (frame) return;
      frame = window.requestAnimationFrame(updateRailState);
    }

    updateRailState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div className={cn("design-rail-group", active && "in-motion")} ref={railRef}>
      <div className="rail-heading">
        <span />
        <h3>{category.name}</h3>
        <span />
      </div>
      <div className="design-rail" style={{ ["--rail-duration" as string]: `${34 + index * 5}s` }}>
        <div className="design-track">
          {railItems.map((item, itemIndex) => (
            <button
              className={cn("design-card", designAspectClass[item.aspect])}
              key={`${item.id}-${itemIndex}`}
              onClick={() => onOpenDesign(item)}
              aria-label={`Open ${item.title}`}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectCollections() {
  const [activeDesignId, setActiveDesignId] = useState<string | null>(null);
  const videoItems = workCategories
    .filter((category) => category.id === "videos")
    .flatMap((category) => category.items)
    .filter((item) => item.type === "video");

  const designCategories = workCategories.filter((category) => category.items.some((item) => item.type === "image"));
  const designItems = designCategories.flatMap((category) => category.items).filter((item) => item.type === "image");
  const activeDesignIndex = activeDesignId ? designItems.findIndex((item) => item.id === activeDesignId) : -1;

  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading projects-heading">
        <span>Selected Systems</span>
        <h2>Projects</h2>
      </div>

      <VideoShowcase videos={videoItems} />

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
