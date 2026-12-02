import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-t border-[#12203B]/10 bg-[#FAF8F4] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#574986]">03. Technical Skills</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] text-balance sm:text-4xl">
              Languages, frontend engineering, and creative tools
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#12203B]/10 bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-[#12203B] text-[#FAF8F4]'
                  : 'text-[#42506B] hover:bg-[#EFEBF9] hover:text-[#12203B]'
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedCategory === group.id
                    ? 'bg-[#12203B] text-[#FAF8F4]'
                    : 'text-[#42506B] hover:bg-[#EFEBF9] hover:text-[#12203B]'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1
              ? 'max-w-xl'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visibleGroups.map((group, idx) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#12203B]/10 bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-baseline justify-between border-b border-[#12203B]/10 pb-3">
                <h3 className="text-base font-semibold text-[#12203B]">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-[#574986] tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              <ul className="mt-4 divide-y divide-[#12203B]/8">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-[#42506B] transition-colors duration-150 hover:text-[#12203B]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
