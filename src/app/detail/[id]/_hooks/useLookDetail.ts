import { lookApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export default function useLookDetail(id: string) {
  return useQuery({
    queryKey: ["lookDetail", id],
    queryFn: async () => {
      const response = await lookApi.getLookDetail(id);
      return response.data;
    },
  });
}
