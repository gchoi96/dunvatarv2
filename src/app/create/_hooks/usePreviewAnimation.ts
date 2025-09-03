import { ANIMATION, JOB, SLOT } from "@/lib/enum";
import { LookAvatarPart } from "@/types/LookAvatarPart";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { createPreviewAnimation as mutationFn } from "@/lib/api";
import { MUTATION_KEYS } from "@/lib/constants";
export function usePreviewAnimation({
  selectedAvatarParts,
  selectedJob,
  selectedAnimation,
}: {
  selectedAvatarParts: { [key in SLOT]?: LookAvatarPart };
  selectedJob: string;
  selectedAnimation: string;
}) {
  const items = useMemo(
    () =>
      Object.values(selectedAvatarParts).map((part) => {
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

  const body = {
    job: selectedJob as JOB,
    items,
    motionType: selectedAnimation as ANIMATION,
  };

  const createPreviewAnimation = useMutation({
    mutationFn: () => {
      return mutationFn(body);
    },
    mutationKey: [MUTATION_KEYS.CREATE_PREVIEW_ANIMATION, JSON.stringify(body)],
  });

  useEffect(() => {
    createPreviewAnimation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAvatarParts, selectedAnimation]);

  return {
    frames: createPreviewAnimation.data?.dataUrls ?? [],
    isPending: createPreviewAnimation.isPending,
  };
}
