import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_FEATURED_IDS, PROJECTS, type ProjectItem } from '../data/krowtechData';

interface HeroSectionProps {
  onStartProject: () => void;
  onInspectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onStartProject, onInspectProject }: HeroSectionProps) {
  const featured = HERO_FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
    (item): item is ProjectItem => Boolean(item),
  );
  const [activeId, setActiveId] = useState<string>(featured[0].id);
  const [imgFailedMap, setImgFailedMap] = useState<Record<string, boolean>>({});

  const activeProject = featured.find((item) => item.id === activeId) ?? featured[0];
  const imgFailed = Boolean(imgFailedMap[activeProject.id]);

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
      <div className="subtle-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 flex flex-wrap items-center gap-2 text-[13px] text-[#a1a7b3]">
            <span className="font-medium text-[#f2f3f5]">KrowTech</span>
            <span aria-hidden="true" className="text-[#5e6ad2]">·</span>
            <span>Independent Digital Studio</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>Websites, UI/UX &amp; Web Apps</span>
          </p>

          <h1 className="font-display text-[clamp(2.35rem,5vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#f2f3f5]">
            Design that thinks. Development that delivers.
          </h1>

          <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.65] text-[#a1a7b3] sm:text-[17px]">
            We build fast websites, calm interfaces, and custom web applications designed for clarity and real business use.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#5e6ad2] px-5 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors duration-150 hover:bg-[#707ce0]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#a1a7b3] transition-colors duration-150 hover:text-[#f2f3f5]"
            >
              <span>Explore selected work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-white/[0.09] bg-[#0f1012] sm:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0c0d0f] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Featured studio explorations">
              {featured.map((item) => {
                const isActive = item.id === activeProject.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#1d1f24] text-[#f2f3f5]'
                        : 'text-[#8b92a0] hover:bg-white/[0.04] hover:text-[#d1d5db]'
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[11px] tabular-nums text-[#7c8391]">
                      {item.index}
                    </span>
                    {item.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#a1a7b3] transition-colors duration-150 hover:text-[#f2f3f5]"
            >
              <span>Inspect case study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            key={activeProject.id}
            className="animate-fade-in grid grid-cols-1 items-stretch lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121316] lg:col-span-8 lg:aspect-[16/9]">
              {!imgFailed ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailedMap((prev) => ({ ...prev, [activeProject.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${activeProject.fallbackAccent} p-8`}
                >
                  <span className="font-display text-2xl font-semibold text-[#f2f3f5]/80">
                    {activeProject.title}
                  </span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1012]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0f1012]/60"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-white/[0.07] p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
              <div>
                <p className="flex items-center gap-2 text-[12px] text-[#8b92a0]">
                  <span>{activeProject.shortCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.format}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeProject.year}</span>
                </p>

                <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#f2f3f5]">
                  {activeProject.title}
                </h2>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#a1a7b3]">
                  {activeProject.overview}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/[0.07] pt-5">
                <div>
                  <p className="text-[12px] font-medium text-[#7c8391]">Scope</p>
                  <p className="mt-1 text-[13px] leading-[1.55] text-[#d1d5db]">
                    {activeProject.deliverables.slice(0, 3).join(' · ')}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#7c8391]">Built with</p>
                  <p className="mt-1 font-mono text-[12px] text-[#a1a7b3]">
                    {activeProject.stack.join(' / ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectProject(activeProject)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#16171a] px-4 py-2 text-[13px] font-medium text-[#f2f3f5] transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#1d1f24]"
                >
                  <span>View full breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
