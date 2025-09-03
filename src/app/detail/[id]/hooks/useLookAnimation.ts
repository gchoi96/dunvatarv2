import { getLookAnimation } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { ANIMATION } from "@/lib/enum";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export function useLookAnimation(id: string, animation: ANIMATION) {
  const [urls, setUrls] = useState<string[]>([]);

  const createLookAnimation = useMutation({
    mutationKey: [QUERY_KEYS.LOOK_ANIMATION, id, animation],
    mutationFn: () => getLookAnimation(id, animation),
  });

  useEffect(() => {
    createLookAnimation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animation]);

  useEffect(() => {
    if (!createLookAnimation.data) {
      return;
    }
    setUrls(createLookAnimation.data.dataUrls);
  }, [createLookAnimation]);

  return {
    urls,
    isPending: createLookAnimation.isPending,
  };
}
