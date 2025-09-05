import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import StripeService, { SUBSCRIPTION_PLANS } from '@/lib/services/stripe';
import DataService from '@/lib/services/data';
import { useAuth } from './useAuth';
import toast from 'react-hot-toast';

export function useSubscription() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);

  // Get subscription status
  const {
    data: subscriptionStatus,
    isLoading: statusLoading,
    error: statusError,
    refetch: refetchStatus
  } = useQuery({
    queryKey: ['subscriptionStatus', user?.user_id],
    queryFn: () => user ? DataService.getUserSubscriptionStatus(user.user_id) : null,
    enabled: !!user,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  // Create checkout session
  const createCheckoutMutation = useMutation({
    mutationFn: async ({ planId }: { planId: string }) => {
      if (!user) throw new Error('User not authenticated');

      const plan = SUBSCRIPTION_PLANS.find(p => p.id === planId);
      if (!plan || !plan.stripePriceId) {
        throw new Error('Invalid subscription plan');
      }

      const successUrl = `${window.location.origin}/subscription/success?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${window.location.origin}/subscription/cancel`;

      return StripeService.createCheckoutSession(
        plan.stripePriceId,
        user.user_id,
        successUrl,
        cancelUrl
      );
    },
    onSuccess: (session) => {
      // Redirect to Stripe Checkout
      window.location.href = session.url!;
    },
    onError: (error) => {
      console.error('Error creating checkout session:', error);
      toast.error('Failed to start subscription process');
    }
  });

  // Create portal session
  const createPortalMutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User not authenticated');

      const customer = await StripeService.getCustomerByUserId(user.user_id);
      if (!customer) {
        throw new Error('No customer found');
      }

      const returnUrl = `${window.location.origin}/profile`;
      return StripeService.createPortalSession(customer.id, returnUrl);
    },
    onSuccess: (session) => {
      // Redirect to Stripe Customer Portal
      window.location.href = session.url;
    },
    onError: (error) => {
      console.error('Error creating portal session:', error);
      toast.error('Failed to open billing portal');
    }
  });

  // Subscribe to a plan
  const subscribe = useCallback(async (planId: string) => {
    setIsLoading(true);
    try {
      await createCheckoutMutation.mutateAsync({ planId });
    } finally {
      setIsLoading(false);
    }
  }, [createCheckoutMutation]);

  // Open billing portal
  const openBillingPortal = useCallback(async () => {
    setIsLoading(true);
    try {
      await createPortalMutation.mutateAsync();
    } finally {
      setIsLoading(false);
    }
  }, [createPortalMutation]);

  // Cancel subscription
  const cancelSubscription = useCallback(async () => {
    if (!subscriptionStatus?.subscription) {
      toast.error('No active subscription found');
      return;
    }

    setIsLoading(true);
    try {
      await StripeService.cancelSubscription(subscriptionStatus.subscription.id);
      await refetchStatus();
      toast.success('Subscription will be canceled at the end of the billing period');
    } catch (error) {
      console.error('Error canceling subscription:', error);
      toast.error('Failed to cancel subscription');
    } finally {
      setIsLoading(false);
    }
  }, [subscriptionStatus, refetchStatus]);

  // Reactivate subscription
  const reactivateSubscription = useCallback(async () => {
    if (!subscriptionStatus?.subscription) {
      toast.error('No subscription found');
      return;
    }

    setIsLoading(true);
    try {
      await StripeService.reactivateSubscription(subscriptionStatus.subscription.id);
      await refetchStatus();
      toast.success('Subscription reactivated successfully');
    } catch (error) {
      console.error('Error reactivating subscription:', error);
      toast.error('Failed to reactivate subscription');
    } finally {
      setIsLoading(false);
    }
  }, [subscriptionStatus, refetchStatus]);

  // Check if user has access to premium features
  const hasPremiumAccess = useCallback(() => {
    return subscriptionStatus?.stripeStatus === 'pro' || subscriptionStatus?.dbStatus === 'pro';
  }, [subscriptionStatus]);

  // Get current plan
  const getCurrentPlan = useCallback(() => {
    if (!hasPremiumAccess()) {
      return SUBSCRIPTION_PLANS.find(p => p.id === 'free');
    }

    // Try to determine if it's monthly or yearly based on subscription data
    if (subscriptionStatus?.subscription) {
      const interval = subscriptionStatus.subscription.items?.data[0]?.price?.recurring?.interval;
      if (interval === 'year') {
        return SUBSCRIPTION_PLANS.find(p => p.id === 'pro_yearly');
      } else {
        return SUBSCRIPTION_PLANS.find(p => p.id === 'pro_monthly');
      }
    }

    return SUBSCRIPTION_PLANS.find(p => p.id === 'pro_monthly');
  }, [subscriptionStatus, hasPremiumAccess]);

  // Get subscription info
  const getSubscriptionInfo = useCallback(() => {
    const currentPlan = getCurrentPlan();
    const subscription = subscriptionStatus?.subscription;

    return {
      plan: currentPlan,
      isActive: hasPremiumAccess(),
      isCanceled: subscription?.cancel_at_period_end || false,
      currentPeriodEnd: subscription?.current_period_end 
        ? new Date(subscription.current_period_end * 1000) 
        : null,
      status: subscription?.status || 'inactive'
    };
  }, [getCurrentPlan, subscriptionStatus, hasPremiumAccess]);

  return {
    // Status
    subscriptionStatus,
    loading: statusLoading || isLoading,
    error: statusError,
    
    // Actions
    subscribe,
    openBillingPortal,
    cancelSubscription,
    reactivateSubscription,
    refetchStatus,
    
    // Helpers
    hasPremiumAccess: hasPremiumAccess(),
    getCurrentPlan,
    getSubscriptionInfo,
    
    // Plans
    plans: SUBSCRIPTION_PLANS,
    
    // Loading states
    isSubscribing: createCheckoutMutation.isPending,
    isOpeningPortal: createPortalMutation.isPending
  };
}

export function useSubscriptionPlans() {
  return {
    plans: SUBSCRIPTION_PLANS,
    freePlan: SUBSCRIPTION_PLANS.find(p => p.id === 'free'),
    monthlyPlan: SUBSCRIPTION_PLANS.find(p => p.id === 'pro_monthly'),
    yearlyPlan: SUBSCRIPTION_PLANS.find(p => p.id === 'pro_yearly')
  };
}
