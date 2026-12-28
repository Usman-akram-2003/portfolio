import type { AppProject } from '../data/portfolio';

interface AppIconProps {
  project: Pick<AppProject, 'id' | 'name' | 'logoSrc'>;
  size?: 'sm' | 'md' | 'lg';
}

export function AppIcon({ project, size = 'md' }: AppIconProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-[10px]'
      : size === 'lg'
        ? 'h-14 w-14 rounded-[15px]'
        : 'h-11 w-11 rounded-[12px]';

  if (project.logoSrc) {
    return (
      <div
        className={`${sizeClass} shrink-0 overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/8 select-none`}
      >
        <img
          src={project.logoSrc}
          alt={`${project.name} app icon`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} flex shrink-0 items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/6 select-none`}
      style={{
        background: 'linear-gradient(145deg, #F59E0B 0%, #D97706 100%)',
      }}
    >
      <svg viewBox="0 0 28 28" className="h-[60%] w-[60%]" fill="none">
        <path
          d="M14 5.5A5.5 5.5 0 0 0 10.5 15.3V17.5H17.5V15.3A5.5 5.5 0 0 0 14 5.5Z"
          fill="white"
        />
        <path
          d="M11.5 20.2H16.5M12.5 22.8H15.5"
          stroke="white"
          strokeOpacity="0.9"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
