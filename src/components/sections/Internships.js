'use client';

import ExperienceSection from './Experience';
import { internships } from '@/utils/portfolioData';

export default function Internships() {
  return (
    <ExperienceSection
      id="internships"
      title="Internships &"
      accentWord="Leadership."
      subtitle="Applied security internships, thread-safe Python engineering, and university technical leadership."
      items={internships}
      theme="obsidian"
    />
  );
}
