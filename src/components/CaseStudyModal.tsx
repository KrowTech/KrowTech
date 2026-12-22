import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { type ProjectItem } from '../data/krowtechData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onDiscussSimilar: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  onDiscussSimilar,
}: CaseStudyModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090a]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-panel-enter relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0f1012] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0c0d0f] px-5 py-3.5 sm:px-6">
          <p className="truncate text-[13px] text-[#a1a7b3]">
            <span className="font-mono tabular-nums text-[#7c8391]">{project.index}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span className="mx-2 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">{project.format}</span>
          </p>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-[#a1a7b3] transition-colors hover:bg-[#1d1f24] hover:text-[#f2f3f5]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-[#a1a7b3] transition-colors hover:bg-[#1d1f24] hover:text-[#f2f3f5]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-1 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-[#a1a7b3] transition-colors hover:bg-[#1d1f24] hover:text-[#f2f3f5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141519]">
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.fallbackAccent} p-8`}
              >
                <span className="font-display text-2xl font-semibold text-[#f2f3f5]/80">
                  {project.title}
                </span>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1012] via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em] text-[#f2f3f5]"
                >
                  {project.title}
                </h2>
                <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.65] text-[#a1a7b3]">
                  {project.overview}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDiscussSimilar(project)}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#5e6ad2] px-5 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#707ce0]"
              >
                <span>Discuss a similar project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-7 sm:grid-cols-2">
              <div>
                <h3 className="text-[13px] font-medium text-[#8b92a0]">Challenge</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#d1d5db]">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-[13px] font-medium text-[#8b92a0]">Approach</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#d1d5db]">
                  {project.approach}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-2">
              <div>
                <h3 className="text-[13px] font-medium text-[#8b92a0]">Deliverables</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#d1d5db]">
                  {project.deliverables.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="text-[13px] font-medium text-[#8b92a0]">Stack &amp; tooling</h3>
                <p className="mt-2 font-mono text-[13px] text-[#a1a7b3]">
                  {project.stack.join(' / ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
