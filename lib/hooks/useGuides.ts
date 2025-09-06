import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import DataService from '@/lib/services/data';
import { Tables } from '@/lib/services/supabase';
import toast from 'react-hot-toast';

export function useGuides(category?: string, state?: string, isPremium?: boolean) {
  const queryClient = useQueryClient();

  const {
    data: guides = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['guides', category, state, isPremium],
    queryFn: () => DataService.getGuides(category, state, isPremium),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    guides,
    loading: isLoading,
    error,
    refetch
  };
}

export function useGuide(guideId: string) {
  const {
    data: guide,
    isLoading,
    error
  } = useQuery({
    queryKey: ['guide', guideId],
    queryFn: () => DataService.getGuide(guideId),
    enabled: !!guideId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    guide,
    loading: isLoading,
    error
  };
}

export function useStateLawSummary(state: string, category?: string) {
  const queryClient = useQueryClient();

  const {
    data: summary,
    isLoading,
    error
  } = useQuery({
    queryKey: ['stateLawSummary', state, category],
    queryFn: () => DataService.getStateLawSummary(state, category),
    enabled: !!state,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });

  const generateSummaryMutation = useMutation({
    mutationFn: ({ state, category }: { state: string; category: string }) =>
      DataService.generateStateLawSummary(state, category),
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(['stateLawSummary', state, category], data);
        toast.success('State law summary generated successfully');
      }
    },
    onError: (error) => {
      console.error('Error generating state law summary:', error);
      toast.error('Failed to generate state law summary');
    }
  });

  const generateSummary = useCallback((state: string, category: string) => {
    generateSummaryMutation.mutate({ state, category });
  }, [generateSummaryMutation]);

  return {
    summary,
    loading: isLoading,
    error,
    generateSummary,
    isGenerating: generateSummaryMutation.isPending
  };
}

export function useScripts(language?: string, scenario?: string, isPremium?: boolean) {
  const {
    data: scripts = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['scripts', language, scenario, isPremium],
    queryFn: () => DataService.getScripts(language, scenario, isPremium),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    scripts,
    loading: isLoading,
    error,
    refetch
  };
}

export function useGenerateScript() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({
      scenario,
      language,
      state,
      context
    }: {
      scenario: string;
      language: string;
      state?: string;
      context?: string;
    }) => DataService.generateScript(scenario, language, state, context),
    onSuccess: (data) => {
      if (data) {
        // Invalidate scripts queries to refresh the list
        queryClient.invalidateQueries({ queryKey: ['scripts'] });
        toast.success('Script generated successfully');
      }
    },
    onError: (error) => {
      console.error('Error generating script:', error);
      toast.error('Failed to generate script');
    }
  });

  return {
    generateScript: mutation.mutate,
    isGenerating: mutation.isPending,
    error: mutation.error,
    generatedScript: mutation.data
  };
}

export function useInteractionLogs(userId: string) {
  const queryClient = useQueryClient();

  const {
    data: logs = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['interactionLogs', userId],
    queryFn: () => DataService.getUserInteractionLogs(userId),
    enabled: !!userId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  const createLogMutation = useMutation({
    mutationFn: ({
      userId,
      location,
      notes,
      recordingFile
    }: {
      userId: string;
      location: string;
      notes: string;
      recordingFile?: File | Blob;
    }) => DataService.createInteractionLog(userId, location, notes, recordingFile),
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({ queryKey: ['interactionLogs', userId] });
        toast.success('Interaction log saved successfully');
      }
    },
    onError: (error) => {
      console.error('Error creating interaction log:', error);
      toast.error('Failed to save interaction log');
    }
  });

  const createLog = useCallback((
    location: string,
    notes: string,
    recordingFile?: File | Blob
  ) => {
    createLogMutation.mutate({ userId, location, notes, recordingFile });
  }, [createLogMutation, userId]);

  return {
    logs,
    loading: isLoading,
    error,
    refetch,
    createLog,
    isCreating: createLogMutation.isPending
  };
}

export function useShareableCards(userId: string) {
  const queryClient = useQueryClient();

  const {
    data: cards = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['shareableCards', userId],
    queryFn: () => DataService.getUserShareableCards(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const createCardMutation = useMutation({
    mutationFn: ({
      userId,
      title,
      content,
      state,
      category
    }: {
      userId: string;
      title: string;
      content: string;
      state: string;
      category: string;
    }) => DataService.createShareableCard(userId, title, content, state, category),
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({ queryKey: ['shareableCards', userId] });
        toast.success('Shareable card created successfully');
      }
    },
    onError: (error) => {
      console.error('Error creating shareable card:', error);
      toast.error('Failed to create shareable card');
    }
  });

  const createCard = useCallback((
    title: string,
    content: string,
    state: string,
    category: string
  ) => {
    createCardMutation.mutate({ userId, title, content, state, category });
  }, [createCardMutation, userId]);

  return {
    cards,
    loading: isLoading,
    error,
    refetch,
    createCard,
    isCreating: createCardMutation.isPending,
    createdCard: createCardMutation.data
  };
}

export function useSearch() {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'guides' | 'scripts' | 'all'>('all');

  const {
    data: results,
    isLoading,
    error
  } = useQuery({
    queryKey: ['search', query, searchType],
    queryFn: () => DataService.searchContent(query, searchType),
    enabled: query.length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  return {
    query,
    setQuery,
    searchType,
    setSearchType,
    results: results || { guides: [], scripts: [] },
    loading: isLoading,
    error
  };
}

export function useAppMetrics() {
  const {
    data: metrics,
    isLoading,
    error
  } = useQuery({
    queryKey: ['appMetrics'],
    queryFn: () => DataService.getAppMetrics(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });

  return {
    metrics: metrics || {
      totalUsers: 0,
      totalGuides: 0,
      totalInteractions: 0,
      totalCards: 0
    },
    loading: isLoading,
    error
  };
}
