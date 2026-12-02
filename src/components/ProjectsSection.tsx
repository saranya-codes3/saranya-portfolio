import { ArrowUpRight, Code2, Eye, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE4F6]">
      {!imgError ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFEBF9] to-[#FAF8F4] p-6 text-center">
          <Code2 className="h-7 w-7 text-[#574986]" aria-hidden="true" />
          <p className="mt-2 font-serif text-xl font-semibold text-[#12203B]">
            {project.title}
          </p>
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="border-t border-[#12203B]/10 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#574986]">04. Selected Projects</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] text-balance sm:text-4xl">
            Software applications built with clarity and purpose
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#12203B]/10 bg-[#FAF8F4] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#12203B]/25"
            >
              <div>
                <ProjectVisual project={project} />

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#574986]">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#12203B]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#42506B]">
                    {project.summary}
                  </p>
                </div>

                {/* Unboxed tech stack metadata separated by typographic dots */}
                <p className="mt-4 text-xs font-medium text-[#574986]">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#12203B]/10 pt-4">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#12203B] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D3158]"
                  >
                    Visit Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#12203B] px-3.5 py-2 text-xs font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D3158]"
                  >
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#12203B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFEBF9]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#574986]" aria-hidden="true" />
                  Details
                </button>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Lightbox / Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12203B]/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#12203B]/15 bg-[#FAF8F4] shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#12203B]/10 bg-white px-6 py-4">
              <div>
                <p className="text-xs font-medium text-[#574986]">
                  {activeProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 font-serif text-2xl font-semibold text-[#12203B]"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#12203B]/15 bg-white text-[#12203B] transition-colors duration-150 hover:bg-[#EFEBF9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAE4F6]">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#42506B]">
                {activeProject.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#42506B]">
                {activeProject.scopeNote}
              </p>

              <div className="mt-5 border-t border-[#12203B]/10 pt-4">
                <p className="text-xs font-medium text-[#574986]">Technologies</p>
                <p className="mt-1 text-sm font-medium text-[#12203B]">
                  {activeProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="min-h-[40px] rounded-lg border border-[#12203B]/20 bg-white px-4 py-2 text-xs font-medium text-[#12203B] transition-colors duration-150 hover:bg-[#EFEBF9]"
                >
                  Close
                </button>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#12203B] px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3158]"
                  >
                    Visit Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#12203B] px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3158]"
                  >
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
