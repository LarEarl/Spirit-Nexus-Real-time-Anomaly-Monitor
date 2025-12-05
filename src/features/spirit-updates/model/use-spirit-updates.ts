import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { SPIRITS_QUERY_KEY } from '@/entities/spirit';
import { Spirit, ThreatLevel } from '@/shared/types/spirit';
import { SpiritUpdateEventSchema } from '@/shared/lib/validation/spirit.schema';

export function useSpiritUpdates() {
  const queryClient = useQueryClient();
  
  useEffect(() => {
    const eventSource = new EventSource('/api/spirits/updates');
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'spirit-update') {
          const validatedUpdate = SpiritUpdateEventSchema.parse(data.data);
          
          queryClient.setQueryData<Spirit[]>(SPIRITS_QUERY_KEY, (oldSpirits) => {
            if (!oldSpirits) return oldSpirits;
            
            return oldSpirits.map((spirit) =>
              spirit.id === validatedUpdate.id
                ? { ...spirit, threatLevel: validatedUpdate.threatLevel }
                : spirit
            );
          });
        }
      } catch (error) {
        console.error('Error processing SSE event:', error);
      }
    };
    
    eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      eventSource.close();
    };
    
    return () => {
      eventSource.close();
    };
  }, [queryClient]);
}
