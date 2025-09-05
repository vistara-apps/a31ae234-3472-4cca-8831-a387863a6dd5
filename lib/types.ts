export interface User {
  userId: string;
  authProvider: string;
  createdAt: string;
  subscriptionStatus: 'free' | 'pro';
  selectedState: string;
}

export interface KYRGuide {
  guideId: string;
  title: string;
  content: string;
  category: string;
  createdAt: string;
}

export interface StateLawSummary {
  state: string;
  summary: string;
  lastUpdated: string;
}

export interface InteractionLog {
  logId: string;
  userId: string;
  timestamp: string;
  location: string;
  recordingUrl?: string;
  notes: string;
}

export interface Script {
  scriptId: string;
  language: string;
  scenario: string;
  text: string;
}

export interface ShareableCard {
  id: string;
  title: string;
  content: string;
  state: string;
  category: string;
}
