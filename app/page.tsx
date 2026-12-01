import { PORTFOLIO_DATA } from "@/components/portfolio/data";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { ExperienceList } from "@/components/site/ExperienceList";
import { FeaturedProject } from "@/components/site/FeaturedProject";
import { Hero } from "@/components/site/Hero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectIndex } from "@/components/site/ProjectIndex";
import { Reviews } from "@/components/site/Reviews";
import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

const { personalInfo, sections, skillGroups } = PORTFOLIO_DATA;

// Structured data so search engines understand who you are.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: SITE_URL,
  image: `${SITE_URL}${personalInfo.avatarUrl}`,
  email: `mailto:${personalInfo.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  knowsAbout: skillGroups.flatMap((g) => g.items),
  sameAs: [personalInfo.github, personalInfo.upwork, personalInfo.fiverr, personalInfo.linkedin],
};

export default function Home() {
  const [featured, ...others] = projects;
  const cards = others.slice(0, 2);
  const indexed = others.slice(2);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {PORTFOLIO_DATA.hero.visible && <Hero />}

      {sections.projects.visible && featured && (
        <>
          <FeaturedProject project={featured} />
          <section aria-label="More work" className="py-20 md:py-40">
            <div className="wrap">
              <div className="grid gap-16 md:grid-cols-2 md:gap-12 lg:gap-16">
                {cards.map((p, i) => (
                  <ProjectCard
                    key={p.name}
                    project={p}
                    className={i === 1 ? "md:mt-28" : ""}
                  />
                ))}
              </div>
              <ProjectIndex projects={indexed} />
            </div>
          </section>
        </>
      )}

      {sections.experience.visible && <ExperienceList />}
      {sections.about.visible && <About />}
      {sections.testimonials.visible && <Reviews />}
      {sections.contact.visible && <Contact />}
    </main>
  );
}
