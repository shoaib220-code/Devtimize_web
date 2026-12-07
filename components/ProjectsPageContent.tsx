import { projects } from '@/lib/projects-data';
import { PageIntro } from '@/components/seo/PageIntro';
import { PageCta } from '@/components/ui/PageCta';
import { ProjectsGrid } from '@/components/ProjectsGrid';

export const ProjectsPageContent = () => (
  <>
    <PageIntro kicker="Our portfolio" h1="Selected works." trail={[{ name: 'Projects', path: '/projects' }]}>
      <p>{projects.length} real projects: local business websites, web apps, mobile apps and AI tools. Open any one for the problem, what we built and the stack.</p>
    </PageIntro>
    <section className="bg-paper py-16 md:py-24">
      <div className="container-x">
        <ProjectsGrid projects={projects.map((p) => ({ slug: p.slug, name: p.name, category: p.category, desc: p.desc, image: p.image, stack: p.stack }))} />
      </div>
    </section>
    <PageCta />
  </>
);
