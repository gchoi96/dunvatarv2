import { lookApi } from "@/lib/api";
import { ANIMATION } from "@/lib/enum";

import { useDetailStore } from "@/stores";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export default function useLookAnimation(id: string) {
  const [url, setUrl] = useState(
    `${process.env.NEXT_PUBLIC_ANIMATION_URL}/${id}.gif`
  );
  const animation = useDetailStore((state) => state.animation);

  const createLookAnimation = useMutation({
    mutationFn: () =>
      lookApi.getLookAnimation(id, animation).then((result) => result.data),
  });

  useEffect(() => {
    if (animation === ANIMATION.IDLE) {
      setUrl(`${process.env.NEXT_PUBLIC_ANIMATION_URL}/${id}.gif`);
      return;
    }
    createLookAnimation.mutate();
  }, [animation]);

  useEffect(() => {
    if (!createLookAnimation.data) {
      return;
    }
    setUrl(createLookAnimation.data.dataUrl);
  }, [createLookAnimation.data]);

  return {
    url,
    isPending: createLookAnimation.isPending,
  };
}
