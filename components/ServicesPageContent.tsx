import { services } from '@/lib/services-data';
import { servicesFaqs } from '@/lib/services-faq';
import { PageIntro } from '@/components/seo/PageIntro';
import { PageCta } from '@/components/ui/PageCta';
import { Faq } from '@/components/home/Faq';
import { ServiceStack } from '@/components/ServiceStack';

export const ServicesPageContent = () => (
  <>
    <PageIntro kicker="Our expertise" h1="Specialized services." trail={[{ name: 'Services', path: '/services' }]}>
      <p>A full suite of digital services built by one senior team: from websites and apps to AI and cloud, with clear prices up front.</p>
    </PageIntro>
    <section className="bg-paper pb-24 pt-14 md:pt-20">
      <div className="container-x"><ServiceStack services={services} /></div>
    </section>
    <Faq items={servicesFaqs} heading="Common questions about our services." />
    <PageCta />
  </>
);
