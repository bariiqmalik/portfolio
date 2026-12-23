'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';

interface MotionContextValue {
  motionEnabled: boolean;
  toggleMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  toggleMotion: () => {},
});

export function useMotionPreference() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.motion = 'on';
  }, []);

  return (
    <MotionContext.Provider value={{ motionEnabled: true, toggleMotion: () => {} }}>
      {children}
    </MotionContext.Provider>
  );
}
