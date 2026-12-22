import { Check, Copy, RotateCcw, Upload, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  BrandMark,
  type LogoFit,
  type LogoShape,
  useBrandLogo,
} from './BrandMark';

interface LogoEditorModalProps {
  open: boolean;
  onClose: () => void;
}

const MAX_FILE_BYTES = 2 * 1024 * 1024;
const FIT_OPTIONS: { id: LogoFit; label: string }[] = [
  { id: 'contain', label: 'Fit (Contain)' },
  { id: 'cover', label: 'Fill (Cover)' },
];
const SHAPE_OPTIONS: { id: LogoShape; label: string }[] = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'square', label: 'Square' },
  { id: 'circle', label: 'Circle' },
];

export function LogoEditorModal({ open, onClose }: LogoEditorModalProps) {
  const { settings, updateSettings, resetLogo, isCustom } = useBrandLogo();
  const [urlInput, setUrlInput] = useState(
    settings.src.startsWith('data:') ? '' : settings.src,
  );
  const [error, setError] = useState('');
  const [copiedPath, setCopiedPath] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Please choose a PNG, SVG, WebP, or JPG image file.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('Please use a logo file smaller than 2 MB (SVG or compressed PNG works best).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setError('');
        setUrlInput('');
        updateSettings({ src: reader.result });
      }
    };
    reader.onerror = () => {
      setError('Could not read that file. Try another image.');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      resetLogo();
      setError('');
      return;
    }
    if (
      !trimmed.startsWith('https://') &&
      !trimmed.startsWith('http://') &&
      !trimmed.startsWith('/') &&
      !trimmed.startsWith('data:image/')
    ) {
      setError('Enter a valid image path (like /logo.png) or https:// URL.');
      return;
    }
    setError('');
    updateSettings({ src: trimmed });
  };

  const handleCopySnippet = async () => {
    const snippet = `export const DEFAULT_CUSTOM_LOGO_URL = '/logo.png';`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedPath(true);
      window.setTimeout(() => setCopiedPath(false), 2000);
    } catch {
      setCopiedPath(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090a]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-panel-enter w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0f1012] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0c0d0f] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="logo-editor-title"
              className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#f2f3f5]"
            >
              Customize KrowTech logo
            </h2>
            <p className="mt-0.5 text-[12px] text-[#8b92a0]">
              Updates navbar, footer, and browser favicon live.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close logo editor"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-[#a1a7b3] transition-colors hover:bg-[#1d1f24] hover:text-[#f2f3f5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#08090a] p-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <span className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#f2f3f5]">
                KrowTech
              </span>
            </div>
            <span className="text-[12px] text-[#7c8391]">
              {isCustom ? 'Custom logo active' : 'Default emblem'}
            </span>
          </div>

          <div className="space-y-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/svg+xml,image/webp,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#5e6ad2] px-4 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#707ce0]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Upload logo (SVG, PNG, WebP)</span>
            </button>

            <div className="flex gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Or paste /logo.png or https:// URL"
                className="min-h-[42px] flex-1 rounded-lg border border-white/[0.1] bg-[#08090a] px-3.5 text-[13px] text-[#f2f3f5] placeholder:text-[#666d7a] focus:border-[#5e6ad2] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyUrl}
                className="min-h-[42px] shrink-0 cursor-pointer rounded-lg border border-white/[0.1] bg-[#16171a] px-4 text-[13px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#1d1f24]"
              >
                Apply
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[12px] font-medium text-[#8b92a0]">Image fit</p>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/[0.08] bg-[#08090a] p-1">
                {FIT_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateSettings({ fit: option.id })}
                    className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-2 text-[12px] font-medium transition-colors ${
                      settings.fit === option.id
                        ? 'bg-[#1d1f24] text-[#f2f3f5]'
                        : 'text-[#8b92a0] hover:text-[#d1d5db]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-medium text-[#8b92a0]">Corner shape</p>
              <div className="grid grid-cols-3 gap-1 rounded-lg border border-white/[0.08] bg-[#08090a] p-1">
                {SHAPE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateSettings({ shape: option.id })}
                    className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-2 text-[12px] font-medium transition-colors ${
                      settings.shape === option.id
                        ? 'bg-[#1d1f24] text-[#f2f3f5]'
                        : 'text-[#8b92a0] hover:text-[#d1d5db]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-[13px] text-red-200"
            >
              {error}
            </p>
          )}

          <div className="space-y-2 border-t border-white/[0.08] pt-4">
            <p className="text-[12px] leading-[1.6] text-[#8b92a0]">
              For a permanent change in your exported repo, drop your file into{' '}
              <code className="font-mono text-[#d1d5db]">public/logo.png</code> and update{' '}
              <code className="font-mono text-[#d1d5db]">src/components/BrandMark.tsx</code>:
            </p>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#08090a] px-3 py-2">
              <code className="truncate font-mono text-[12px] text-[#a1a7b3]">
                DEFAULT_CUSTOM_LOGO_URL = &apos;/logo.png&apos;;
              </code>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded px-2 py-1 text-[12px] text-[#a1a7b3] transition-colors hover:bg-white/[0.06] hover:text-[#f2f3f5]"
              >
                {copiedPath ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#707ce0]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                resetLogo();
                setUrlInput('');
                setError('');
              }}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-[13px] text-[#8b92a0] transition-colors hover:text-[#f2f3f5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset to default</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] cursor-pointer rounded-lg border border-white/[0.1] bg-[#16171a] px-4 text-[13px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#1d1f24]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
