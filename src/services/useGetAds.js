// Hook React Query pour récupérer les annonces
import { useQuery } from '@tanstack/react-query';
import api from './axios';
import { useAuthStore } from '../features/authStore';

export function useGetAds(filters = {}) {
  const token = useAuthStore(s => s.token);
  const userId = useAuthStore(s => s.user?.id);
  return useQuery({
    queryKey: ['ads', userId, filters],
    enabled: Boolean(token),
    queryFn: async () => {
      const params = new URLSearchParams(filters).toString();
      const res = await api.get(`/ads${params ? '?' + params : ''}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // On s'assure de toujours retourner un tableau
      if (Array.isArray(res.data)) return res.data;
      if (Array.isArray(res.data.ads)) return res.data.ads;
      return [];
    },
  });

}
