import { useState, useEffect } from 'react';

interface User {
  user_id: string;
  name: string;
  email: string;
  selected_state: string;
  subscription_status: 'free' | 'pro';
  created_at: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  const login = async () => {
    // Mock login implementation
    const mockUser: User = {
      user_id: 'mock-user-id',
      name: 'Mock User',
      email: 'mock@example.com',
      selected_state: 'California',
      subscription_status: 'free',
      created_at: new Date().toISOString()
    };
    setUser(mockUser);
    setAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setAuthenticated(false);
  };

  const updateUser = async (data: Partial<User>) => {
    if (!user) return false;
    
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    return true;
  };

  return {
    user,
    authenticated,
    login,
    logout,
    updateUser
  };
}
