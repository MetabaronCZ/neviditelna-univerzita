import axios, { AxiosError } from 'axios';
import { useQuery, UseQueryReturnType } from '@tanstack/vue-query';
import { DomainDetailData } from '@project/api-types';

import { parseDomainDetailResponse } from 'modules/domain';

const baseUrl = '/api';

export const useGetDomainDetail = (
  id: string,
): UseQueryReturnType<DomainDetailData | null, AxiosError> => {
  return useQuery<DomainDetailData | null, AxiosError, DomainDetailData | null>(
    {
      queryKey: ['domain', id],
      queryFn: async () => {
        try {
          const response = await axios.get(`${baseUrl}/domain/detail`);
          return parseDomainDetailResponse(response.data);
        } catch (error) {
          // force HTTP 404 errors to return "null" (without throwing)
          if (error instanceof AxiosError && 404 === error.status) {
            return null;
          }
          throw error;
        }
      },
      retry: false,
      refetchOnWindowFocus: false,
    },
  );
};
