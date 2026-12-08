import { useRef } from "react";
import {
  ArrowRight,
  Code2,
  Database,
  FileText,
  LayoutTemplate,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  educationList,
  personalInfo,
  portfolioItems,
  skillCategories,
} from "../data/content";
import { HeroPortraitReveal } from "./HeroPortraitReveal";
import { SkillBadgeIcon } from "./SkillBadgeIcon";
import { TopographicCanvas } from "./TopographicCanvas";
import { useScrollReveal } from "../hooks/useScrollReveal";

const categoryIcons: Record<string, LucideIcon> = {
  languages: Code2,
  databases: Database,
  frontend: LayoutTemplate,
  tools: Wrench,
  other: Sparkles,
};

const educationTimeline = [
  { year: "2024", label: "Year 1", state: "done" },
  { year: "2025", label: "Year 2", state: "done" },
  { year: "2026", label: "Year 3 · now", state: "current" },
  { year: "Next", label: "Graduate", state: "future" },
] as const;

interface AboutSectionProps {
  onSelectPortfolioTab: (tab: "projects" | "certificates" | "awards") => void;
}

/**
 * Dark-mode About section (#030712) with sticky topographic canvas,
 * 3-column intro grid, interactive portrait easter egg, Education & Technical Skills,
 * and 3 interactive Glass Folder cards.
 */
export function AboutSection({ onSelectPortfolioTab }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef);

  const projectCount = portfolioItems.filter((i) => i.category === "projects").length;
  const certCount = portfolioItems.filter((i) => i.category === "certificates").length;
  const awardCount = portfolioItems.filter((i) => i.category === "awards").length;

  const folders = [
    {
      id: "projects" as const,
      title: "Projects",
      count: projectCount,
      gradientBack: "from-[#2c67ed]/45 to-[#1e3a8a]/60",
      gradientFront: "from-[#3c84f6]/35 to-[#0f172a]/70",
    },
    {
      id: "certificates" as const,
      title: "Certificates",
      count: certCount,
      gradientBack: "from-[#10b981]/40 to-[#065f46]/60",
      gradientFront: "from-[#34d399]/30 to-[#0f172a]/70",
    },
    {
      id: "awards" as const,
      title: "Awards",
      count: awardCount,
      gradientBack: "from-[#f59e0b]/40 to-[#92400e]/60",
      gradientFront: "from-[#ec4899]/30 to-[#0f172a]/70",
    },
  ];

  return (
    <section
      id="About"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#030712] px-[5%] lg:px-[10%] pt-16 sm:pt-20 pb-24 lg:pb-32 text-[#f0f0ff]"
    >
      <TopographicCanvas mode="dark" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered Section Heading */}
        <div data-reveal className="mb-12 sm:mb-16 text-center">
          <h2 className="text-3xl sm:text-5xl lg:text-[60px] font-bold leading-tight tracking-tight text-[#f0f0ff]">
            About Me
          </h2>
        </div>

        {/* 3-Column Intro Grid */}
        <div
          data-reveal-group
          className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr_1fr] gap-10 lg:gap-8 items-center"
        >
          {/* Left Column: Greeting, Name, Tagline, View CV */}
          <div className="order-2 lg:order-1 space-y-4 text-center lg:text-left">
            <p className="text-xl sm:text-2xl font-bold text-[#2c67ed]">
              {personalInfo.greeting}
            </p>
            <h3 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] text-[#f0f0ff]">
              {personalInfo.name}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#c0c0dc]">
              {personalInfo.tagline}
            </p>
            <div className="pt-2 flex justify-center lg:justify-start">
              <a
                href={personalInfo.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#2c67ed] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(44,103,237,0.35)] transition-all duration-200 hover:bg-[#3c84f6] hover:-translate-y-0.5"
              >
                <FileText className="h-4 w-4" />
                <span>View CV</span>
              </a>
            </div>
          </div>

          {/* Center Column: Borderless Portrait with Mouse-Following Spider-Man Spotlight */}
          <div className="order-1 lg:order-2 flex justify-center">
            <HeroPortraitReveal
              baseSrc={personalInfo.aboutPortraitUrl || personalInfo.portraitUrl}
              suitSrc="/images/about-spiderman.png"
              alt={personalInfo.name}
            />
          </div>

          {/* Right Column: Bio & View Projects */}
          <div className="order-3 space-y-5 text-center lg:text-left">
            <p className="text-base sm:text-lg leading-relaxed text-[#c0c0dc]">
              {personalInfo.aboutMe}
            </p>
            <div className="flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onSelectPortfolioTab("projects")}
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f0f0ff] backdrop-blur-sm transition-all duration-200 hover:border-[#2c67ed] hover:bg-[#2c67ed]/15"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Education & Technical Skills Bento Grid */}
        <div className="mt-20 space-y-5">
          {/* Top Full-Width Education Banner */}
          {educationList.map((edu) => (
            <div
              key={edu.id}
              data-reveal
              className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-2xl border border-white/10 bg-[#0b0f1e]/95 p-6 sm:p-7 transition-colors hover:border-white/20"
            >
              <div className="flex-1">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-white/20 shadow-md">
                    <img
                      src="/images/lspu-logo.jpg"
                      alt="Laguna State Polytechnic University logo"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold leading-tight text-[#f0f0ff]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#3c84f6]">
                      {edu.degree}
                    </p>
                  </div>
                </div>

                {/* Year Progress Timeline */}
                <ol
                  aria-label="Academic progress"
                  className="relative mx-auto mt-6 grid w-full max-w-sm grid-cols-4 lg:mx-0 lg:ml-16"
                >
                  {/* Connector track */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[12.5%] right-[12.5%] top-[9px] h-px bg-white/15"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-[12.5%] top-[9px] h-px w-1/2 bg-[#3c84f6]"
                  />
                  {educationTimeline.map((step) => (
                    <li
                      key={step.year}
                      aria-current={step.state === "current" ? "step" : undefined}
                      className="relative flex flex-col items-center text-center"
                    >
                      {step.state === "current" ? (
                        <span className="relative z-10 flex h-[18px] w-[18px] items-center justify-center">
                          <span
                            aria-hidden="true"
                            className="animate-heartbeat-ring absolute inset-0 rounded-full bg-[#ef4444]/50"
                          />
                          <span className="animate-heartbeat relative h-[18px] w-[18px] rounded-full bg-[#ef4444] shadow-[0_0_0_6px_rgba(239,68,68,0.18)]" />
                        </span>
                      ) : step.state === "done" ? (
                        <span className="relative z-10 h-[18px] w-[18px] rounded-full border-2 border-[#3c84f6] bg-[#0b1020]" />
                      ) : (
                        <span className="relative z-10 h-[18px] w-[18px] rounded-full border-2 border-dashed border-white/50 bg-[#0b1020]" />
                      )}
                      <span className="mt-3 text-xs sm:text-sm font-bold text-[#f0f0ff]">
                        {step.year}
                      </span>
                      <span className="text-[10px] sm:text-xs text-[#c0c0dc]/70">
                        {step.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:max-w-md space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c0c0dc]/70">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-white/10 bg-[#12182b]/90 px-3 py-1.5 text-xs font-medium text-[#c0c0dc]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Technical Skills Asymmetric Bento Rows */}
          <div
            data-reveal-group
            className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          >
            {skillCategories.map((category) => {
              const colSpanClass =
                category.id === "languages" || category.id === "tools"
                  ? "lg:col-span-8"
                  : category.id === "databases" || category.id === "frontend"
                    ? "lg:col-span-4"
                    : "lg:col-span-12";
              const CategoryIcon = categoryIcons[category.id] ?? Sparkles;

              return (
                <div
                  key={category.id}
                  className={`${colSpanClass} rounded-2xl border border-white/10 bg-[#0b0f1e]/95 p-5 sm:p-6 transition-colors hover:border-white/20`}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111833] text-[#3c84f6]">
                        <CategoryIcon className="h-4 w-4" />
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-[#f0f0ff]">
                        {category.title}
                      </h4>
                    </div>
                    <span className="shrink-0 text-[11px] sm:text-xs text-[#c0c0dc]/60">
                      {category.skills.length} skills
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const icon = <SkillBadgeIcon skill={skill} />;
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#12182b]/90 px-3 py-2 text-xs sm:text-[13px] font-medium text-[#f0f0ff] transition-colors hover:border-[#2c67ed]/50 hover:bg-[#17203a]"
                        >
                          {category.id !== "other" && icon}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Frosted Glass Folder Cards */}
        <div
          data-reveal-group
          className="mt-20 flex gap-8 overflow-x-auto pb-4 pt-10 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible"
        >
          {folders.map((folder) => {
            const categoryItems = portfolioItems.filter(
              (item) => item.category === folder.id
            );
            const cardLeft = categoryItems[1];
            const cardCenter = categoryItems[0];
            const cardRight = categoryItems[2] ?? categoryItems[1];

            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => onSelectPortfolioTab(folder.id)}
                className="group relative mx-auto min-w-[245px] max-w-[265px] w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c67ed]"
              >
                <div className="relative h-[190px] w-full [perspective:900px]">
                  {/* Back Folder Plate (SVG with smooth sloped top-right tab) */}
                  <svg
                    viewBox="0 0 265 190"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full drop-shadow-[0_18px_35px_rgba(0,0,0,0.6)]"
                  >
                    <defs>
                      <linearGradient
                        id={`back-${folder.id}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#2c3345" />
                        <stop offset="35%" stopColor="#171c28" />
                        <stop offset="100%" stopColor="#0d111a" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M16 24 H114 C124 24 130 6 142 6 H249 C257.8 6 265 13.2 265 22 V174 C265 182.8 257.8 190 249 190 H16 C7.2 190 0 182.8 0 174 V40 C0 31.2 7.2 24 16 24 Z"
                      fill={`url(#back-${folder.id})`}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Fanned Preview Card 1 (Left / Back) */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 right-7 top-6 h-24 origin-bottom overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br ${
                      cardLeft ? cardLeft.accentGradient : folder.gradientBack
                    } shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-3 group-hover:-translate-y-7 group-hover:-rotate-6`}
                  >
                    {cardLeft?.imageUrl ? (
                      <img
                        src={cardLeft.imageUrl}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      cardLeft && (
                        <div className="flex h-full flex-col justify-start px-3 pt-2 text-white">
                          <span className="truncate text-[10px] font-bold tracking-tight">
                            {cardLeft.title.split("—")[0].trim()}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Fanned Preview Card 2 (Right / Mid) */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-7 right-5 top-7 h-24 origin-bottom overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br ${
                      cardRight ? cardRight.accentGradient : folder.gradientBack
                    } shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:-translate-y-6 group-hover:rotate-6`}
                  >
                    {cardRight?.imageUrl ? (
                      <img
                        src={cardRight.imageUrl}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      cardRight && (
                        <div className="flex h-full flex-col justify-start px-3 pt-2 text-white">
                          <span className="truncate text-[10px] font-bold tracking-tight">
                            {cardRight.title.split("—")[0].trim()}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Fanned Preview Card 3 (Center / Front) */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-3.5 right-3.5 top-8 h-24 origin-bottom overflow-hidden rounded-xl border border-white/25 bg-gradient-to-br ${
                      cardCenter ? cardCenter.accentGradient : folder.gradientFront
                    } shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-9 group-hover:scale-[1.03]`}
                  >
                    {cardCenter?.imageUrl ? (
                      <img
                        src={cardCenter.imageUrl}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      cardCenter && (
                        <div className="flex h-full flex-col justify-start px-3 pt-2 text-white">
                          <span className="truncate text-[11px] font-bold tracking-tight">
                            {cardCenter.title.split("—")[0].trim()}
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* Front Frosted Glass Flap (tilts open on hover in 3D) */}
                  <div className="absolute inset-x-0 bottom-0 h-[142px] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:rotateX(-24deg)]">
                    <svg
                      viewBox="0 0 265 142"
                      fill="none"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full"
                    >
                      <defs>
                        <linearGradient
                          id={`front-${folder.id}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                          <stop offset="45%" stopColor="rgba(18,24,38,0.45)" />
                          <stop offset="100%" stopColor="rgba(10,14,24,0.88)" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M16 0 H102 C114 0 120 18 132 18 H249 C257.8 18 265 25.2 265 34 V126 C265 134.8 257.8 142 249 142 H16 C7.2 142 0 134.8 0 126 V16 C0 7.2 7.2 0 16 0 Z"
                        fill={`url(#front-${folder.id})`}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="relative z-10 flex h-full w-full items-end justify-between p-5">
                      <div>
                        <p className="text-2xl font-bold leading-none text-white">
                          {folder.count}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#c0c0dc]">
                          {folder.title}
                        </p>
                      </div>

                      {/* Rounded square ooo pill */}
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.08] shadow-inner transition-colors duration-300 group-hover:border-white/30 group-hover:bg-white/[0.14]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full border border-white/80" />
                        <span className="h-1.5 w-1.5 rounded-full border border-white/80" />
                        <span className="h-1.5 w-1.5 rounded-full border border-white/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
