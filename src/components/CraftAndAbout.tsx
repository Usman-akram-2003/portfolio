import { CAPABILITIES, EXPERIENCE, PROFILE } from '../data/portfolio';

export function CraftAndAbout() {
  return (
    <>
      {/* Capabilities / Craft Section */}
      <section id="craft" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
              Craft &amp; Engineering
            </p>
            <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[42px]">
              Design precision meets native-grade performance.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.number}
                className="flex flex-col justify-between rounded-[26px] border border-black/[0.06] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.08)]"
              >
                <div>
                  <span className="font-serif text-[28px] italic text-[#86868B]">{cap.number}</span>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#6E6E73]">
                    {cap.description}
                  </p>
                </div>

                <ul className="mt-7 space-y-2 border-t border-black/[0.06] pt-5">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#424245]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1D1D1F]/35" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Experience Section */}
      <section id="about" className="scroll-mt-20 border-t border-black/[0.06] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Editorial Bio */}
            <div className="lg:col-span-6">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                About
              </p>
              <blockquote className="mt-4 font-serif text-[32px] leading-[1.2] tracking-[-0.01em] text-[#1D1D1F] sm:text-[38px]">
                “{PROFILE.aboutLead}”
              </blockquote>

              <div className="mt-7 space-y-4 text-[15.5px] leading-[1.7] text-[#6E6E73]">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3.5 border-t border-black/[0.07] pt-6">
                <img
                  src={PROFILE.avatarSrc}
                  alt={PROFILE.name}
                  className="h-12 w-12 rounded-full object-cover object-[center_24%] ring-1 ring-black/10"
                />
                <div>
                  <div className="text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                    {PROFILE.name}
                  </div>
                  <div className="text-[13px] text-[#6E6E73]">{PROFILE.education}</div>
                </div>
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="lg:col-span-6 lg:pl-8">
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                Education &amp; Experience
              </p>

              <div className="mt-6 divide-y divide-black/[0.07]">
                {EXPERIENCE.map((item) => (
                  <div key={item.period} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                        {item.role}
                      </h3>
                      <span className="text-[13px] font-medium tabular-nums text-[#86868B]">
                        {item.period}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[14px] font-medium text-[#424245]">{item.org}</div>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#6E6E73]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
