'use client';

import { Share2, Phone, MessageSquare, X } from 'lucide-react';
import { useState } from 'react';

interface ActionSheetProps {
  variant?: 'share' | 'call' | 'script';
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content?: string;
}

export function ActionSheet({ variant = 'share', isOpen, onClose, title, content }: ActionSheetProps) {
  if (!isOpen) return null;

  const renderContent = () => {
    switch (variant) {
      case 'share':
        return (
          <div className="space-y-4">
            <p className="text-gray-300">Share this guide with others:</p>
            <div className="space-y-3">
              <button className="w-full p-3 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center space-x-3">
                <Share2 className="w-5 h-5" />
                <span>Share via Messages</span>
              </button>
              <button className="w-full p-3 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center space-x-3">
                <MessageSquare className="w-5 h-5" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>
        );
      
      case 'call':
        return (
          <div className="space-y-4">
            <p className="text-gray-300">Emergency contacts:</p>
            <div className="space-y-3">
              <button className="w-full p-3 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center space-x-3">
                <Phone className="w-5 h-5" />
                <span>Call Emergency Contact</span>
              </button>
              <button className="w-full p-3 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center space-x-3">
                <Phone className="w-5 h-5" />
                <span>Call Legal Aid</span>
              </button>
            </div>
          </div>
        );
      
      case 'script':
        return (
          <div className="space-y-4">
            <p className="text-gray-300">What to say:</p>
            <div className="glass-card p-4 rounded-lg">
              <p className="text-white font-medium">{content}</p>
            </div>
            <button className="w-full btn-primary">
              Copy Script
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-black bg-opacity-50">
      <div className="w-full max-w-md glass-card rounded-t-2xl p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
}
