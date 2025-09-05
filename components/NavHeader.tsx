'use client';

import { Shield, Menu, User, Bell } from 'lucide-react';
import { useState } from 'react';

interface NavHeaderProps {
  variant?: 'default';
}

export function NavHeader({ variant = 'default' }: NavHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="glass-card p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Pocket Ally</h1>
            <p className="text-sm text-gray-300">Legal Rights Guide</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200">
            <User className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200 md:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="mt-4 pt-4 border-t border-white border-opacity-20 md:hidden">
          <nav className="space-y-2">
            <a href="#" className="nav-item">
              <span>Dashboard</span>
            </a>
            <a href="#" className="nav-item">
              <span>Guides</span>
            </a>
            <a href="#" className="nav-item">
              <span>State Laws</span>
            </a>
            <a href="#" className="nav-item">
              <span>Scripts</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
