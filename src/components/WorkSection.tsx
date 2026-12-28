import { useState } from 'react';
import { ArrowUpRight, Download, Monitor, PlayCircle, Smartphone } from 'lucide-react';
import { PROJECTS, type AppProject, type Platform } from '../data/portfolio';
import { AppIcon } from './AppIcon';
import { AppPreview } from './AppPreview';

type FilterOption = 'All' | Platform;

const FILTERS: FilterOption[] = ['All', 'Dual-App Suite', 'Windows', 'Android', 'Flutter'];

interface WorkSectionProps {
  onSelectProject: (project: AppProject, initialPart?: string) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.platforms.includes(selectedFilter));

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const gridProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="work" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
              Selected Work
            </p>
            <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[42px]">
              Apps &amp; dual-platform suites.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-black/[0.06] bg-[#F5F5F7] p-1"
            role="tablist"
            aria-label="Filter apps by platform"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Dual-App Suites (FastDL Suite & EduSync Scheduler Suite) */}
        <div className="mt-10 space-y-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="group grid cursor-pointer grid-cols-1 items-center gap-10 overflow-hidden rounded-[32px] border border-black/[0.06] bg-[#F5F5F7] p-7 transition-all duration-300 hover:border-black/[0.12] hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.12)] sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <AppIcon project={project} size="lg" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#86868B]">
                        {project.category} · {project.year}
                      </span>
                      {project.badge && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            backgroundColor: `${project.accentColor}14`,
                            color: project.accentColor,
                          }}
                        >
                          {project.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-0.5 text-[28px] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[34px]">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-[16.5px] leading-[1.55] text-[#424245]">
                  {project.tagline}
                </p>

                {/* Two-App Breakdown inside the Suite */}
                {project.suiteApps && (
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.suiteApps.map((sub, idx) => {
                      const isAndroid = sub.platform.toLowerCase().includes('android') ||
                        sub.platform.toLowerCase().includes('kotlin');
                      return (
                        <div
                          key={sub.name}
                          className="rounded-2xl border border-black/[0.06] bg-white p-3.5"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6E6E73]">
                            {isAndroid ? (
                              <Smartphone className="h-3.5 w-3.5 text-[#1D1D1F]" />
                            ) : (
                              <Monitor className="h-3.5 w-3.5 text-[#1D1D1F]" />
                            )}
                            <span>
                              App 0{idx + 1} · {sub.platform}
                            </span>
                          </div>
                          <div className="mt-1 text-[13.5px] font-semibold text-[#1D1D1F]">
                            {sub.name}
                          </div>
                          <p className="mt-1 text-[12px] leading-[1.5] text-[#6E6E73]">
                            {sub.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Direct Windows & Android Downloads (for FastDL) */}
                {project.downloads && project.downloads.length > 0 && (
                  <div
                    className="mt-5 flex flex-wrap gap-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.downloads.map((dl) => (
                      <a
                        key={dl.label}
                        href={dl.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#1D1D1F] transition-all hover:border-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{dl.label}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Footer stats + Case Study CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/[0.06] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#424245]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.demoDuration && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project, 'Demo Video');
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span>Watch Demo ({project.demoDuration})</span>
                      </button>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2 text-[13px] font-medium text-white transition-transform group-hover:scale-[1.02]">
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-6">
                <div className="w-full transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <AppPreview project={project} size="featured" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Standalone Mobile Apps Grid (Habit Tracker & Street Light Manager) */}
        {gridProjects.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#F5F5F7] transition-all duration-300 hover:border-black/[0.12] hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.12)]"
              >
                {/* Top copy */}
                <div className="p-7 pb-4 sm:p-8 sm:pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <AppIcon project={project} size="md" />
                      <div>
                        <h3 className="text-[21px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                          {project.name}
                        </h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#6E6E73]">
                          <span>{project.primaryPlatform}</span>
                          <span>·</span>
                          <span className="font-medium text-[#1D1D1F]">{project.statPrimary}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.07] bg-white text-[#1D1D1F] transition-all group-hover:bg-[#1D1D1F] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.55] text-[#424245]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/85 px-2.5 py-1 text-[11.5px] font-medium text-[#6E6E73] ring-1 ring-black/[0.05]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Real App UI Stage */}
                <div
                  className="relative mt-2 flex justify-center px-6 pb-8 pt-6"
                  style={{
                    background: `linear-gradient(180deg, transparent 0%, ${project.surfaceTint} 100%)`,
                  }}
                >
                  <div className="w-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <AppPreview project={project} size="card" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
