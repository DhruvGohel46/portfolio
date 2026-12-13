import { notFound } from 'next/navigation';
import { projects } from '@/utils/portfolioData';
import SpecimenDetail from '@/components/sections/SpecimenDetail';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) {
    return { title: 'Specimen Not Found | Dhruv Gohel' };
  }
  return {
    title: `${project.title} (${project.specimenCode}) | Dhruv Gohel`,
    description: project.desc,
  };
}

export default function SystemDossierPage({ params }) {
  const exists = projects.some((p) => p.id === params.id);
  if (!exists) {
    notFound();
  }
  return <SpecimenDetail projectId={params.id} />;
}
