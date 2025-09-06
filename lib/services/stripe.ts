import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2023-10-16',
});

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  stripePriceId: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      'Basic Know Your Rights guides',
      'Limited state-specific content',
      'Basic recording functionality',
      'Community support'
    ],
    stripePriceId: ''
  },
  {
    id: 'pro_monthly',
    name: 'Pro Monthly',
    price: 4.99,
    interval: 'month',
    features: [
      'All Know Your Rights guides',
      'Unlimited state-specific content',
      'Advanced recording features',
      'AI-powered script generation',
      'Priority support',
      'Shareable card generation',
      'Interaction history'
    ],
    stripePriceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID || ''
  },
  {
    id: 'pro_yearly',
    name: 'Pro Yearly',
    price: 49.99,
    interval: 'year',
    features: [
      'All Know Your Rights guides',
      'Unlimited state-specific content',
      'Advanced recording features',
      'AI-powered script generation',
      'Priority support',
      'Shareable card generation',
      'Interaction history',
      '2 months free'
    ],
    stripePriceId: process.env.STRIPE_PRO_YEARLY_PRICE_ID || ''
  }
];

export class StripeService {
  /**
   * Create a checkout session for subscription
   */
  static async createCheckoutSession(
    priceId: string,
    userId: string,
    successUrl: string,
    cancelUrl: string
  ): Promise<Stripe.Checkout.Session> {
    try {
      const session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        client_reference_id: userId,
        metadata: {
          userId,
        },
        subscription_data: {
          metadata: {
            userId,
          },
        },
      });

      return session;
    } catch (error) {
      console.error('Error creating checkout session:', error);
      throw new Error('Failed to create checkout session');
    }
  }

  /**
   * Create a customer portal session
   */
  static async createPortalSession(
    customerId: string,
    returnUrl: string
  ): Promise<Stripe.BillingPortal.Session> {
    try {
      const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      });

      return session;
    } catch (error) {
      console.error('Error creating portal session:', error);
      throw new Error('Failed to create portal session');
    }
  }

  /**
   * Get customer by user ID
   */
  static async getCustomerByUserId(userId: string): Promise<Stripe.Customer | null> {
    try {
      const customers = await stripe.customers.list({
        limit: 1,
        expand: ['data.subscriptions'],
      });

      const customer = customers.data.find(
        (customer) => customer.metadata?.userId === userId
      );

      return customer || null;
    } catch (error) {
      console.error('Error getting customer:', error);
      return null;
    }
  }

  /**
   * Create a customer
   */
  static async createCustomer(
    userId: string,
    email: string,
    name?: string
  ): Promise<Stripe.Customer> {
    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata: {
          userId,
        },
      });

      return customer;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw new Error('Failed to create customer');
    }
  }

  /**
   * Get subscription by customer ID
   */
  static async getSubscription(customerId: string): Promise<Stripe.Subscription | null> {
    try {
      const subscriptions = await stripe.subscriptions.list({
        customer: customerId,
        status: 'active',
        limit: 1,
      });

      return subscriptions.data[0] || null;
    } catch (error) {
      console.error('Error getting subscription:', error);
      return null;
    }
  }

  /**
   * Cancel subscription
   */
  static async cancelSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    try {
      const subscription = await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: true,
      });

      return subscription;
    } catch (error) {
      console.error('Error canceling subscription:', error);
      throw new Error('Failed to cancel subscription');
    }
  }

  /**
   * Reactivate subscription
   */
  static async reactivateSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    try {
      const subscription = await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: false,
      });

      return subscription;
    } catch (error) {
      console.error('Error reactivating subscription:', error);
      throw new Error('Failed to reactivate subscription');
    }
  }

  /**
   * Handle webhook events
   */
  static async handleWebhook(
    body: string,
    signature: string
  ): Promise<Stripe.Event> {
    try {
      const event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );

      return event;
    } catch (error) {
      console.error('Error handling webhook:', error);
      throw new Error('Invalid webhook signature');
    }
  }

  /**
   * Get subscription status for user
   */
  static async getUserSubscriptionStatus(userId: string): Promise<{
    status: 'free' | 'pro';
    subscription?: Stripe.Subscription;
    customer?: Stripe.Customer;
  }> {
    try {
      const customer = await this.getCustomerByUserId(userId);
      
      if (!customer) {
        return { status: 'free' };
      }

      const subscription = await this.getSubscription(customer.id);
      
      if (!subscription || subscription.status !== 'active') {
        return { status: 'free', customer };
      }

      return {
        status: 'pro',
        subscription,
        customer
      };
    } catch (error) {
      console.error('Error getting user subscription status:', error);
      return { status: 'free' };
    }
  }

  /**
   * Create usage record for metered billing (if needed in future)
   */
  static async createUsageRecord(
    subscriptionItemId: string,
    quantity: number,
    timestamp?: number
  ): Promise<Stripe.UsageRecord> {
    try {
      const usageRecord = await stripe.subscriptionItems.createUsageRecord(
        subscriptionItemId,
        {
          quantity,
          timestamp: timestamp || Math.floor(Date.now() / 1000),
          action: 'increment',
        }
      );

      return usageRecord;
    } catch (error) {
      console.error('Error creating usage record:', error);
      throw new Error('Failed to create usage record');
    }
  }

  /**
   * Get payment methods for customer
   */
  static async getPaymentMethods(customerId: string): Promise<Stripe.PaymentMethod[]> {
    try {
      const paymentMethods = await stripe.paymentMethods.list({
        customer: customerId,
        type: 'card',
      });

      return paymentMethods.data;
    } catch (error) {
      console.error('Error getting payment methods:', error);
      return [];
    }
  }

  /**
   * Get invoices for customer
   */
  static async getInvoices(customerId: string, limit: number = 10): Promise<Stripe.Invoice[]> {
    try {
      const invoices = await stripe.invoices.list({
        customer: customerId,
        limit,
      });

      return invoices.data;
    } catch (error) {
      console.error('Error getting invoices:', error);
      return [];
    }
  }
}

export default StripeService;
