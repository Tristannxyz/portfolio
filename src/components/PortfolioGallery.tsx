import { useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Trophy,
  X,
} from "lucide-react";
import { portfolioItems, type PortfolioItem } from "../data/content";
import { TopographicCanvas } from "./TopographicCanvas";

interface PortfolioGalleryProps {
  activeTab: "projects" | "certificates" | "awards";
  onTabChange: (tab: "projects" | "certificates" | "awards") => void;
}

/**
 * Light-mode Portfolio Gallery with 3-tab pill switcher (Projects, Certificates, Awards),
 * horizontal scrollable card track with chevron controls, and detail modal.
 */
export function PortfolioGallery({
  activeTab,
  onTabChange,
}: PortfolioGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = portfolioItems.filter(
    (item) => item.category === activeTab
  );

  const tabs = [
    { id: "projects" as const, label: "Projects", icon: Code2 },
    { id: "certificates" as const, label: "Certificates", icon: Award },
    { id: "awards" as const, label: "Awards", icon: Trophy },
  ];

  const scrollTrack = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const scrollAmount = Math.min(420, trackRef.current.clientWidth * 0.85);
    trackRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="Portfolio-Gallery"
      className="relative overflow-hidden bg-white px-[5%] lg:px-[10%] py-20 sm:py-28 text-zinc-950"
    >
      <TopographicCanvas mode="light" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header & Tab Switcher */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h2 className="text-center md:text-left text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
              Portfolio
            </h2>
            <p className="mt-2 text-center md:text-left text-sm sm:text-base text-zinc-600">
              Showcase of projects, certifications, and milestones (ready to be
              updated with upcoming work).
            </p>
          </div>

          {/* 3-Tab Pill Switcher */}
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="inline-flex items-center gap-1 rounded-full bg-zinc-100 p-1.5 ring-1 ring-zinc-200/80"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#2c67ed] text-white shadow-[0_4px_14px_rgba(44,103,237,0.35)]"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mb-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            aria-label="Scroll portfolio left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#2c67ed] text-white shadow-md transition-transform hover:scale-105 hover:bg-[#3c84f6]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("right")}
            aria-label="Scroll portfolio right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#2c67ed] text-white shadow-md transition-transform hover:scale-105 hover:bg-[#3c84f6]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Horizontal Card Track */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group bento-card-shadow flex w-[85vw] sm:w-[360px] lg:w-[380px] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-zinc-200/70 bg-white p-6 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                {/* Card Visual Header */}
                <div
                  className={`relative mb-5 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${item.accentGradient} p-5 text-white`}
                >
                  <div className="absolute right-3 top-3 rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                    {item.year}
                  </div>
                  <div className="text-center">
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                      {item.isPlaceholder ? "Upcoming" : item.category}
                    </span>
                    <p className="mt-2 text-lg font-bold leading-snug drop-shadow-sm">
                      {item.title.split("—")[0].trim()}
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2c67ed] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3c84f6]"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-[#2c67ed]"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Item Details Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 text-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className={`mb-5 flex h-36 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedItem.accentGradient} p-4 text-white`}
            >
              <span className="text-lg font-bold text-center">
                {selectedItem.title}
              </span>
            </div>

            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2c67ed]">
              <span>{selectedItem.category}</span>
              <span>&bull;</span>
              <span>{selectedItem.year}</span>
            </div>

            <h3 id="modal-title" className="text-2xl font-bold text-zinc-950">
              {selectedItem.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
              {selectedItem.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
