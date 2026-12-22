import { Check } from 'lucide-react';
import { PROCESS_STEPS, SERVICES } from '../data/krowtechData';

export function ServicesSection() {
  const [webService, uiuxService, digitalService] = SERVICES;

  return (
    <section id="services" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#8b92a0]">Capabilities</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#f2f3f5]">
            Focused engineering and interface design under one roof.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#a1a7b3]">
            No bloated agency packages. We concentrate on the three disciplines that turn ideas into dependable digital products.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Marquee Web Development card spanning 2 columns */}
          <article className="flex flex-col justify-between gap-8 rounded-xl border border-white/[0.08] bg-[#0f1012] p-7 sm:p-8 lg:col-span-2">
            <div>
              <p className="font-mono text-[12px] tabular-nums text-[#5e6ad2]">
                {webService.number} · Engineering
              </p>
              <h3 className="mt-2.5 font-display text-[24px] font-semibold tracking-[-0.025em] text-[#f2f3f5]">
                {webService.title}
              </h3>
              <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[#a1a7b3]">
                {webService.description}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
              {webService.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#d1d5db]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5e6ad2]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* UI/UX Design compact card */}
          <article className="flex flex-col justify-between gap-8 rounded-xl border border-white/[0.08] bg-[#0f1012] p-7 sm:p-8">
            <div>
              <p className="font-mono text-[12px] tabular-nums text-[#5e6ad2]">
                {uiuxService.number} · Interface
              </p>
              <h3 className="mt-2.5 font-display text-[24px] font-semibold tracking-[-0.025em] text-[#f2f3f5]">
                {uiuxService.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#a1a7b3]">
                {uiuxService.description}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-white/[0.07] pt-6">
              {uiuxService.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#d1d5db]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5e6ad2]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Digital Solutions + 4-step workflow spanning full row */}
          <article className="grid grid-cols-1 gap-8 rounded-xl border border-white/[0.08] bg-[#0f1012] p-7 sm:p-8 lg:col-span-3 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[12px] tabular-nums text-[#5e6ad2]">
                  {digitalService.number} · Custom Systems
                </p>
                <h3 className="mt-2.5 font-display text-[24px] font-semibold tracking-[-0.025em] text-[#f2f3f5]">
                  {digitalService.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#a1a7b3]">
                  {digitalService.description}
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/[0.07] pt-5">
                {digitalService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#d1d5db]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5e6ad2]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/[0.07] pt-7 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-[13px] font-medium text-[#8b92a0]">How we work together</p>
              <div className="mt-5 grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8 sm:gap-y-7">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.step} className="py-4 first:pt-0 sm:border-t sm:border-white/[0.07] sm:py-0 sm:pt-4">
                    <p className="font-mono text-[12px] tabular-nums text-[#7c8391]">{step.step}</p>
                    <h4 className="mt-1.5 font-display text-[17px] font-semibold tracking-[-0.015em] text-[#f2f3f5]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#a1a7b3]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
