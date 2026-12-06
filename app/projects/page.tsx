import type { Metadata } from 'next';
import PageTransition from '@/components/PageTransition';
import ProjectsClient from '@/components/ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack web apps, GIS spatial mapping, and C++ game engineering projects by Zikri Rausyan.',
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="swiss-shell">
        <ProjectsClient />
      </div>
    </PageTransition>
  );
}
