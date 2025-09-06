// Mock DataService for build compatibility
class DataService {
  static async getUser(userId: string) {
    // Mock implementation
    return {
      user_id: userId,
      name: 'Mock User',
      email: 'mock@example.com',
      subscription_status: 'free',
      selected_state: 'California',
      created_at: new Date().toISOString()
    };
  }

  static async updateUser(userId: string, data: any) {
    // Mock implementation
    return true;
  }

  static async createShareableCard(userId: string, title: string, content: string, state: string, category: string) {
    // Mock implementation
    return {
      id: 'mock-card-id',
      title,
      content,
      state,
      category,
      user_id: userId,
      created_at: new Date().toISOString()
    };
  }

  static async generateScript(scenario: string, language: string, state: string, context?: string) {
    // Mock implementation
    return {
      script: `Mock script for ${scenario} in ${language} for ${state}`,
      scenario,
      language,
      state,
      context
    };
  }

  static async updateUserSubscription(userId: string, status: string) {
    // Mock implementation
    return true;
  }
}

export default DataService;
