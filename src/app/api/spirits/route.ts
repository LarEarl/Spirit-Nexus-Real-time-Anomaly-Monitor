import { NextResponse } from 'next/server';
import { getSpirits } from '@/shared/lib/mock/spirits';
import { SpiritsArraySchema } from '@/shared/lib/validation/spirit.schema';

export async function GET() {
  try {
    const spirits = getSpirits();
    const validatedSpirits = SpiritsArraySchema.parse(spirits);
    
    return NextResponse.json(validatedSpirits);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch spirits' },
      { status: 500 }
    );
  }
}
