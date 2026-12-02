"use client";

import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PORTFOLIO_CONTENT,
  PROFILE,
  buildWhatsAppUrl,
} from "@/data/profile";
import {
  Freelas99Icon,
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/BrandIcons";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function HeroSection() {
  const { locale } = useLanguage();
  const content = PORTFOLIO_CONTENT[locale];
  const whatsappUrl = buildWhatsAppUrl(content.whatsappDefaultMessage);

  return (
    <section
      id="inicio"
      className="border-b border-[#E4E4E7] bg-[#FFFFFF] py-12 sm:py-20 lg:py-24 dark:border-[#27272A] dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (7 cols): Human Introduction & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            {/* Discreet Blue Availability Badge */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-medium text-[#1D4ED8] dark:border-[#1D4ED8]/50 dark:bg-[#172554]/50 dark:text-[#60A5FA]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]"
              />
              <span>{content.hero.availability}</span>
            </div>

            {/* Strong Human Headline */}
            <h1 className="mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-[#09090B] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] xl:text-[3.5rem] dark:text-[#FAFAFA]">
              {content.hero.headline}
            </h1>

            {/* Direct Bio Paragraph */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:mt-6 sm:text-lg dark:text-[#A1A1AA]">
              {content.hero.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto sm:text-base dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] dark:focus-visible:outline-[#3B82F6]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{content.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={content.resume.href}
                download={content.resume.downloadName}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto sm:text-base dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6] dark:focus-visible:outline-[#3B82F6]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Direct Clean Links with Icon + Label */}
            <div className="mt-6 flex flex-wrap items-center gap-2 sm:mt-7">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:border-[#1D4ED8] hover:text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-[#3B82F6] dark:hover:text-[#FAFAFA]"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:border-[#1D4ED8] hover:text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-[#3B82F6] dark:hover:text-[#FAFAFA]"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.freelasUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:border-[#1D4ED8] hover:text-[#09090B] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-[#3B82F6] dark:hover:text-[#FAFAFA]"
              >
                <Freelas99Icon className="h-4 w-4 shrink-0" />
                <span>99Freelas</span>
              </a>

              <CopyEmailButton variant="inline" />
            </div>
          </div>

          {/* Right Column (5 cols): Executive Profile Summary Card (No Photo) */}
          <div className="min-w-0 lg:col-span-5">
            <aside
              aria-label={PROFILE.name}
              className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#111114]"
            >
              <div className="flex items-center gap-3.5 border-b border-[#E4E4E7] bg-[#F8FAFC] px-6 py-5 dark:border-[#27272A] dark:bg-[#18181B]/60">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#09090B] font-mono text-sm font-bold tracking-tight text-white dark:bg-[#1D4ED8]"
                >
                  <span>MA</span>
                  <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#3B82F6] dark:bg-[#93C5FD]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#1D4ED8] sm:text-sm dark:text-[#3B82F6]">
                    {content.hero.profileRole}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#E4E4E7] px-6 dark:divide-[#27272A]">
                {content.hero.profileHighlights.map((item) => (
                  <div key={item.label} className="py-3.5">
                    <dt className="font-mono text-[11px] font-medium tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] bg-[#F8FAFC] px-6 py-3.5 dark:border-[#27272A] dark:bg-[#18181B]/60">
                <p className="flex items-center gap-1.5 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{content.hero.profileLocation}</span>
                </p>
                <span className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1D4ED8] dark:border-[#1D4ED8]/50 dark:bg-[#172554]/50 dark:text-[#60A5FA]">
                  {content.hero.profileExperienceTag}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
