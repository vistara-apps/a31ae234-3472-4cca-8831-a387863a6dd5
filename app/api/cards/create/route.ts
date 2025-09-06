import { NextRequest, NextResponse } from 'next/server';
import DataService from '@/lib/services/data';

export async function POST(request: NextRequest) {
  try {
    const { userId, title, content, state, category } = await request.json();

    if (!userId || !title || !content || !state || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if user has premium access for shareable cards
    const user = await DataService.getUser(userId);
    if (!user || user.subscription_status !== 'pro') {
      return NextResponse.json(
        { error: 'Premium subscription required for shareable cards' },
        { status: 403 }
      );
    }

    const card = await DataService.createShareableCard(userId, title, content, state, category);

    if (!card) {
      return NextResponse.json(
        { error: 'Failed to create shareable card' },
        { status: 500 }
      );
    }

    return NextResponse.json(card);
  } catch (error) {
    console.error('Error creating shareable card:', error);
    return NextResponse.json(
      { error: 'Failed to create shareable card' },
      { status: 500 }
    );
  }
}
