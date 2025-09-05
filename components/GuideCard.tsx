'use client';

import { BookOpen, Share2, Eye } from 'lucide-react';
import { useState } from 'react';
import { KYRGuide } from '@/lib/types';
import { generateShareableCard } from '@/lib/utils';

interface GuideCardProps {
  guide: KYRGuide;
  variant?: 'summary' | 'detailed';
  state?: string;
}

export function GuideCard({ guide, variant = 'summary', state = 'California' }: GuideCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleShare = async () => {
    const shareText = generateShareableCard(guide, state);
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: guide.title,
          text: shareText,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Guide copied to clipboard!');
    }
  };

  return (
    <div className="glass-card p-6 hover:bg-opacity-15 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{guide.title}</h3>
            <p className="text-sm text-gray-300">{guide.category}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className={`text-gray-200 ${variant === 'summary' && !isExpanded ? 'line-clamp-3' : ''}`}>
        {guide.content}
      </div>
      
      {variant === 'summary' && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors duration-200"
        >
          {isExpanded ? 'Show Less' : 'Read More'}
        </button>
      )}
      
      <div className="mt-4 pt-4 border-t border-white border-opacity-20">
        <div className="flex justify-between items-center text-sm text-gray-400">
          <span>State: {state}</span>
          <span>Updated: {new Date(guide.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
