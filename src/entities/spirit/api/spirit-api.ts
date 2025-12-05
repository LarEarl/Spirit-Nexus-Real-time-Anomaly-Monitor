import { Spirit } from '@/shared/types/spirit';
import { SpiritsArraySchema, CaptureResponseSchema } from '@/shared/lib/validation/spirit.schema';

export const spiritApi = {
  getAll: async (): Promise<Spirit[]> => {
    const response = await fetch('/api/spirits');
    
    if (!response.ok) {
      throw new Error('Failed to fetch spirits');
    }
    
    const data = await response.json();
    return SpiritsArraySchema.parse(data);
  },
  
  capture: async (id: string): Promise<{ success: boolean; spirit?: Spirit; error?: string }> => {
    const response = await fetch('/api/spirits/capture', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });
    
    const data = await response.json();
    const validatedData = CaptureResponseSchema.parse(data);
    
    if (!response.ok) {
      throw new Error(validatedData.error || 'Failed to capture spirit');
    }
    
    return validatedData;
  },
};
