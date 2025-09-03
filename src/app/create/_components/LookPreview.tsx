"use client";
import GifPlayer from "@/app/_components/GifPlayer";

import { usePreviewAnimation } from "../_hooks/usePreviewAnimation";
import { useCreateStore } from "@/stores/createStore";

export default function LookPreview() {
  const [
    selectedAnimation,
    setSelectedAnimation,
    selectedAvatarParts,
    selectedJob,
  ] = useCreateStore((state) => [
    state.selectedAnimation,
    state.setSelectedAnimation,
    state.selectedAvatarParts,
    state.selectedJob,
  ]);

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
