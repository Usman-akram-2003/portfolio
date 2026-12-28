import { useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Download,
  Globe,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { AppProject } from '../data/portfolio';
import { AppIcon } from './AppIcon';
import { AppPreview } from './AppPreview';

interface ProjectModalProps {
  project: AppProject | null;
  initialPart?: string;
  onClose: () => void;
}

export function ProjectModal({ project, initialPart, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[30px] border border-black/[0.08] bg-[#FBFBFD] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.3)]"
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/90 px-6 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3.5">
            <AppIcon project={project} size="md" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="modal-project-title"
                  className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]"
                >
                  {project.name}
                </h2>
                <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11.5px] font-medium text-[#6E6E73]">
                  {project.category} · {project.year}
                </span>
              </div>
              <p className="text-[13px] text-[#6E6E73]">{project.role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:bg-black/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
          {/* Genuine App Screenshot Column (pinned on desktop) */}
          <div
            className="flex flex-col items-center justify-center gap-4 border-b border-black/[0.06] px-6 py-6 lg:col-span-5 lg:border-b-0 lg:border-r"
            style={{ backgroundColor: project.surfaceTint }}
          >
            <div className="w-full text-center">
              <span className="inline-block rounded-full border border-black/[0.06] bg-white/85 px-3 py-1 text-[11.5px] font-medium text-[#6E6E73]">
                {project.demoDuration
                  ? 'Demo Video & Real Screenshots'
                  : project.screenshots.length > 0
                    ? 'Real App Screenshots'
                    : 'On-Device Mobile App'}
              </span>
            </div>

            <div className="w-full">
              <AppPreview
                key={`${project.id}-${initialPart ?? 'default'}`}
                project={project}
                size="modal"
                initialPart={initialPart}
              />
            </div>

            {/* Direct Downloads (Windows + Android) */}
            {project.downloads && project.downloads.length > 0 && (
              <div className="flex w-full flex-wrap justify-center gap-2">
                {project.downloads.map((dl) => (
                  <a
                    key={dl.label}
                    href={dl.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#333336]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{dl.label}</span>
                  </a>
                ))}
              </div>
            )}

            {/* External Action Links */}
            <div className="flex w-full flex-wrap justify-center gap-2">
              {project.links.website && (
                <a
                  href={project.links.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Website</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                    project.downloads?.length
                      ? 'border border-black/[0.1] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                      : 'bg-[#1D1D1F] text-white hover:bg-[#333336]'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{project.links.githubLabel ?? 'GitHub Repo'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {project.links.secondaryRepo && (
                <a
                  href={project.links.secondaryRepo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{project.links.secondaryRepo.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {project.links.statusBadge && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-[12.5px] font-medium text-[#424245]">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{project.links.statusBadge}</span>
                </span>
              )}
            </div>
          </div>

          {/* Case Study Details Column (independently scrollable on desktop) */}
          <div className="space-y-7 bg-white p-7 sm:p-9 lg:col-span-7 lg:overflow-y-auto">
            <div>
              <p className="text-[19px] font-medium leading-[1.45] tracking-[-0.015em] text-[#1D1D1F]">
                {project.tagline}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#6E6E73]">{project.summary}</p>
            </div>

            {/* Suite Breakdown Cards */}
            {project.suiteApps && (
              <div>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#86868B]">
                  Apps in This Suite
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.suiteApps.map((sub) => {
                    const isMobile =
                      sub.platform.toLowerCase().includes('android') ||
                      sub.platform.toLowerCase().includes('kotlin');
                    return (
                      <div
                        key={sub.name}
                        className="rounded-2xl border border-black/[0.06] bg-[#FBFBFD] p-4"
                      >
                        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#6E6E73]">
                          {isMobile ? (
                            <Smartphone className="h-3.5 w-3.5 text-[#1D1D1F]" />
                          ) : (
                            <Monitor className="h-3.5 w-3.5 text-[#1D1D1F]" />
                          )}
                          <span>{sub.platform}</span>
                        </div>
                        <div className="mt-1 text-[14.5px] font-semibold text-[#1D1D1F]">
                          {sub.name}
                        </div>
                        <p className="mt-1 text-[13px] leading-[1.55] text-[#6E6E73]">
                          {sub.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Impact Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-black/[0.05] bg-[#F5F5F7] p-4"
                >
                  <div className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-[#6E6E73]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Metadata strip */}
            <div className="grid grid-cols-2 gap-4 border-y border-black/[0.06] py-4 text-[13px] sm:grid-cols-3">
              <div>
                <div className="text-[#86868B]">Timeline</div>
                <div className="mt-0.5 font-medium text-[#1D1D1F]">{project.timeline}</div>
              </div>
              <div>
                <div className="text-[#86868B]">Platforms</div>
                <div className="mt-0.5 font-medium text-[#1D1D1F]">{project.primaryPlatform}</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-[#86868B]">Category</div>
                <div className="mt-0.5 font-medium text-[#1D1D1F]">{project.category}</div>
              </div>
            </div>

            {/* Narrative */}
            <div className="space-y-5">
              <div>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#86868B]">
                  The Challenge
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#424245]">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#86868B]">
                  Design &amp; Architecture
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#424245]">
                  {project.approach}
                </p>
              </div>

              <div>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#86868B]">
                  Engineering Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#424245]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: project.accentColor }}
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#86868B]">
                  Tech Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/[0.07] bg-[#FBFBFD] px-3 py-1 text-[12.5px] font-medium text-[#424245]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
