import { NextRequest, NextResponse } from 'next/server';
import StripeService from '@/lib/services/stripe';

export async function POST(request: NextRequest) {
  try {
    const { priceId, userId, successUrl, cancelUrl } = await request.json();

    if (!priceId || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const session = await StripeService.createCheckoutSession(
      priceId,
      userId,
      successUrl || `${process.env.NEXT_PUBLIC_APP_URL}/subscription/success`,
      cancelUrl || `${process.env.NEXT_PUBLIC_APP_URL}/subscription/cancel`
    );

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
