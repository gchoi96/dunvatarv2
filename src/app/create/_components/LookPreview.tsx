"use client";
import GifPlayer from "@/app/_components/GifPlayer";
import { usePreviewAnimation } from "@/hooks/api";

import { useCreateStore } from "@/stores";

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
