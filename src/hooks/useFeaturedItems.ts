import { lookApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export default function useFeaturedItems() {
  return useQuery({
    queryKey: ["featuredItems"],
    queryFn: async () => {
      const response = await lookApi.getFeaturedItems();
      return response.data;
    },
  });
}
