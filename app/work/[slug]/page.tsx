import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_DATA } from "@/components/portfolio/data";
import { CaseStudy } from "@/components/site/case-study/CaseStudy";
import { cldOgImage } from "@/lib/cloudinary";
import { caseStudies, getCaseStudy, summaryOf } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Only projects with a `slug` in data.ts get a page; everything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return {};
  const title = `${project.name} case study`;
  const description = summaryOf(project);
  const image = project.images[0] ? cldOgImage(project.images[0]) : "/og-image.png";
  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description,
      url: `/work/${project.slug}`,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: `${project.name} screenshot` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: summaryOf(project),
    url: `${SITE_URL}/work/${project.slug}`,
    image: project.images[0],
    keywords: project.tags.join(", "),
    author: { "@type": "Person", name: PORTFOLIO_DATA.personalInfo.name, url: SITE_URL },
    ...(project.link ? { sameAs: project.link } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudy project={project} />
    </>
  );
}
