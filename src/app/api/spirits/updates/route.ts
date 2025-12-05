import { NextRequest } from 'next/server';
import {
  getRandomActiveSpiritId,
  getRandomThreatLevel,
  updateSpiritThreatLevel,
} from '@/shared/lib/mock/spirits';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    async start(controller) {
      const sendEvent = (data: any) => {
        const message = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(message));
      };
      
      sendEvent({ type: 'connected', message: 'SSE connection established' });
      
      const intervalId = setInterval(() => {
        try {
          const spiritId = getRandomActiveSpiritId();
          
          if (spiritId) {
            const newThreatLevel = getRandomThreatLevel();
            const updatedSpirit = updateSpiritThreatLevel(spiritId, newThreatLevel);
            
            if (updatedSpirit) {
              sendEvent({
                type: 'spirit-update',
                data: {
                  id: updatedSpirit.id,
                  threatLevel: updatedSpirit.threatLevel,
                },
              });
            }
          }
        } catch (error) {
          console.error('Error sending SSE event:', error);
        }
      }, 5000);
      
      request.signal.addEventListener('abort', () => {
        clearInterval(intervalId);
        controller.close();
      });
    },
  });
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
