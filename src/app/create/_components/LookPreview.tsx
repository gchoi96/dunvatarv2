"use client";
import GifPlayer from "@/app/_components/GifPlayer";
import usePreviewAnimation from "@/app/create/_hooks/usePreviewAnimation";
import { useCreateStore } from "@/stores";

export default function LookPreview() {
  const selectedAnimation = useCreateStore((state) => state.selectedAnimation);
  const setSelectedAnimation = useCreateStore(
    (state) => state.setSelectedAnimation
  );
  const { url, isPending } = usePreviewAnimation();
  return (
    <GifPlayer
      src={url}
      selectedAnimation={selectedAnimation}
      handleAnimationChange={setSelectedAnimation}
      isPending={isPending}
    />
  );
}
