import { useQuery } from "@tanstack/react-query";
import { getNotices } from "@/lib/api";

export default function useNotices() {
  return useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      const response = await getNotices();
      return response.data;
    },
  });
}
