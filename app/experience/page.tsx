import type { Metadata } from 'next';
import PageTransition from '@/components/PageTransition';
import ExperienceClient from '@/components/ExperienceClient';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Leadership roles at UPN Veteran Yogyakarta, technical workshops, and verified certifications of Zikri Rausyan.',
};

export default function ExperiencePage() {
  return (
    <PageTransition>
      <div className="swiss-shell">
        <ExperienceClient />
      </div>
    </PageTransition>
  );
}
