import { useQuery } from '@tanstack/react-query';
import { spiritApi } from '../api/spirit-api';

export const SPIRITS_QUERY_KEY = ['spirits'];

export function useSpirits() {
  return useQuery({
    queryKey: SPIRITS_QUERY_KEY,
    queryFn: spiritApi.getAll,
    refetchInterval: false,
    refetchOnWindowFocus: false,
  });
}
