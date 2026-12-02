import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#12203B]/10 bg-[#12203B] text-[#FAF8F4]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-serif text-xl font-semibold">
            {PORTFOLIO_PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#D5CEEC]">
            B.Tech CSE (AI &amp; ML) · {PORTFOLIO_PROFILE.university}, Bangalore
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#E8E2F7]">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-white">
            Resume
          </a>
          <a
            href={PORTFOLIO_PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO_PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-4 text-xs text-[#C6BFE0] sm:flex-row lg:px-8">
          <span>© 2026 {PORTFOLIO_PROFILE.fullName}. All rights reserved.</span>
          <span>Designed &amp; built with React &amp; TypeScript.</span>
        </div>
      </div>
    </footer>
  );
}
