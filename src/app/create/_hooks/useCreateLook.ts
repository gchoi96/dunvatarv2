import { createLook } from "@/lib/api";
import { JOB, SLOT } from "@/lib/enum";
import { LookAvatarPart } from "@/types/LookAvatarPart";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

export function useCreateLook({
  selectedAvatarParts,
  selectedJob,
}: {
  selectedAvatarParts: { [key in SLOT]?: LookAvatarPart };
  selectedJob: string;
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

  return useMutation({
    mutationFn: () =>
      createLook({
        job: selectedJob as JOB,
        items,
      }).then((result) => result),
  });
}
