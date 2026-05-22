import { createLook } from "@/lib/api";
import { JOB, SLOT } from "@/lib/enum";
import { mapAvatarPartsToItems } from "@/lib/utils";
import { LookAvatarPart } from "@/types/LookAvatarPart";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

export function useCreateLook({
  selectedAvatarParts,
  selectedJob,
}: {
  selectedAvatarParts: Partial<Record<SLOT, LookAvatarPart>>;
  selectedJob: string;
}) {
  const items = useMemo(
    () => mapAvatarPartsToItems(selectedAvatarParts),
    [selectedAvatarParts]
  );

  return useMutation({
    mutationFn: () =>
      createLook({
        job: selectedJob as JOB,
        items,
      }),
  });
}
