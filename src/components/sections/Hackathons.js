'use client';

import ExperienceSection from './Experience';
import { hackathons } from '@/utils/portfolioData';

export default function Hackathons() {
  return (
    <ExperienceSection
      id="hackathons"
      title="Hackathons &"
      accentWord="Finals."
      subtitle="High-pressure prototypes engineered for offline resilience, real-time vision, and emergency dispatch."
      items={hackathons}
      theme="vermilion"
    />
  );
}
