import { ANIMATION, JOB, SLOT } from "@/lib/enum";
import { mapAvatarPartsToItems } from "@/lib/utils";
import { LookAvatarPart } from "@/types/LookAvatarPart";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { createPreviewAnimation as mutationFn } from "@/lib/api";
import { MUTATION_KEYS } from "@/lib/constants";

const EMPTY_URLS: string[] = [];

export function usePreviewAnimation({
  selectedAvatarParts,
  selectedJob,
  selectedAnimation,
}: {
  selectedAvatarParts: Partial<Record<SLOT, LookAvatarPart>>;
  selectedJob: string;
  selectedAnimation: string;
}) {
  const items = useMemo(
    () => mapAvatarPartsToItems(selectedAvatarParts),
    [selectedAvatarParts]
  );

  const body = {
    job: selectedJob as JOB,
    items,
    motionType: selectedAnimation as ANIMATION,
  };

  const mutation = useMutation({
    mutationFn: () => mutationFn(body),
    mutationKey: [MUTATION_KEYS.CREATE_PREVIEW_ANIMATION, JSON.stringify(body)],
  });

  useEffect(() => {
    mutation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAvatarParts, selectedAnimation]);

  return {
    frames: mutation.data?.dataUrls ?? EMPTY_URLS,
    isPending: mutation.isPending,
  };
}
