"use client";

import { ArrowUpRight, Info } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_CONTENT } from "@/data/profile";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const { projectsSection } = PORTFOLIO_CONTENT[locale];

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-b border-[#E4E4E7] bg-[#FFFFFF] py-14 sm:py-20 lg:py-24 dark:border-[#27272A] dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#1D4ED8] uppercase dark:text-[#3B82F6]">
            {projectsSection.eyebrow}
          </p>
          <h2
            id="projetos-titulo"
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#09090B] sm:text-4xl dark:text-[#FAFAFA]"
          >
            {projectsSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {projectsSection.subtitle}
          </p>
        </div>

        {/* Two Organized Subgroups inside #projetos */}
        <div className="mt-10 space-y-12 lg:mt-12 lg:space-y-16">
          {projectsSection.groups.map((group, groupIndex) => {
            const groupProjects = projectsSection.items.filter(
              (project) => project.group === group.id
            );

            if (groupProjects.length === 0) return null;

            const groupHeadingId = `projetos-grupo-${group.id}`;

            return (
              <div
                key={group.id}
                role="group"
                aria-labelledby={groupHeadingId}
                className={
                  groupIndex > 0
                    ? "border-t border-[#E4E4E7] pt-10 lg:pt-12 dark:border-[#27272A]"
                    : undefined
                }
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      id={groupHeadingId}
                      className="text-lg font-bold tracking-tight text-[#09090B] sm:text-xl dark:text-[#FAFAFA]"
                    >
                      {group.title}
                    </h3>
                    <span
                      aria-label={`${groupProjects.length} ${projectsSection.a11y.projectsCountLabel}`}
                      className="rounded-md border border-[#E4E4E7] bg-[#F8FAFC] px-2 py-0.5 font-mono text-xs font-medium text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]"
                    >
                      {String(groupProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {group.subtitle}
                  </p>
                </div>

                {group.note && (
                  <div
                    role="note"
                    aria-label={projectsSection.a11y.showcaseNoteLabel}
                    className="mt-4 flex items-start gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/70 px-4 py-3 text-xs leading-relaxed text-[#1E3A8A] sm:text-sm dark:border-[#1D4ED8]/40 dark:bg-[#172554]/30 dark:text-[#BFDBFE]"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="mr-2 inline-flex rounded border border-[#BFDBFE] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#1D4ED8] dark:border-[#1D4ED8]/50 dark:bg-[#09090B]/70 dark:text-[#93C5FD]">
                        {group.note.badge}
                      </span>
                      <span>{group.note.textBeforeCode}</span>
                      <code className="rounded bg-[#DBEAFE]/80 px-1.5 py-0.5 font-mono text-[0.9em] text-[#1D4ED8] dark:bg-[#1E3A8A]/60 dark:text-[#93C5FD]">
                        {group.note.codeRef}
                      </code>
                      <span>{group.note.textAfterCode}</span>
                    </p>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
                  {groupProjects.map((project) => {
                    const projectHeadingId = `projeto-${project.id}`;

                    return (
                      <article
                        key={project.id}
                        aria-labelledby={projectHeadingId}
                        className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F8FAFC] p-5 transition-colors hover:border-[#1D4ED8] sm:p-7 dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-[#3B82F6]"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                              {project.category}
                            </span>
                            <span className="inline-flex rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-xs font-medium text-[#1D4ED8] dark:border-[#1D4ED8]/50 dark:bg-[#172554]/50 dark:text-[#60A5FA]">
                              {project.badge}
                            </span>
                          </div>

                          <h4
                            id={projectHeadingId}
                            className="mt-4 text-xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]"
                          >
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} (${projectsSection.a11y.opensInNewTab})`}
                              className="transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:hover:text-[#3B82F6] dark:focus-visible:outline-[#3B82F6]"
                            >
                              {project.title}
                            </a>
                          </h4>

                          <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-[15px] dark:text-[#A1A1AA]">
                            {project.description}
                          </p>

                          <ul
                            aria-label={projectsSection.a11y.technologiesLabel}
                            className="mt-5 flex flex-wrap gap-1.5"
                          >
                            {project.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E4E4E7] pt-4 dark:border-[#27272A]">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.linkLabel}: ${project.title} (${projectsSection.a11y.opensInNewTab})`}
                            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] dark:text-[#3B82F6] dark:hover:text-[#60A5FA] dark:focus-visible:outline-[#3B82F6]"
                          >
                            <span>{project.linkLabel}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>

                          {project.secondaryLink &&
                            project.secondaryLinkLabel && (
                              <a
                                href={project.secondaryLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.secondaryLinkLabel}: ${project.title} (${projectsSection.a11y.opensInNewTab})`}
                                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#52525B] transition-colors hover:text-[#09090B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] dark:focus-visible:outline-[#3B82F6]"
                              >
                                <GitHubIcon className="h-4 w-4 shrink-0" />
                                <span>{project.secondaryLinkLabel}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 opacity-75"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
