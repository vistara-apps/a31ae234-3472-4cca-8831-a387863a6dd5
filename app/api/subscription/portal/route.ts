import { NextRequest, NextResponse } from 'next/server';
import StripeService from '@/lib/services/stripe';

export async function POST(request: NextRequest) {
  try {
    const { userId, returnUrl } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      );
    }

    const customer = await StripeService.getCustomerByUserId(userId);
    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    const session = await StripeService.createPortalSession(
      customer.id,
      returnUrl || `${process.env.NEXT_PUBLIC_APP_URL}/profile`
    );

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Error creating portal session:', error);
    return NextResponse.json(
      { error: 'Failed to create portal session' },
      { status: 500 }
    );
  }
}
