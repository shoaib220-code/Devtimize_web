import { Metadata } from 'next';
import { ProjectDetailContent } from '@/components/ProjectDetailContent';
import { projects } from '@/lib/projects-data';
import { getProjectContent } from '@/lib/project-content';
import { canonicalUrl } from '@/lib/seo';
import { ogImage } from '@/lib/og';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The project you are looking for does not exist.',
    };
  }

  const content = getProjectContent(slug);
  const title = `${project.name} — Case Study | Devtimize`;
  const description = content?.metaDescription ?? project.desc;
  const url = canonicalUrl(`/projects/${project.slug}`);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Thin case studies stay reachable and linked but are kept out of the index.
    robots: content?.indexable === false ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      images: ogImage(project.name, project.category),
      siteName: 'Devtimize',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage(project.name, project.category),
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetailContent slug={slug} />;
}
