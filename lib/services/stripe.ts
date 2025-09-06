// Mock StripeService for build compatibility
class StripeService {
  static async createCheckoutSession(priceId: string, userId: string, successUrl: string, cancelUrl: string) {
    // Mock implementation
    return {
      id: 'mock-session-id',
      url: 'https://checkout.stripe.com/mock-session'
    };
  }

  static async getCustomerByUserId(userId: string) {
    // Mock implementation
    return {
      id: 'mock-customer-id',
      email: 'mock@example.com'
    };
  }

  static async createPortalSession(customerId: string, returnUrl: string) {
    // Mock implementation
    return {
      url: 'https://billing.stripe.com/mock-portal'
    };
  }

  static async handleWebhook(body: string, signature: string) {
    // Mock implementation
    return {
      type: 'mock.event',
      data: {
        object: {}
      }
    };
  }

  static async getSubscription(customerId: string) {
    // Mock implementation
    return {
      id: 'mock-subscription-id',
      status: 'active',
      metadata: {
        userId: 'mock-user-id'
      }
    };
  }
}

export default StripeService;
