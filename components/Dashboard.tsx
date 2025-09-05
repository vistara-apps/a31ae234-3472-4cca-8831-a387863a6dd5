'use client';

import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  MapPin, 
  Mic, 
  MessageSquare, 
  Share2, 
  TrendingUp,
  Users,
  Clock,
  Star
} from 'lucide-react';
import { GuideCard } from './GuideCard';
import { SecureRecordButton } from './SecureRecordButton';
import { LanguageSelector } from './LanguageSelector';
import { ActionSheet } from './ActionSheet';
import { SAMPLE_GUIDES, SAMPLE_SCRIPTS } from '@/lib/constants';

export function Dashboard() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedState, setSelectedState] = useState('California');
  const [actionSheet, setActionSheet] = useState<{
    isOpen: boolean;
    variant: 'share' | 'call' | 'script';
    title: string;
    content?: string;
  }>({
    isOpen: false,
    variant: 'share',
    title: '',
  });

  const handleRecordingComplete = (recordingUrl: string) => {
    console.log('Recording saved:', recordingUrl);
    // In a real app, you would save this to your backend
  };

  const openActionSheet = (variant: 'share' | 'call' | 'script', title: string, content?: string) => {
    setActionSheet({ isOpen: true, variant, title, content });
  };

  const currentScript = SAMPLE_SCRIPTS.find(
    script => script.language === selectedLanguage && script.scenario === 'Traffic Stop'
  );

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="glass-card p-8 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">Know Your Rights</h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            You're never more than a tap away from understanding your legal rights and knowing exactly what to say.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Find a Guide
            </button>
            <button className="btn-secondary">
              Get Legal Help
            </button>
          </div>
        </div>
        
        {/* Floating background elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
          <div className="absolute top-20 right-20 w-16 h-16 border-2 border-white rounded-lg rotate-45"></div>
          <div className="absolute bottom-10 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-1/3 w-8 h-8 border-2 border-white rounded-lg"></div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="metric-card text-center">
          <div className="text-2xl font-bold text-purple-400 mb-1">150</div>
          <div className="text-sm text-gray-300">Guides</div>
          <div className="flex items-center justify-center mt-2">
            <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
            <span className="text-xs text-green-400">+12%</span>
          </div>
        </div>
        
        <div className="metric-card text-center">
          <div className="text-2xl font-bold text-pink-400 mb-1">50</div>
          <div className="text-sm text-gray-300">States</div>
          <div className="flex items-center justify-center mt-2">
            <Star className="w-4 h-4 text-yellow-400 mr-1" />
            <span className="text-xs text-yellow-400">Complete</span>
          </div>
        </div>
        
        <div className="metric-card text-center">
          <div className="text-2xl font-bold text-blue-400 mb-1">24/7</div>
          <div className="text-sm text-gray-300">Support</div>
          <div className="flex items-center justify-center mt-2">
            <Clock className="w-4 h-4 text-blue-400 mr-1" />
            <span className="text-xs text-blue-400">Always</span>
          </div>
        </div>
        
        <div className="metric-card text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">10K+</div>
          <div className="text-sm text-gray-300">Users</div>
          <div className="flex items-center justify-center mt-2">
            <Users className="w-4 h-4 text-green-400 mr-1" />
            <span className="text-xs text-green-400">Growing</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            onClick={() => openActionSheet('script', 'What to Say', currentScript?.text)}
            className="p-4 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 text-center"
          >
            <MessageSquare className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <div className="font-medium">What to Say</div>
            <div className="text-sm text-gray-300">Get scripts</div>
          </button>
          
          <button 
            onClick={() => openActionSheet('call', 'Emergency Contacts')}
            className="p-4 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 text-center"
          >
            <Mic className="w-8 h-8 mx-auto mb-2 text-pink-400" />
            <div className="font-medium">Silent Alert</div>
            <div className="text-sm text-gray-300">Contact help</div>
          </button>
          
          <button className="p-4 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 text-center">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <div className="font-medium">State Laws</div>
            <div className="text-sm text-gray-300">{selectedState}</div>
          </button>
          
          <button 
            onClick={() => openActionSheet('share', 'Share Guide')}
            className="p-4 glass-card rounded-lg hover:bg-opacity-20 transition-all duration-200 text-center"
          >
            <Share2 className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <div className="font-medium">Share Card</div>
            <div className="text-sm text-gray-300">Generate & share</div>
          </button>
        </div>
      </div>

      {/* Language Selector */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Your Rights Guides</h3>
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
        />
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SAMPLE_GUIDES.map((guide) => (
          <GuideCard
            key={guide.guideId}
            guide={guide}
            state={selectedState}
            variant="summary"
          />
        ))}
      </div>

      {/* Recording Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SecureRecordButton onRecordingComplete={handleRecordingComplete} />
        
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Legal Guide for {selectedState}</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>You have the right to remain silent during any police interaction</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Police need probable cause or a warrant to search your property</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>You can ask "Am I free to go?" at any time</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <span>Document interactions when safe to do so</span>
            </div>
          </div>
          
          <button className="w-full mt-4 btn-secondary">
            View Full State Guide
          </button>
        </div>
      </div>

      {/* Action Sheet */}
      <ActionSheet
        variant={actionSheet.variant}
        isOpen={actionSheet.isOpen}
        onClose={() => setActionSheet(prev => ({ ...prev, isOpen: false }))}
        title={actionSheet.title}
        content={actionSheet.content}
      />
    </div>
  );
}
