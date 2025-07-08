import { lookApi } from "@/lib/api";
import { JOB, SLOT } from "@/lib/enum";
import { useCreateStore } from "@/stores";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

export default function useCreateLook() {
  const selectedAvatarParts = useCreateStore(
    (state) => state.selectedAvatarParts
  );
  const selectedJob = useCreateStore((state) => state.selectedJob);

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

  return useMutation({
    mutationFn: () =>
      lookApi
        .createLook({
          job: selectedJob as JOB,
          items,
        })
        .then((result) => result.data),
  });
}
