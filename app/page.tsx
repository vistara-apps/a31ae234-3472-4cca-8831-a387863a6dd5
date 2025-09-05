'use client';

import { useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { NavHeader } from '@/components/NavHeader';
import { Dashboard } from '@/components/Dashboard';
import { FloatingIcons } from '@/components/FloatingIcons';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  return (
    <div className="min-h-screen relative">
      <FloatingIcons />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <NavHeader />
        <Dashboard />
      </div>
    </div>
  );
}
