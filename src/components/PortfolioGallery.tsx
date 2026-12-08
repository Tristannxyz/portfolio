import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  ExternalLink,
  Maximize2,
  Trophy,
  X,
} from "lucide-react";
import { portfolioItems, type PortfolioItem } from "../data/content";
import { SkillBadgeIcon } from "./SkillBadgeIcon";
import { TopographicCanvas } from "./TopographicCanvas";
import { useScrollReveal } from "../hooks/useScrollReveal";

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
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<PortfolioItem | null>(null);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setExpandedDesc(false);
    setLightboxOpen(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else if (selectedCert) {
          setSelectedCert(null);
        } else {
          setSelectedItem(null);
        }
      }
    };
    if (selectedItem || selectedCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem, selectedCert, lightboxOpen]);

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
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-[5%] lg:px-[10%] py-20 sm:py-28 text-zinc-950"
    >
      <TopographicCanvas mode="light" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header & Tab Switcher */}
        <div
          data-reveal
          className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <div>
            <h2 className="text-center md:text-left text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
              Portfolio
            </h2>
            <p className="mt-2 text-center md:text-left text-sm sm:text-base text-zinc-600">
              Showcase of projects, certifications, and milestones.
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
          data-reveal
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none"
        >
          {filteredItems.map((item) =>
            activeTab === "certificates" || activeTab === "awards" ? (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCert(item)}
                className="group bento-card-shadow relative w-[85vw] sm:w-[360px] lg:w-[380px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-3 text-left transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c67ed]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-50">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${item.accentGradient} p-6 text-center text-white`}
                    >
                      {activeTab === "awards" ? (
                        <Trophy className="mb-2 h-8 w-8 opacity-90" />
                      ) : (
                        <Award className="mb-2 h-8 w-8 opacity-90" />
                      )}
                      <p className="text-base font-bold leading-snug">
                        {item.title}
                      </p>
                      <span className="mt-2 rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-semibold">
                        {item.year}
                      </span>
                    </div>
                  )}

                  {/* Hover Overlay + "View Certificate / Award" pill */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-[#2c67ed] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_rgba(44,103,237,0.45)] transition-transform duration-200 group-hover:scale-105">
                      <Maximize2 className="h-4 w-4" />
                      <span>
                        {activeTab === "awards"
                          ? "View Award"
                          : "View Certificate"}
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            ) : (
              <article
                key={item.id}
                className="group bento-card-shadow flex w-[85vw] sm:w-[370px] lg:w-[390px] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-zinc-200/70 bg-white p-5 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Clean Screenshot / Preview Header */}
                  <div
                    className={`relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${item.accentGradient} ${item.imageUrl ? "p-0" : "p-5"} text-white`}
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-center">
                        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                          {item.isPlaceholder ? "Upcoming" : item.category}
                        </span>
                        <p className="mt-2 text-lg font-bold leading-snug drop-shadow-sm">
                          {item.title.split("—")[0].trim()}
                        </p>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg sm:text-xl font-bold text-zinc-900 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2c67ed] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#3c84f6]"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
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
            )
          )}
        </div>
      </div>

      {/* Full-Screen Dark Project Details View */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-title"
          className="fixed inset-0 z-[10000] overflow-y-auto bg-[#050510] text-[#f0f0ff]"
        >
          {/* Ambient deep blue radial glows matching reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#2c67ed]/15 blur-[130px]" />
            <div className="absolute right-0 top-10 h-[420px] w-[420px] rounded-full bg-[#1e3a8a]/25 blur-[140px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 py-10 sm:py-16">
            {/* Top Back Button & Breadcrumb */}
            <div className="mb-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-[#f0f0ff] transition-colors hover:border-white/25 hover:bg-white/[0.12]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="cursor-pointer capitalize text-[#c0c0dc]/70 hover:text-white"
                >
                  {selectedItem.category}
                </button>
                <span className="text-[#c0c0dc]/40">&rsaquo;</span>
                <span className="font-medium text-[#f0f0ff]">
                  {selectedItem.title.split("—")[0].trim()}
                </span>
              </nav>
            </div>

            {/* 2-Column Content Grid (5/7 split for larger showcase image) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Title, Description, See more, Technologies Used */}
              <div className="lg:col-span-5 space-y-6">
                <h3
                  id="detail-title"
                  className="text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#f0f0ff]"
                >
                  {selectedItem.title}
                </h3>

                <div>
                  <p
                    className={`text-sm sm:text-base leading-relaxed text-[#c0c0dc] ${
                      !expandedDesc ? "line-clamp-4" : ""
                    }`}
                  >
                    {selectedItem.description}
                  </p>
                  {selectedItem.description.length > 180 && (
                    <button
                      type="button"
                      onClick={() => setExpandedDesc((prev) => !prev)}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs sm:text-sm font-medium text-[#3c84f6] hover:underline"
                    >
                      <span>{expandedDesc ? "See less" : "See more"}</span>
                      {expandedDesc ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* Technologies Used */}
                <div className="pt-2">
                  <div className="mb-3.5 flex items-center gap-2 text-sm font-bold text-[#f0f0ff]">
                    <Code2 className="h-4 w-4 text-[#3c84f6]" />
                    <span>Technologies Used</span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {selectedItem.tags.map((tag) => {
                      const normalized =
                        tag === "HTML" ? "HTML5" : tag === "CSS" ? "CSS3" : tag;
                      return (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#c0c0dc]"
                        >
                          <SkillBadgeIcon skill={normalized} />
                          <span>{tag}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {(selectedItem.link || selectedItem.repoUrl) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {selectedItem.link && (
                      <a
                        href={selectedItem.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2c67ed] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#3c84f6]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {selectedItem.repoUrl && (
                      <a
                        href={selectedItem.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        <span>Source Code</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column: Large Showcase Image Frame (click to zoom) */}
              <div className="lg:col-span-7">
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white p-2 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
                  {selectedItem.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Enlarge project screenshot"
                      className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus:outline-none"
                    >
                      <img
                        src={selectedItem.imageUrl}
                        alt={selectedItem.title}
                        className="h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Click to enlarge</span>
                      </span>
                    </button>
                  ) : (
                    <div
                      className={`flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br ${selectedItem.accentGradient} p-8 text-center text-white`}
                    >
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                        {selectedItem.year}
                      </span>
                      <p className="mt-4 text-2xl sm:text-3xl font-bold">
                        {selectedItem.title.split("—")[0].trim()}
                      </p>
                      <p className="mt-2 max-w-sm text-xs sm:text-sm text-white/80">
                        {selectedItem.title.split("—")[1]?.trim() ?? ""}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-Resolution Lightbox */}
          {lightboxOpen && selectedItem.imageUrl && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Enlarged project screenshot"
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-[10010] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close enlarged image"
                className="fixed right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[92vh] max-w-[95vw] cursor-default rounded-xl object-contain shadow-2xl"
              />
            </div>
          )}
        </div>
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedCert(null)}
            aria-label="Close certificate view"
            className="fixed right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#2c67ed] text-white shadow-lg transition-colors hover:bg-[#3c84f6]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-2 sm:p-3 shadow-2xl"
          >
            {selectedCert.imageUrl ? (
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="max-h-[82vh] w-full rounded-xl object-contain"
              />
            ) : (
              <div
                className={`flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br ${selectedCert.accentGradient} p-8 text-center text-white`}
              >
                {selectedCert.category === "awards" ? (
                  <Trophy className="mb-4 h-12 w-12 opacity-90" />
                ) : (
                  <Award className="mb-4 h-12 w-12 opacity-90" />
                )}
                <h3 className="text-2xl sm:text-3xl font-bold">
                  {selectedCert.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm sm:text-base text-white/85">
                  {selectedCert.description}
                </p>
                <span className="mt-4 rounded-full bg-white/20 px-4 py-1 text-xs font-semibold">
                  {selectedCert.year}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
