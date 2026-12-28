import { useState } from 'react';
import { Download, Monitor, PlayCircle, Shield, Smartphone, UserCheck } from 'lucide-react';
import type { AppProject } from '../data/portfolio';

interface AppPreviewProps {
  project: AppProject;
  size?: 'card' | 'featured' | 'modal';
  initialPart?: string;
}

export function AppPreview({ project, size = 'card', initialPart }: AppPreviewProps) {
  const appParts = Array.from(
    new Set(project.screenshots.map((s) => s.appPart).filter(Boolean) as string[]),
  );
  const [selectedPart, setSelectedPart] = useState<string>(
    initialPart && appParts.includes(initialPart) ? initialPart : (appParts[0] ?? ''),
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleShots =
    appParts.length > 1
      ? project.screenshots.filter((s) => s.appPart === selectedPart)
      : project.screenshots;

  const safeIndex = activeIndex < visibleShots.length ? activeIndex : 0;
  const activeShot = visibleShots[safeIndex] ?? visibleShots[0];

  const handlePartChange = (part: string) => {
    setSelectedPart(part);
    setActiveIndex(0);
  };

  if (project.previewMode === 'pending' || !activeShot) {
    return (
      <div className="flex flex-col items-center">
        <div
          className={`relative mx-auto select-none ${
            size === 'modal' ? 'w-[218px]' : 'w-[216px]'
          }`}
        >
          <div className="relative rounded-[40px] bg-gradient-to-b from-[#2B2B2E] via-[#1C1C1E] to-[#262629] p-[9px] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.2),0_4px_14px_rgba(15,23,42,0.06)] ring-1 ring-black/15">
            <div className="relative flex aspect-[9/18] w-full flex-col items-center justify-center overflow-hidden rounded-[31px] bg-gradient-to-b from-[#FFFDF7] to-[#FEF7E6] px-5 text-center [transform:translateZ(0)]">
              <div className="absolute left-1/2 top-2.5 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#111113]" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/12 text-amber-600 ring-1 ring-amber-500/20">
                <Smartphone className="h-6 w-6" />
              </div>
              <div className="mt-4 text-[13px] font-semibold tracking-tight text-[#1D1D1F]">
                Installed on Mobile
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#6E6E73]">
                Real device screenshots will appear here once exported from your phone.
              </p>
              <span className="mt-4 rounded-full border border-amber-500/25 bg-white px-3 py-1 text-[10px] font-medium text-amber-800">
                No placeholder UI
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center">
      {/* Dual-App Switcher (e.g., Demo Video, Admin (Windows), Viewer (Android)) */}
      {appParts.length > 1 && (
        <div
          className="mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-black/[0.08] bg-white/95 p-1 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:rounded-full"
          onClick={(e) => e.stopPropagation()}
        >
          {appParts.map((part) => {
            const isActive = part === selectedPart;
            const lower = part.toLowerCase();
            const Icon = lower.includes('demo') || lower.includes('video')
              ? PlayCircle
              : lower.includes('admin side')
                ? Shield
                : lower.includes('employee')
                  ? UserCheck
                  : lower.includes('android')
                    ? Smartphone
                    : Monitor;
            return (
              <button
                key={part}
                type="button"
                onClick={() => handlePartChange(part)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-all ${
                  size === 'modal' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1 text-[11.5px]'
                } ${
                  isActive
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span>{part}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Desktop Studio Frame or Phone Hardware Bezel depending on active screenshot */}
      {activeShot.frame === 'desktop' ? (
        <div
          className={`w-full overflow-hidden rounded-2xl border border-black/10 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.22),0_4px_14px_rgba(15,23,42,0.06)] ${
            activeShot.darkBg ? 'bg-[#1C1E22]' : 'bg-white'
          }`}
        >
          {/* Minimalist Window Bar */}
          <div
            className={`flex items-center justify-between border-b px-3.5 py-2 ${
              activeShot.darkBg
                ? 'border-white/10 bg-[#181A1E] text-white/60'
                : 'border-black/6 bg-[#F5F5F7] text-[#6E6E73]'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/85" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/85" />
            </div>
            <span className="truncate px-2 text-[10.5px] font-medium tracking-tight">
              {activeShot.appPart ? `${project.name} · ${activeShot.appPart}` : project.name} —{' '}
              {activeShot.label}
            </span>
            <span className="w-8 shrink-0" />
          </div>

          <div
            onClick={(e) => {
              if (activeShot.mediaType === 'video') e.stopPropagation();
            }}
            className={`flex w-full items-center justify-center overflow-hidden ${
              activeShot.mediaType === 'video' ? 'aspect-video bg-[#0F1115]' : 'aspect-[16/10]'
            } ${
              activeShot.mediaType === 'video'
                ? ''
                : activeShot.darkBg
                  ? 'bg-[#1E2024]'
                  : 'bg-[#F8FAFC]'
            }`}
          >
            {activeShot.mediaType === 'video' && activeShot.src ? (
              <video
                key={activeShot.src}
                src={activeShot.src}
                poster={activeShot.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-contain"
              >
                Your browser does not support embedded MP4 playback.
              </video>
            ) : (
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                className="h-full w-full object-contain"
              />
            )}
          </div>
        </div>
      ) : (
        <div
          className={`relative mx-auto select-none ${
            size === 'featured'
              ? 'w-[224px] sm:w-[232px]'
              : size === 'modal'
                ? 'w-[208px]'
                : 'w-[214px]'
          }`}
        >
          <div className="relative rounded-[40px] bg-gradient-to-b from-[#2B2B2E] via-[#1C1C1E] to-[#262629] p-[8px] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22),0_4px_14px_rgba(15,23,42,0.08)] ring-1 ring-black/15">
            <div className="absolute -left-[2.5px] top-[72px] h-6 w-[2.5px] rounded-l bg-[#3A3A3D]" />
            <div className="absolute -left-[2.5px] top-[106px] h-9 w-[2.5px] rounded-l bg-[#3A3A3D]" />
            <div className="absolute -right-[2.5px] top-[116px] h-12 w-[2.5px] rounded-r bg-[#3A3A3D]" />

            <div
              className={`relative aspect-[9/18.2] w-full overflow-hidden rounded-[32px] [transform:translateZ(0)] ${
                activeShot.darkBg ? 'bg-[#121212]' : 'bg-white'
              }`}
            >
              {activeShot.src ? (
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#F8FAFF] to-[#EEF4FF] px-4 text-center">
                  <div className="absolute left-1/2 top-2.5 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#111113]" />

                  {project.logoSrc ? (
                    <img
                      src={project.logoSrc}
                      alt={project.name}
                      className="h-12 w-12 rounded-[14px] shadow-sm ring-1 ring-black/10"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-600">
                      <Smartphone className="h-6 w-6" />
                    </div>
                  )}

                  <div className="mt-3 text-[13px] font-semibold tracking-tight text-[#1D1D1F]">
                    {activeShot.pendingMeta?.title ?? project.name}
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium text-[#6E6E73]">
                    {activeShot.pendingMeta?.subtitle ?? 'Android App'}
                  </div>

                  {activeShot.pendingMeta?.features && (
                    <div className="mt-3 flex flex-wrap justify-center gap-1">
                      {activeShot.pendingMeta.features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-full border border-black/[0.07] bg-white px-2 py-0.5 text-[9.5px] font-medium text-[#424245]"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  )}

                  {activeShot.pendingMeta?.downloadUrl && (
                    <a
                      href={activeShot.pendingMeta.downloadUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#333336]"
                    >
                      <Download className="h-3 w-3" />
                      <span>{activeShot.pendingMeta.downloadLabel ?? 'Download APK'}</span>
                    </a>
                  )}

                  <p className="mt-3 text-[9.5px] leading-snug text-[#86868B]">
                    Drop Android screenshots into{' '}
                    <span className="font-mono text-[#424245]">public/apps/fastdl/</span> to show
                    them here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Real Screenshot Switcher Pills */}
      {visibleShots.length > 1 && (
        <div
          className="mt-4 flex flex-wrap justify-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {visibleShots.map((shot, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={shot.label}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                  active
                    ? 'text-white shadow-xs'
                    : 'border border-black/[0.08] bg-white/90 text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
                style={active ? { backgroundColor: project.accentColor } : undefined}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
