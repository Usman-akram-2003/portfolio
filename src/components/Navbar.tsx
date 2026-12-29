import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Craft', href: '#craft' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#FBFBFD]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#1D1D1F] transition-opacity hover:opacity-80"
        >
          <img
            src={PROFILE.avatarSrc}
            alt={PROFILE.name}
            className="h-8 w-8 rounded-full object-cover object-[center_24%] ring-1 ring-black/10"
          />
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="rounded-full bg-[#1D1D1F] px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-[#333336] active:scale-[0.98]"
          >
            Start a project
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-black/5 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-[#FBFBFD] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#1D1D1F]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#1D1D1F] px-5 py-2.5 text-[14px] font-medium text-white"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
