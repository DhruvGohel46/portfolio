'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

export const ANOMALY_CATALOG = [
  {
    id: 'core-pulse',
    label: 'Sculptural Resonance',
    hint: 'Awaken the living 3D biomorphic organism at the threshold.',
  },
  {
    id: 'oculus-sun',
    label: 'Sanctuary Oculus',
    hint: 'Touch the vermilion core inside the Architectural Anatomy radar.',
  },
  {
    id: 'monolith-seal',
    label: 'Monolith Filament',
    hint: 'Inspect the suspended monolith sculpture near the threshold.',
  },
];

const BiosphereContext = createContext(null);

export function BiosphereProvider({ children }) {
  const [discovered, setDiscovered] = useState([]);
  const [recentDiscovery, setRecentDiscovery] = useState(null);
  const [pulseSignal, setPulseSignal] = useState(0);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeExperienceIndex, setActiveExperienceIndex] = useState(0);

  const discoverAnomaly = useCallback((id) => {
    setDiscovered((prev) => {
      if (prev.includes(id)) return prev;
      const entry = ANOMALY_CATALOG.find((a) => a.id === id);
      if (entry) {
        setRecentDiscovery(entry);
      }
      return [...prev, id];
    });
  }, []);

  const triggerCorePulse = useCallback(() => {
    setPulseSignal((prev) => prev + 1);
    discoverAnomaly('core-pulse');
  }, [discoverAnomaly]);

  const selectSkillIndex = useCallback((idx) => {
    setActiveSkillIndex(idx);
  }, []);

  const selectProjectIndex = useCallback((idx) => {
    setActiveProjectIndex(idx);
  }, []);

  const selectExperienceIndex = useCallback((idx) => {
    setActiveExperienceIndex(idx);
  }, []);

  useEffect(() => {
    if (!recentDiscovery) return;
    const t = setTimeout(() => setRecentDiscovery(null), 3600);
    return () => clearTimeout(t);
  }, [recentDiscovery]);

  return (
    <MotionConfig reducedMotion="user">
      <BiosphereContext.Provider
        value={{
          discovered,
          discoverAnomaly,
          recentDiscovery,
          totalAnomalies: ANOMALY_CATALOG.length,
          pulseSignal,
          triggerCorePulse,
          activeSkillIndex,
          selectSkillIndex,
          activeProjectIndex,
          selectProjectIndex,
          activeExperienceIndex,
          selectExperienceIndex,
        }}
      >
        {children}
      </BiosphereContext.Provider>
    </MotionConfig>
  );
}

export function useBiosphere() {
  const ctx = useContext(BiosphereContext);
  if (!ctx) {
    return {
      discovered: [],
      discoverAnomaly: () => {},
      recentDiscovery: null,
      totalAnomalies: ANOMALY_CATALOG.length,
    };
  }
  return ctx;
}
