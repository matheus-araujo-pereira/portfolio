import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SocialProofStackSection } from "@/components/SocialProofStackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { PORTFOLIO_CONTENT, PROFILE } from "@/data/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: "https://matheus-araujo-pereira.vercel.app",
  jobTitle: "Engenheiro de Software Java Pleno • Full Stack & UI/UX",
  description: PORTFOLIO_CONTENT.pt.hero.summary,
  email: `mailto:${PROFILE.email}`,
  telephone: "+55-79-99998-4882",
  knowsLanguage: ["pt-BR", "en"],
  worksFor: {
    "@type": "GovernmentOrganization",
    name: "Secretaria Municipal da Fazenda de Aracaju (SEMFAZ)",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Aracaju",
    addressRegion: "SE",
    addressCountry: "BR",
  },
  sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl, PROFILE.freelasUrl],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidade Federal de Sergipe",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Angular",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Oracle Database",
    "MySQL",
    "Docker",
    "Jenkins",
    "Playwright",
    "Vitest",
    "Figma",
    "UI/UX Design",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#09090B] dark:focus:bg-[#3B82F6] dark:focus:outline-[#FAFAFA]"
      >
        Pular para o conteúdo principal
      </a>
      <Header />
      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="flex-1 overflow-x-clip focus:outline-none"
      >
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <SocialProofStackSection />
        <ExperienceSection />
      </main>
      <ContactFooterSection />
    </>
  );
}
