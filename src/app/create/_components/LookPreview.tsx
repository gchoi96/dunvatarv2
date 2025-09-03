"use client";
import GifPlayer from "@/app/_components/GifPlayer";

import { useCreateStore } from "@/stores";
import { usePreviewAnimation } from "../_hooks/usePreviewAnimation";

export default function LookPreview() {
  const selectedAnimation = useCreateStore((state) => state.selectedAnimation);
  const setSelectedAnimation = useCreateStore(
    (state) => state.setSelectedAnimation
  );
  const selectedAvatarParts = useCreateStore(
    (state) => state.selectedAvatarParts
  );
  const selectedJob = useCreateStore((state) => state.selectedJob);

  const { frames, isPending } = usePreviewAnimation({
    selectedAvatarParts,
    selectedJob,
    selectedAnimation,
  });

  return (
    <GifPlayer
      urls={frames}
      selectedAnimation={selectedAnimation}
      handleAnimationChange={setSelectedAnimation}
      isPending={isPending}
    />
  );
}
