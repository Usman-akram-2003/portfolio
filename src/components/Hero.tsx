import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-24">
      {/* Subtle studio top radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[420px] max-w-4xl rounded-full bg-gradient-to-b from-black/[0.03] to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Availability Pill */}
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#424245] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="text-black/20">·</span>
              <span className="text-[#6E6E73]">{PROFILE.education}</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="animate-fade-up-delay-1 mt-7 text-[42px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#1D1D1F] sm:text-[58px] lg:text-[66px]">
              {PROFILE.heroHeadlineStart}{' '}
              <span className="font-serif font-normal italic tracking-[-0.015em] text-[#1D1D1F]">
                {PROFILE.heroHeadlineItalic}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#6E6E73] sm:text-[18.5px]">
              {PROFILE.heroSubtitle}
            </p>

            {/* Actions */}
            <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3.5 text-[14.5px] font-medium text-white transition-all hover:bg-[#333336] active:scale-[0.98]"
              >
                <span>Explore Selected Apps</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-white px-6 py-3.5 text-[14.5px] font-medium text-[#1D1D1F] transition-all hover:border-black/20 hover:bg-[#F5F5F7] active:scale-[0.98]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4 text-[#6E6E73] transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Minimalist Studio Portrait Card */}
          <div className="animate-fade-up-delay-2 mx-auto w-full max-w-[320px] sm:max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[360px] xl:col-span-4">
            <div className="overflow-hidden rounded-[30px] border border-black/[0.07] bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18),0_4px_14px_rgba(15,23,42,0.04)]">
              <div className="aspect-[4/4.2] w-full overflow-hidden rounded-[22px] bg-[#F5F5F7]">
                <img
                  src={PROFILE.avatarSrc}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[center_24%]"
                />
              </div>
              <div className="flex items-center justify-between px-2.5 pb-1.5 pt-3">
                <div>
                  <div className="text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                    {PROFILE.name}
                  </div>
                  <div className="text-[12px] text-[#6E6E73]">{PROFILE.role}</div>
                </div>
                <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#424245]">
                  {PROFILE.location.split(',')[0]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="animate-fade-up-delay-3 mt-16 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-10 sm:mt-20 sm:grid-cols-4">
          {PROFILE.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="text-[28px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[32px]">
                {metric.value}
              </div>
              <div className="mt-1 text-[13px] font-medium text-[#6E6E73]">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Tip Pill */}
        <div className="mt-8 inline-flex items-center gap-2 text-[12.5px] text-[#86868B]">
          <Sparkles className="h-3.5 w-3.5 text-[#6E6E73]" />
          <span>Tip: Switch between real app screenshots using the tabs below each device preview.</span>
        </div>
      </div>
    </section>
  );
}
