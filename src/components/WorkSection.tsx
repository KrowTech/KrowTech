import { ArrowUpRight } from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { FILTER_OPTIONS, PROJECTS, type FilterCategory, type ProjectItem } from '../data/krowtechData';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(filter));

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    const currentIndex = FILTER_OPTIONS.findIndex((item) => item.id === filter);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % FILTER_OPTIONS.length
        : (currentIndex - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;

    event.preventDefault();
    const next = FILTER_OPTIONS[nextIndex];
    setFilter(next.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="work" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#8b92a0]">Selected work</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#f2f3f5]">
              Concept studies built with production craft.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#a1a7b3]">
              Click any exploration below to inspect the challenge, interface approach, deliverables, and stack.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            onKeyDown={handleTabKeyDown}
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-white/[0.08] bg-[#0f1012] p-1 lg:self-auto"
          >
            {FILTER_OPTIONS.map((option, index) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#1d1f24] text-[#f2f3f5]'
                      : 'text-[#8b92a0] hover:text-[#d1d5db]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => {
            const imgFailed = Boolean(imgErrors[project.id]);
            return (
              <button
                key={`${filter}-${project.id}`}
                type="button"
                onClick={() => onSelectProject(project)}
                className="animate-fade-in group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0f1012] text-left transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#131417]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141519]">
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.fallbackAccent} p-6`}
                    >
                      <span className="font-display text-lg font-medium text-[#f2f3f5]/80">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1012]/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-[12px] text-[#8b92a0]">
                        <span className="font-mono tabular-nums text-[#7c8391]">{project.index}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{project.shortCategory}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{project.format}</span>
                      </p>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#7c8391] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f2f3f5]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#f2f3f5]">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-[14px] leading-[1.55] text-[#a1a7b3]">
                      {project.summary}
                    </p>
                  </div>

                  <p className="border-t border-white/[0.06] pt-3.5 font-mono text-[12px] text-[#7c8391]">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
