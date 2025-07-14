import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateStore } from "@/stores";
import { GetLookDetailResponseDto, LookAvatarPart } from "@/types/api";
import { useEffect, useLayoutEffect } from "react";
import { SLOT } from "@/lib/enum";

// TODO: isDirty 체크 후 저장 가능하도록 수정

export default function useTemplateData() {
  const template = useSearchParams().get("template");
  const queryClient = useQueryClient();
  const router = useRouter();
  const setSelectedJob = useCreateStore((state) => state.setSelectedJob);
  const setSelectedAvatarParts = useCreateStore(
    (state) => state.setSelectedAvatarParts
  );

  useLayoutEffect(() => {
    if (!template) {
      router.replace("/create");
      return;
    }
    const templateData: GetLookDetailResponseDto | undefined =
      queryClient.getQueryData(["lookDetail", template]);
    if (!templateData) {
      router.replace("/create");
      return;
    }
    console.log("templateData", templateData);
    setSelectedJob(templateData.job);
    setSelectedAvatarParts(
      templateData.lookAvatarParts.reduce(
        (acc, part) => {
          acc[part.slot as SLOT] = part;
          return acc;
        },
        {} as Record<SLOT, LookAvatarPart>
      )
    );
  }, [template, setSelectedJob, setSelectedAvatarParts, queryClient, router]);
}
