import type { Metadata } from 'next';
import PageTransition from '@/components/PageTransition';
import ProjectsClient from '@/components/ProjectsClient';
import GithubReposSection from '@/components/GithubReposSection';
import { getGithubRepos } from '@/lib/github';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack web apps, GIS spatial mapping, C++ game engineering, and live-synced GitHub repositories by Zikri Rausyan.',
};

export default async function ProjectsPage() {
  const githubData = await getGithubRepos();

  return (
    <PageTransition>
      <div className="swiss-shell">
        <ProjectsClient />
        <GithubReposSection initialData={githubData} />
      </div>
    </PageTransition>
  );
}
