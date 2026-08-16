import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/lib/cms/services';
import { projectsData } from '@/lib/cms/projects';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';
import { constructMetadata } from '@/lib/seo/metadata';

const serviceSlug = 'wedding-photo-editing';

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug(serviceSlug);
  if (!service) return constructMetadata({ title: 'Wedding Photo Editing' });

  return constructMetadata({
    title: `${service.title}`,
    description: service.summary,
    image: service.heroMedia.src
  });
}

export default function WeddingPhotoEditingPage() {
  const service = getServiceBySlug(serviceSlug);
  if (!service) notFound();

  const relatedProjects = projectsData.filter((p) => p.serviceSlug === serviceSlug);

  return <ServiceDetailView service={service} relatedProjects={relatedProjects} />;
}
