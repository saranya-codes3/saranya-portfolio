import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function AboutEducationSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* About Me */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#574986]">01. About Me</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] text-balance sm:text-4xl">
              Blending engineering discipline with creative direction
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#42506B]">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[#12203B]/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-[#574986]">Engineering</p>
                <p className="mt-1 text-sm font-medium text-[#12203B]">
                  Software Development &amp; AI/ML
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#574986]">Design</p>
                <p className="mt-1 text-sm font-medium text-[#12203B]">
                  Visual &amp; Creative Systems
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#574986]">Ventures</p>
                <p className="mt-1 text-sm font-medium text-[#12203B]">
                  Entrepreneurship &amp; Content
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div id="education" className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#12203B]/10 bg-[#FAF8F4] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#574986]">02. Education</p>
                <GraduationCap className="h-5 w-5 text-[#574986]" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#12203B]">
                {PORTFOLIO_PROFILE.university}
              </h3>
              <p className="mt-1 text-sm text-[#42506B]">Bangalore, Karnataka</p>

              <div className="mt-6 border-t border-[#12203B]/10 pt-6">
                <p className="text-xs font-medium text-[#574986]">Degree</p>
                <p className="mt-1.5 text-base font-semibold leading-snug text-[#12203B]">
                  {PORTFOLIO_PROFILE.degree}
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-[#EFEBF9] p-5">
                <p className="text-xs font-medium text-[#574986]">Current CGPA</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-semibold tracking-tight text-[#12203B] tabular-nums">
                    {PORTFOLIO_PROFILE.cgpa}
                  </span>
                  <span className="font-mono text-sm text-[#42506B] tabular-nums">
                    / 10.00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
