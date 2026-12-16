import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./axios";
import { useAuthStore } from "../features/authStore";

export function useDeleteAd() {
  const token = useAuthStore(s => s.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (adId) => {
      await api.delete(`/ads/${adId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-ads"] });
      queryClient.invalidateQueries({ queryKey: ["ads"] });
    },
  });
}
