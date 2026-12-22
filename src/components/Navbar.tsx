import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Studio', href: '#studio' },
  { label: 'Team', href: '#team' },
] as const;

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08090a]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#f2f3f5] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#08090a]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[60px] w-full max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[15px] font-semibold tracking-[-0.02em] text-[#f2f3f5] transition-opacity hover:opacity-85"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span>KrowTech</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-[14px] text-[#a1a7b3] transition-colors duration-150 hover:text-[#f2f3f5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#5e6ad2] px-4 py-2 text-[13px] font-medium text-[#f2f3f5] transition-colors duration-150 hover:bg-[#707ce0] md:inline-flex"
          >
            Start a project
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-[#f2f3f5] transition-colors hover:bg-[#16171a] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="animate-fade-in border-t border-white/[0.08] bg-[#0b0c0e] px-5 pb-5 pt-2 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[46px] items-center text-[15px] text-[#d1d5db] transition-colors hover:text-[#f2f3f5]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onStartProject();
            }}
            className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#5e6ad2] px-4 text-[14px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#707ce0]"
          >
            Start a project
          </button>
        </nav>
      )}
    </header>
  );
}
