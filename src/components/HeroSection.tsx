import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { downloadActiveResume } from '../utils/resumeStorage';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadActiveResume();
    } finally {
      window.setTimeout(() => setDownloading(false), 300);
    }
  };

  return (
    <section
      id="top"
      className="border-b border-[#12203B]/10 bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4] to-[#F3EFFA]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#574986]">
                {PORTFOLIO_PROFILE.university} <span aria-hidden="true">·</span>{' '}
                {PORTFOLIO_PROFILE.location}
              </p>

              <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-[#12203B] text-balance sm:text-6xl lg:text-[4rem]">
                {PORTFOLIO_PROFILE.heroName}
              </h1>

              <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#12203B] sm:text-lg">
                {PORTFOLIO_PROFILE.headline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#42506B]">
                {PORTFOLIO_PROFILE.introduction}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#12203B] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1D3158]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#12203B]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#12203B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#12203B]/40 hover:bg-[#EFEBF9] disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-[#574986]" aria-hidden="true" />
                {downloading ? 'Preparing PDF...' : 'Download Resume'}
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#12203B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0F6]"
              >
                <Mail className="h-4 w-4 text-[#574986]" aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#12203B]/10 bg-[#EAE4F6] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt={PORTFOLIO_PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#EFEBF9] via-[#FAF8F4] to-[#E2DAF5] p-8 text-center">
                  <span className="font-serif text-5xl font-semibold text-[#12203B]">
                    SMB
                  </span>
                  <span className="mt-2 text-sm font-medium text-[#42506B]">
                    {PORTFOLIO_PROFILE.fullName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Credential Strip below Split Hero */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#12203B]/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#574986]">Academic Program</p>
            <p className="mt-1 text-sm font-semibold text-[#12203B]">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#574986]">REVA University CGPA</p>
            <p className="mt-1 font-mono text-sm font-medium text-[#12203B] tabular-nums">
              {PORTFOLIO_PROFILE.cgpa} / 10.00
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#574986]">Published Author</p>
            <p className="mt-1 text-sm font-semibold text-[#12203B]">
              The Goddess You Forgot You Were
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#574986]">Leadership Role</p>
            <p className="mt-1 text-sm font-semibold text-[#12203B]">
              Marketing Head · MIMO (Vision Print)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
