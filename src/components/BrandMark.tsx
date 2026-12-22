import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

/**
 * Easy permanent logo swap:
 * 1. Drop your logo file into `public/logo.png` (or `public/logo.svg` / `public/logo.webp`).
 * 2. Set `DEFAULT_CUSTOM_LOGO_URL` below to `'/logo.png'` (matching your filename).
 * 3. Keep it as `''` to use the built-in KrowTech SVG emblem.
 */
export const DEFAULT_CUSTOM_LOGO_URL = '/logo.webp';

export type LogoFit = 'contain' | 'cover';
export type LogoShape = 'rounded' | 'square' | 'circle';

export interface LogoSettings {
  src: string;
  fit: LogoFit;
  shape: LogoShape;
}

const STORAGE_KEY = 'krowtech_custom_logo_v1';

const DEFAULT_SETTINGS: LogoSettings = {
  src: DEFAULT_CUSTOM_LOGO_URL,
  fit: 'contain',
  shape: 'rounded',
};

const DEFAULT_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f1012' stroke='%23ffffff' stroke-opacity='0.14'/%3E%3Cpath d='M9 9v14M22 9l-9 7 9 7' stroke='%23f2f3f5' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3Ccircle cx='22' cy='9' r='2' fill='%235e6ad2'/%3E%3C/svg%3E";

interface BrandLogoContextValue {
  settings: LogoSettings;
  updateSettings: (next: Partial<LogoSettings>) => void;
  resetLogo: () => void;
  isCustom: boolean;
}

const BrandLogoContext = createContext<BrandLogoContextValue | null>(null);

function loadStoredSettings(): LogoSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<LogoSettings>;
    return {
      src: typeof parsed.src === 'string' ? parsed.src : DEFAULT_SETTINGS.src,
      fit: parsed.fit === 'cover' ? 'cover' : 'contain',
      shape:
        parsed.shape === 'square' || parsed.shape === 'circle'
          ? parsed.shape
          : 'rounded',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function BrandLogoProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LogoSettings>(() => loadStoredSettings());

  useEffect(() => {
    try {
      if (
        settings.src === DEFAULT_SETTINGS.src &&
        settings.fit === DEFAULT_SETTINGS.fit &&
        settings.shape === DEFAULT_SETTINGS.shape
      ) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      }
    } catch {
      // Ignore storage quota errors
    }

    const iconLink = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (iconLink) {
      iconLink.href = settings.src || DEFAULT_FAVICON;
    }
  }, [settings]);

  const updateSettings = useCallback((next: Partial<LogoSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  }, []);

  const resetLogo = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const value = useMemo<BrandLogoContextValue>(
    () => ({
      settings,
      updateSettings,
      resetLogo,
      isCustom: Boolean(settings.src),
    }),
    [settings, updateSettings, resetLogo],
  );

  return (
    <BrandLogoContext.Provider value={value}>
      {children}
    </BrandLogoContext.Provider>
  );
}

export function useBrandLogo() {
  const ctx = useContext(BrandLogoContext);
  if (!ctx) {
    throw new Error('useBrandLogo must be used inside BrandLogoProvider');
  }
  return ctx;
}

const SHAPE_CLASS: Record<LogoShape, string> = {
  rounded: 'rounded-[7px]',
  square: 'rounded-none',
  circle: 'rounded-full',
};

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  const ctx = useContext(BrandLogoContext);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const settings = ctx?.settings ?? DEFAULT_SETTINGS;
  const showCustom = Boolean(settings.src) && failedSrc !== settings.src;

  if (showCustom) {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden bg-[#0f1012] ${SHAPE_CLASS[settings.shape]} ${className}`}
      >
        <img
          src={settings.src}
          alt="KrowTech logo"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(settings.src)}
          className={`h-full w-full ${settings.fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#0f1012"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      <path
        d="M9.5 9.5v13M22 9.5L13 16l9 6.5"
        stroke="#f2f3f5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="9.5" r="2" fill="#5e6ad2" />
    </svg>
  );
}
