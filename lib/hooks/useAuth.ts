import { useState, useEffect, useCallback } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import DataService from '@/lib/services/data';
import { Tables } from '@/lib/services/supabase';
import toast from 'react-hot-toast';

export interface AuthUser extends Tables<'users'> {
  privyUser?: any;
}

export function useAuth() {
  const { user: privyUser, login, logout, authenticated, ready } = usePrivy();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize user data when Privy user is available
  const initializeUser = useCallback(async () => {
    if (!privyUser || !authenticated) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Get user from database
      let dbUser = await DataService.getUser(privyUser.id);

      // Create user if doesn't exist
      if (!dbUser) {
        const email = privyUser.email?.address || privyUser.google?.email || privyUser.twitter?.username || undefined;
        const name = privyUser.google?.name || privyUser.twitter?.name || 'User';

        dbUser = await DataService.createUser({
          user_id: privyUser.id,
          auth_provider: 'privy',
          subscription_status: 'free',
          selected_state: 'California', // Default state
          email,
          name
        });

        if (!dbUser) {
          throw new Error('Failed to create user');
        }

        toast.success('Welcome to Pocket Ally!');
      }

      setUser({
        ...dbUser,
        privyUser
      });
    } catch (err) {
      console.error('Error initializing user:', err);
      setError(err instanceof Error ? err.message : 'Failed to initialize user');
      toast.error('Failed to initialize user account');
    } finally {
      setLoading(false);
    }
  }, [privyUser, authenticated]);

  // Update user data
  const updateUser = useCallback(async (updates: Partial<Tables<'users'>>) => {
    if (!user) return null;

    try {
      const updatedUser = await DataService.updateUser(user.user_id, updates);
      if (updatedUser) {
        setUser({
          ...updatedUser,
          privyUser: user.privyUser
        });
        toast.success('Profile updated successfully');
      }
      return updatedUser;
    } catch (err) {
      console.error('Error updating user:', err);
      toast.error('Failed to update profile');
      return null;
    }
  }, [user]);

  // Get subscription status
  const getSubscriptionStatus = useCallback(async () => {
    if (!user) return { dbStatus: 'free' as const, stripeStatus: 'free' as const };

    try {
      return await DataService.getUserSubscriptionStatus(user.user_id);
    } catch (err) {
      console.error('Error getting subscription status:', err);
      return { dbStatus: 'free' as const, stripeStatus: 'free' as const };
    }
  }, [user]);

  // Check if user has pro subscription
  const isPro = useCallback(() => {
    return user?.subscription_status === 'pro';
  }, [user]);

  // Handle logout
  const handleLogout = useCallback(async () => {
    try {
      await logout();
      setUser(null);
      setError(null);
      toast.success('Logged out successfully');
    } catch (err) {
      console.error('Error logging out:', err);
      toast.error('Failed to log out');
    }
  }, [logout]);

  // Initialize user when Privy is ready and user is authenticated
  useEffect(() => {
    if (ready) {
      initializeUser();
    }
  }, [ready, initializeUser]);

  return {
    // User state
    user,
    loading: loading || !ready,
    error,
    authenticated,
    
    // User actions
    login,
    logout: handleLogout,
    updateUser,
    
    // Subscription helpers
    getSubscriptionStatus,
    isPro: isPro(),
    
    // Utility
    refresh: initializeUser
  };
}
