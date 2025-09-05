'use client';

import { Shield, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full w-20 h-20 mx-auto mb-6">
          <Shield className="w-12 h-12 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-gray-300 mb-6">
          We encountered an error while loading your legal rights guide. Don't worry, your rights are still protected.
        </p>
        
        <button
          onClick={reset}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        
        <div className="mt-6 p-4 glass-card rounded-lg">
          <p className="text-sm text-gray-400">
            If the problem persists, you can still access basic rights information offline.
          </p>
        </div>
      </div>
    </div>
  );
}
