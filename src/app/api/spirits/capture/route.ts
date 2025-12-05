import { NextRequest, NextResponse } from 'next/server';
import { captureSpirit } from '@/shared/lib/mock/spirits';
import { CaptureResponseSchema } from '@/shared/lib/validation/spirit.schema';
import { z } from 'zod';

const CaptureRequestSchema = z.object({
  id: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = CaptureRequestSchema.parse(body);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const result = captureSpirit(id);
    const validatedResult = CaptureResponseSchema.parse(result);
    
    if (!result.success) {
      return NextResponse.json(validatedResult, { status: 400 });
    }
    
    return NextResponse.json(validatedResult);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to capture spirit' },
      { status: 500 }
    );
  }
}
