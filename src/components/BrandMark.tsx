import { useState } from 'react';

/**
 * Ganti logo KrowTech di sini (cukup edit di VS Code):
 * 1. Taruh file logomu di folder `public/` (mis. `public/logo.png` atau `public/logo.svg`).
 * 2. Ubah `CUSTOM_LOGO_URL` di bawah menjadi `'/logo.png'` (sesuai nama filemu).
 *    Kalau di-deploy ke subpath GitHub Pages (mis. `/KrowTech/`), pakai:
 *    `export const CUSTOM_LOGO_URL = `${import.meta.env.BASE_URL}logo.png`;`
 * 3. Biarkan `''` untuk memakai emblem SVG bawaan.
 */
export const CUSTOM_LOGO_URL = `${import.meta.env.BASE_URL}logo.webp`;
const LOGO_FIT: 'contain' | 'cover' = 'contain';
const LOGO_SHAPE: 'rounded' | 'square' | 'circle' = 'rounded';

const SHAPE_CLASS = {
  rounded: 'rounded-[7px]',
  square: 'rounded-none',
  circle: 'rounded-full',
} as const;

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (CUSTOM_LOGO_URL && !imgFailed) {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden bg-[#0f1012] ${SHAPE_CLASS[LOGO_SHAPE]} ${className}`}
      >
        <img
          src={CUSTOM_LOGO_URL}
          alt="KrowTech logo"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full ${LOGO_FIT === 'cover' ? 'object-cover' : 'object-contain'}`}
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
