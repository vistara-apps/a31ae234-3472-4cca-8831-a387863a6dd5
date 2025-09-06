import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import StripeService from '@/lib/services/stripe';
import DataService from '@/lib/services/data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const event = await StripeService.handleWebhook(body, signature);

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const userId = session.client_reference_id || session.metadata?.userId;

        if (userId) {
          // Update user subscription status to pro
          await DataService.updateUserSubscription(userId, 'pro');
          console.log(`Subscription activated for user: ${userId}`);
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as any;
        const userId = subscription.metadata?.userId;

        if (userId) {
          const status = subscription.status === 'active' ? 'pro' : 'free';
          await DataService.updateUserSubscription(userId, status);
          console.log(`Subscription updated for user: ${userId}, status: ${status}`);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;
        const userId = subscription.metadata?.userId;

        if (userId) {
          // Downgrade user to free plan
          await DataService.updateUserSubscription(userId, 'free');
          console.log(`Subscription canceled for user: ${userId}`);
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as any;
        const subscription = invoice.subscription;
        
        if (subscription) {
          // Get subscription details to find user
          const stripeSubscription = await StripeService.getSubscription(invoice.customer);
          const userId = stripeSubscription?.metadata?.userId;

          if (userId) {
            await DataService.updateUserSubscription(userId, 'pro');
            console.log(`Payment succeeded for user: ${userId}`);
          }
        }
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as any;
        const subscription = invoice.subscription;
        
        if (subscription) {
          // Get subscription details to find user
          const stripeSubscription = await StripeService.getSubscription(invoice.customer);
          const userId = stripeSubscription?.metadata?.userId;

          if (userId) {
            // Optionally downgrade user or send notification
            console.log(`Payment failed for user: ${userId}`);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 400 }
    );
  }
}
