import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spiritApi, SPIRITS_QUERY_KEY } from '@/entities/spirit';
import { Spirit } from '@/shared/types/spirit';

export function useCaptureSpirit() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (spiritId: string) => spiritApi.capture(spiritId),
    
    onMutate: async (spiritId) => {
      await queryClient.cancelQueries({ queryKey: SPIRITS_QUERY_KEY });
      
      const previousSpirits = queryClient.getQueryData<Spirit[]>(SPIRITS_QUERY_KEY);
      
      if (previousSpirits) {
        queryClient.setQueryData<Spirit[]>(
          SPIRITS_QUERY_KEY,
          previousSpirits.map((spirit) =>
            spirit.id === spiritId
              ? { ...spirit, status: 'Captured' as const }
              : spirit
          )
        );
      }
      
      return { previousSpirits };
    },
    
    onError: (error, spiritId, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(SPIRITS_QUERY_KEY, context.previousSpirits);
      }
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: SPIRITS_QUERY_KEY });
    },
  });
}
