"use client";
import GifPlayer from "@/app/_components/GifPlayer";

import { usePreviewAnimation } from "../_hooks/usePreviewAnimation";
import { useCreateStore } from "@/stores/createStore";
import { useEffect } from "react";

export default function LookPreview() {
  const {
    selectedAnimation,
    setSelectedAnimation,
    selectedAvatarParts,
    selectedJob,
    setPreviewImage,
  } = useCreateStore((state) => ({
    selectedAnimation: state.selectedAnimation,
    setSelectedAnimation: state.setSelectedAnimation,
    selectedAvatarParts: state.selectedAvatarParts,
    selectedJob: state.selectedJob,
    setPreviewImage: state.setPreviewImage,
  }));

  const { frames, isPending } = usePreviewAnimation({
    selectedAvatarParts,
    selectedJob,
    selectedAnimation,
  });

  useEffect(() => {
    if (!isPending) return;
    setPreviewImage("");
  }, [isPending, setPreviewImage]);

  useEffect(() => {
    if (!frames.length) return;
    setPreviewImage(frames[0]);
  }, [frames, setPreviewImage]);

  return (
    <GifPlayer
      urls={frames}
      selectedAnimation={selectedAnimation}
      handleAnimationChange={setSelectedAnimation}
      isPending={isPending}
    />
  );
}
