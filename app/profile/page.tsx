'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  Crown, 
  MapPin, 
  Mail, 
  Calendar,
  Shield,
  CreditCard,
  History,
  Download,
  Share2
} from 'lucide-react';
import { NavHeader } from '@/components/NavHeader';
import { useAuth } from '@/lib/hooks/useAuth';
import { useSubscription } from '@/lib/hooks/useSubscription';
import { useInteractionLogs, useShareableCards } from '@/lib/hooks/useGuides';
import { STATES } from '@/lib/constants';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser, authenticated, login } = useAuth();
  const { 
    hasPremiumAccess, 
    getSubscriptionInfo, 
    openBillingPortal, 
    isOpeningPortal 
  } = useSubscription();
  const { logs } = useInteractionLogs(user?.user_id || '');
  const { cards } = useShareableCards(user?.user_id || '');

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    selected_state: user?.selected_state || 'California'
  });

  const subscriptionInfo = getSubscriptionInfo();

  const handleSave = async () => {
    if (!user) return;

    const success = await updateUser({
      name: formData.name,
      email: formData.email,
      selected_state: formData.selected_state
    });

    if (success) {
      setIsEditing(false);
    }
  };

  const handleBillingPortal = async () => {
    try {
      await openBillingPortal();
    } catch (error) {
      console.error('Error opening billing portal:', error);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <NavHeader />
          
          <div className="flex items-center justify-center min-h-[60vh]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 text-center max-w-md"
            >
              <Shield className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
              <p className="text-gray-300 mb-6">
                Please sign in to view your profile and manage your account.
              </p>
              <button onClick={login} className="btn-primary">
                Sign In
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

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
              Your
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {' '}Profile
              </span>
            </h1>
            <p className="text-xl text-gray-300">
              Manage your account settings and view your activity
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold flex items-center">
                    <User className="w-6 h-6 mr-3" />
                    Profile Information
                  </h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="btn-secondary"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit'}
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-300">{user?.name || 'Not set'}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-300 flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        {user?.email || 'Not set'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">State</label>
                    {isEditing ? (
                      <select
                        value={formData.selected_state}
                        onChange={(e) => setFormData({ ...formData, selected_state: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        {STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <p className="text-gray-300 flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {user?.selected_state}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Member Since</label>
                    <p className="text-gray-300 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {user?.created_at ? format(new Date(user.created_at), 'MMMM d, yyyy') : 'Unknown'}
                    </p>
                  </div>

                  {isEditing && (
                    <div className="flex space-x-4">
                      <button onClick={handleSave} className="btn-primary">
                        Save Changes
                      </button>
                      <button 
                        onClick={() => setIsEditing(false)} 
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Subscription & Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              {/* Subscription Status */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  {hasPremiumAccess ? (
                    <Crown className="w-5 h-5 text-yellow-400 mr-2" />
                  ) : (
                    <Shield className="w-5 h-5 text-gray-400 mr-2" />
                  )}
                  Subscription
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400">Current Plan</p>
                    <p className="font-semibold">
                      {subscriptionInfo.plan?.name || 'Free'}
                    </p>
                  </div>

                  {subscriptionInfo.isActive && subscriptionInfo.currentPeriodEnd && (
                    <div>
                      <p className="text-sm text-gray-400">Next Billing</p>
                      <p className="font-semibold">
                        {format(subscriptionInfo.currentPeriodEnd, 'MMMM d, yyyy')}
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="text-sm text-gray-400">Status</p>
                    <p className={`font-semibold ${
                      subscriptionInfo.isActive ? 'text-green-400' : 'text-gray-400'
                    }`}>
                      {subscriptionInfo.isCanceled ? 'Canceled' : 
                       subscriptionInfo.isActive ? 'Active' : 'Inactive'}
                    </p>
                  </div>

                  {hasPremiumAccess ? (
                    <button
                      onClick={handleBillingPortal}
                      disabled={isOpeningPortal}
                      className="w-full btn-secondary"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      {isOpeningPortal ? 'Opening...' : 'Manage Billing'}
                    </button>
                  ) : (
                    <a href="/subscription" className="w-full btn-primary block text-center">
                      <Crown className="w-4 h-4 mr-2 inline" />
                      Upgrade to Pro
                    </a>
                  )}
                </div>
              </div>

              {/* Activity Stats */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <History className="w-5 h-5 mr-2" />
                  Activity
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Interactions Logged</span>
                    <span className="font-semibold">{logs.length}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Cards Created</span>
                    <span className="font-semibold">{cards.length}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Account Type</span>
                    <span className={`font-semibold ${
                      hasPremiumAccess ? 'text-yellow-400' : 'text-gray-400'
                    }`}>
                      {hasPremiumAccess ? 'Pro' : 'Free'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <div className="glass-card p-8">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <History className="w-6 h-6 mr-3" />
                Recent Activity
              </h2>

              {logs.length > 0 || cards.length > 0 ? (
                <div className="space-y-4">
                  {/* Recent Interaction Logs */}
                  {logs.slice(0, 3).map((log) => (
                    <div key={log.log_id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="font-medium">Interaction Logged</p>
                        <p className="text-sm text-gray-400">
                          {log.location} • {format(new Date(log.timestamp), 'MMM d, yyyy')}
                        </p>
                      </div>
                      {log.recording_url && (
                        <button className="btn-secondary">
                          <Download className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}

                  {/* Recent Shareable Cards */}
                  {cards.slice(0, 3).map((card) => (
                    <div key={card.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="font-medium">Card Created: {card.title}</p>
                        <p className="text-sm text-gray-400">
                          {card.state} • {format(new Date(card.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <button className="btn-secondary">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {(logs.length > 3 || cards.length > 3) && (
                    <div className="text-center pt-4">
                      <a href="/history" className="btn-secondary">
                        View All Activity
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">No activity yet</p>
                  <p className="text-sm text-gray-500">
                    Start using Pocket Ally to see your activity here
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
