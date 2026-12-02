import { notFound } from 'next/navigation';
import StudentPortfolio from '../StudentPortfolio';

const routeSections: Record<string, string> = {
  about: 'about',
  projects: 'interests',
  contact: 'contact',
  'ai-chat': 'skills',
  brand: 'about',
};

export function generateStaticParams() {
  return Object.keys(routeSections).map((slug) => ({ slug }));
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initialSection = routeSections[slug];
  if (!initialSection) notFound();
  return <StudentPortfolio initialSection={initialSection} />;
}
