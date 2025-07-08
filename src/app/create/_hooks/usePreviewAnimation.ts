import { lookApi } from "@/lib/api";
import { ANIMATION, JOB, SLOT } from "@/lib/enum";
import { useCreateStore } from "@/stores";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";

export default function usePreviewAnimation() {
  const selectedAvatarParts = useCreateStore(
    (state) => state.selectedAvatarParts
  );
  const selectedJob = useCreateStore((state) => state.selectedJob);
  const selectedAnimation = useCreateStore((state) => state.selectedAnimation);
  const items = useMemo(
    () =>
      Object.values(selectedAvatarParts).map((part) => {
        console.log(part);
        const item: { slot: SLOT; id: string; dye?: number } = {
          slot: part.slot as SLOT,
          id: part.avatarPart.id,
        };
        if (part.dyeColor) {
          item.dye = part.dyeColor;
        }
        return item;
      }),
    [selectedAvatarParts]
  );

  const createPreviewAnimation = useMutation({
    mutationFn: () =>
      lookApi
        .createPreviewAnimation({
          job: selectedJob as JOB,
          items,
          motionType: selectedAnimation as ANIMATION,
        })
        .then((result) => result.data),
  });

  useEffect(() => {
    createPreviewAnimation.mutate();
  }, [selectedAvatarParts, selectedAnimation]);

  return {
    url: createPreviewAnimation.data?.dataUrl ?? "",
    isPending: createPreviewAnimation.isPending,
  };
}
