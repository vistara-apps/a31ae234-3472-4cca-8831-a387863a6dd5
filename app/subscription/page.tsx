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

  const features = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'AI-Generated Scripts',
      description: 'Get personalized scripts for any police interaction scenario',
      free: false,
      pro: true
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'State-Specific Legal Guides',
      description: 'Access comprehensive legal information for your state',
      free: true,
      pro: true
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: 'Shareable Rights Cards',
      description: 'Create and share custom rights cards with others',
      free: false,
      pro: true
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Community Access',
      description: 'Join our community of informed citizens',
      free: true,
      pro: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <NavHeader />
        
        <div className="mt-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">
              Choose Your
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {' '}Plan
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Unlock the full power of Pocket Ally with our Pro subscription
            </p>
          </motion.div>

          {/* Feature Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <div className="glass-card p-8">
              <h2 className="text-2xl font-semibold mb-8 text-center">Features Comparison</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-4 px-4">Feature</th>
                      <th className="text-center py-4 px-4">Free</th>
                      <th className="text-center py-4 px-4">
                        <div className="flex items-center justify-center">
                          <Crown className="w-5 h-5 text-yellow-400 mr-2" />
                          Pro
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, index) => (
                      <tr key={index} className="border-b border-gray-800">
                        <td className="py-4 px-4">
                          <div className="flex items-center">
                            <div className="text-purple-400 mr-3">
                              {feature.icon}
                            </div>
                            <div>
                              <p className="font-medium">{feature.title}</p>
                              <p className="text-sm text-gray-400">{feature.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="text-center py-4 px-4">
                          {feature.free ? (
                            <Check className="w-5 h-5 text-green-400 mx-auto" />
                          ) : (
                            <span className="text-gray-500">—</span>
                          )}
                        </td>
                        <td className="text-center py-4 px-4">
                          {feature.pro ? (
                            <Check className="w-5 h-5 text-green-400 mx-auto" />
                          ) : (
                            <span className="text-gray-500">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Pricing Plans */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {/* Free Plan */}
            <div className="glass-card p-8 relative">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-2">$0</div>
                <p className="text-gray-400">Forever</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Basic legal guides</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>State-specific information</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Community access</span>
                </li>
              </ul>
              
              <button 
                className="w-full btn-secondary"
                disabled={!authenticated}
              >
                {authenticated ? 'Current Plan' : 'Sign Up Free'}
              </button>
            </div>

            {/* Pro Monthly */}
            <div className="glass-card p-8 relative border-2 border-purple-500">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-yellow-400 mr-2" />
                  Pro Monthly
                </h3>
                <div className="text-4xl font-bold mb-2">$9.99</div>
                <p className="text-gray-400">per month</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Everything in Free</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>AI-generated scripts</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Shareable rights cards</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Priority support</span>
                </li>
              </ul>
              
              <button 
                onClick={() => handleSubscribe('pro_monthly')}
                disabled={isSubscribing || hasPremiumAccess}
                className="w-full btn-primary"
              >
                {isSubscribing ? 'Processing...' : 
                 hasPremiumAccess ? 'Current Plan' : 'Subscribe Monthly'}
              </button>
            </div>

            {/* Pro Yearly */}
            <div className="glass-card p-8 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Best Value
                </span>
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-yellow-400 mr-2" />
                  Pro Yearly
                </h3>
                <div className="text-4xl font-bold mb-2">$99.99</div>
                <p className="text-gray-400">per year</p>
                <p className="text-sm text-green-400 mt-1">Save 2 months!</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Everything in Pro Monthly</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>2 months free</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Early access to features</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-5 h-5 text-green-400 mr-3" />
                  <span>Premium support</span>
                </li>
              </ul>
              
              <button 
                onClick={() => handleSubscribe('pro_yearly')}
                disabled={isSubscribing || hasPremiumAccess}
                className="w-full btn-primary"
              >
                {isSubscribing ? 'Processing...' : 
                 hasPremiumAccess ? 'Current Plan' : 'Subscribe Yearly'}
              </button>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="glass-card p-8">
              <h2 className="text-2xl font-semibold mb-8 text-center">Frequently Asked Questions</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
                  <p className="text-gray-400">
                    Yes, you can cancel your subscription at any time. You'll continue to have access 
                    to Pro features until the end of your billing period.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                  <p className="text-gray-400">
                    We accept all major credit cards and debit cards through our secure payment processor.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Is my data secure?</h3>
                  <p className="text-gray-400">
                    Absolutely. We use industry-standard encryption and never store sensitive personal 
                    information unnecessarily.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
                  <p className="text-gray-400">
                    We offer a 30-day money-back guarantee for all new subscriptions. 
                    Contact support if you're not satisfied.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
