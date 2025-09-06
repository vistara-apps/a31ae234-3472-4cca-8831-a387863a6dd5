import { useState, useEffect } from 'react';

interface InteractionLog {
  log_id: string;
  user_id: string;
  location: string;
  timestamp: string;
  recording_url?: string;
}

interface ShareableCard {
  id: string;
  user_id: string;
  title: string;
  content: string;
  state: string;
  category: string;
  created_at: string;
}

export function useInteractionLogs(userId: string) {
  const [logs, setLogs] = useState<InteractionLog[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      // Mock implementation
      setLogs([
        {
          log_id: 'log-1',
          user_id: userId,
          location: 'Downtown Traffic Stop',
          timestamp: new Date().toISOString(),
          recording_url: 'https://example.com/recording1.mp3'
        },
        {
          log_id: 'log-2',
          user_id: userId,
          location: 'Police Station Visit',
          timestamp: new Date(Date.now() - 86400000).toISOString()
        }
      ]);
    }
  }, [userId]);

  return { logs, loading };
}

export function useShareableCards(userId: string) {
  const [cards, setCards] = useState<ShareableCard[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      // Mock implementation
      setCards([
        {
          id: 'card-1',
          user_id: userId,
          title: 'Traffic Stop Rights',
          content: 'Know your rights during traffic stops',
          state: 'California',
          category: 'Traffic Stops',
          created_at: new Date().toISOString()
        },
        {
          id: 'card-2',
          user_id: userId,
          title: 'Search Consent',
          content: 'You have the right to refuse searches',
          state: 'California',
          category: 'Searches',
          created_at: new Date(Date.now() - 86400000).toISOString()
        }
      ]);
    }
  }, [userId]);

  return { cards, loading };
}
