import { STUDIO_PRINCIPLES, TEAM } from '../data/krowtechData';

export function StudioAndTeamSection() {
  return (
    <>
      <section id="studio" className="border-b border-white/[0.06] py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[#8b92a0]">Studio</p>
              <h2 className="mt-2 font-display text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#f2f3f5]">
                Small team. Big ideas.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-[44ch] font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.35] tracking-[-0.02em] text-[#f2f3f5]">
                KrowTech is an independent digital studio focused on building modern websites and digital experiences that are fast, functional, and designed to make an impact.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
                {STUDIO_PRINCIPLES.map((principle) => (
                  <div key={principle.title}>
                    <h3 className="font-display text-[15px] font-semibold text-[#f2f3f5]">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#a1a7b3]">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="border-b border-white/[0.06] py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#8b92a0]">Team</p>
              <h2 className="mt-2 font-display text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#f2f3f5]">
                The people building KrowTech.
              </h2>
            </div>
            <p className="font-mono text-[13px] tabular-nums text-[#7c8391]">03 members</p>
          </div>

          <ul className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {TEAM.map((member) => (
              <li
                key={member.name}
                className="grid grid-cols-1 items-center gap-4 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
              >
                <div className="flex items-center gap-4 sm:col-span-5">
                  <span className="w-6 shrink-0 font-mono text-[12px] tabular-nums text-[#7c8391]">
                    {member.number}
                  </span>
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#16171a] font-display text-[13px] font-semibold tracking-wide text-[#f2f3f5]"
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#f2f3f5]">
                    {member.name}
                  </h3>
                </div>

                <p className="text-[14px] font-medium text-[#d1d5db] sm:col-span-3">
                  {member.role}
                </p>

                <p className="text-[14px] leading-[1.55] text-[#8b92a0] sm:col-span-4 sm:text-right">
                  {member.focus}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
