import { useState } from 'react';

interface Plan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
}

interface SubscriptionInfo {
  plan?: Plan;
  isActive: boolean;
  isCanceled: boolean;
  currentPeriodEnd?: Date;
}

export function useSubscription() {
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isOpeningPortal, setIsOpeningPortal] = useState(false);

  const plans: Plan[] = [
    {
      id: 'pro_monthly',
      name: 'Pro Monthly',
      price: 9.99,
      interval: 'month',
      features: ['AI-generated scripts', 'Shareable cards', 'Premium support']
    },
    {
      id: 'pro_yearly',
      name: 'Pro Yearly',
      price: 99.99,
      interval: 'year',
      features: ['AI-generated scripts', 'Shareable cards', 'Premium support', '2 months free']
    }
  ];

  const hasPremiumAccess = false; // Mock implementation

  const subscribe = async (planId: string) => {
    setIsSubscribing(true);
    try {
      // Mock subscription implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log(`Subscribing to plan: ${planId}`);
    } finally {
      setIsSubscribing(false);
    }
  };

  const getSubscriptionInfo = (): SubscriptionInfo => {
    // Mock implementation
    return {
      isActive: false,
      isCanceled: false
    };
  };

  const openBillingPortal = async () => {
    setIsOpeningPortal(true);
    try {
      // Mock portal implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Opening billing portal');
    } finally {
      setIsOpeningPortal(false);
    }
  };

  return {
    plans,
    hasPremiumAccess,
    isSubscribing,
    isOpeningPortal,
    subscribe,
    getSubscriptionInfo,
    openBillingPortal
  };
}
