'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Crown, Zap, Shield, Star, Users } from 'lucide-react';
import { NavHeader } from '@/components/NavHeader';
import { useAuth } from '@/lib/hooks/useAuth';
import { useSubscription } from '@/lib/hooks/useSubscription';
import toast from 'react-hot-toast';

export default function SubscriptionPage() {
  const { user, authenticated } = useAuth();
  const { subscribe, plans, hasPremiumAccess, isSubscribing } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<string>('pro_monthly');

  const handleSubscribe = async (planId: string) => {
    if (!authenticated) {
      toast.error('Please sign in to subscribe');
      return;
    }

    try {
      await subscribe(planId);
    } catch (error) {
      console.error('Subscription error:', error);
    }
  };

  const freePlan = plans.find(p => p.id === 'free');
  const monthlyPlan = plans.find(p => p.id === 'pro_monthly');
  const yearlyPlan = plans.find(p => p.id === 'pro_yearly');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <NavHeader />
        
        <div className="mt-12">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Choose Your
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {' '}Protection Plan
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Get the legal knowledge and tools you need to protect your rights in any situation.
              </p>
            </motion.div>
          </div>

          {/* Current Status */}
          {authenticated && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-6 mb-12 text-center"
            >
              <div className="flex items-center justify-center mb-4">
                {hasPremiumAccess ? (
                  <Crown className="w-8 h-8 text-yellow-400 mr-3" />
                ) : (
                  <Shield className="w-8 h-8 text-gray-400 mr-3" />
                )}
                <span className="text-xl font-semibold">
                  Current Plan: {hasPremiumAccess ? 'Pro' : 'Free'}
                </span>
              </div>
              {hasPremiumAccess && (
                <p className="text-green-400">
                  You have full access to all premium features!
                </p>
              )}
            </motion.div>
          )}

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 relative"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-4">$0</div>
                <p className="text-gray-300">Perfect for getting started</p>
              </div>

              <ul className="space-y-4 mb-8">
                {freePlan?.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                disabled={!authenticated}
                className="w-full btn-secondary"
              >
                {authenticated ? 'Current Plan' : 'Sign Up Free'}
              </button>
            </motion.div>

            {/* Monthly Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-8 relative border-2 border-purple-500"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Pro Monthly</h3>
                <div className="text-4xl font-bold mb-4">
                  ${monthlyPlan?.price}
                  <span className="text-lg text-gray-400">/month</span>
                </div>
                <p className="text-gray-300">Full access to all features</p>
              </div>

              <ul className="space-y-4 mb-8">
                {monthlyPlan?.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe('pro_monthly')}
                disabled={!authenticated || isSubscribing || hasPremiumAccess}
                className="w-full btn-primary"
              >
                {isSubscribing ? 'Processing...' : hasPremiumAccess ? 'Current Plan' : 'Start Pro Monthly'}
              </button>
            </motion.div>

            {/* Yearly Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card p-8 relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Best Value
                </span>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Pro Yearly</h3>
                <div className="text-4xl font-bold mb-4">
                  ${yearlyPlan?.price}
                  <span className="text-lg text-gray-400">/year</span>
                </div>
                <p className="text-green-400">Save 2 months!</p>
              </div>

              <ul className="space-y-4 mb-8">
                {yearlyPlan?.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe('pro_yearly')}
                disabled={!authenticated || isSubscribing || hasPremiumAccess}
                className="w-full btn-primary"
              >
                {isSubscribing ? 'Processing...' : hasPremiumAccess ? 'Current Plan' : 'Start Pro Yearly'}
              </button>
            </motion.div>
          </div>

          {/* Features Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Scripts</h3>
              <p className="text-gray-300">
                Get personalized scripts for any legal situation using advanced AI.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Recording</h3>
              <p className="text-gray-300">
                Record interactions securely with IPFS storage and encryption.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Priority Support</h3>
              <p className="text-gray-300">
                Get priority support and access to legal experts when you need help.
              </p>
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
                <p className="text-gray-300">
                  Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Is my data secure?</h3>
                <p className="text-gray-300">
                  Absolutely. We use industry-standard encryption and store recordings on IPFS for maximum security and privacy.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">What's included in the free plan?</h3>
                <p className="text-gray-300">
                  The free plan includes basic Know Your Rights guides, limited state-specific content, and basic recording functionality.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
                <p className="text-gray-300">
                  We offer a 30-day money-back guarantee for all new subscriptions. Contact support for assistance.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
