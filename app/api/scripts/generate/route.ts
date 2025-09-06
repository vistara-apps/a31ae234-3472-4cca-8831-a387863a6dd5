import { NextRequest, NextResponse } from 'next/server';
import DataService from '@/lib/services/data';

export async function POST(request: NextRequest) {
  try {
    const { scenario, language, state, context, userId } = await request.json();

    if (!scenario || !language) {
      return NextResponse.json(
        { error: 'Missing required fields: scenario and language' },
        { status: 400 }
      );
    }

    // Check if user has premium access for AI-generated scripts
    if (userId) {
      const user = await DataService.getUser(userId);
      if (!user || user.subscription_status !== 'pro') {
        return NextResponse.json(
          { error: 'Premium subscription required for AI-generated scripts' },
          { status: 403 }
        );
      }
    }

    const script = await DataService.generateScript(scenario, language, state, context);

    if (!script) {
      return NextResponse.json(
        { error: 'Failed to generate script' },
        { status: 500 }
      );
    }

    return NextResponse.json(script);
  } catch (error) {
    console.error('Error generating script:', error);
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    );
  }
}
