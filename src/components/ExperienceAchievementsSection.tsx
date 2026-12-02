import { Award, BookOpen, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS, CERTIFICATIONS, EXPERIENCES } from '../data/portfolioData';

export function ExperienceAchievementsSection() {
  return (
    <section
      id="experience"
      className="border-t border-[#12203B]/10 bg-[#FAF8F4] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Experience & Achievements Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Experience Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#574986]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>05. Experience</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] sm:text-4xl">
              Leadership &amp; design practice
            </h2>

            <div className="mt-8 space-y-6">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.role}-${exp.organization}`}
                  className="rounded-2xl border border-[#12203B]/10 bg-white p-6"
                >
                  <p className="text-xs font-medium text-[#574986]">
                    {exp.organization}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12203B]">
                    {exp.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#42506B]">
                    {exp.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div id="achievements" className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#574986]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>06. Achievements</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] sm:text-4xl">
              Hackathons, authorship &amp; campus impact
            </h2>

            <div className="mt-8 divide-y divide-[#12203B]/10 rounded-2xl border border-[#12203B]/10 bg-white px-6">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#12203B]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#42506B]">{item.context}</p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#574986] whitespace-nowrap shrink-0 tabular-nums">
                    {item.dateOrTag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications Strip */}
        <motion.div
          id="certifications"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 border-t border-[#12203B]/10 pt-14"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#574986]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>07. Certifications</span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] sm:text-4xl">
            Verified learning &amp; credentials
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-[#12203B]/10 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#574986]">
                    {cert.issuer} <span aria-hidden="true">·</span>{' '}
                    <span className="font-mono tabular-nums">{cert.detail}</span>
                  </p>
                  <h3 className="mt-2.5 text-base font-semibold leading-snug text-[#12203B]">
                    {cert.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
