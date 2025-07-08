"use client";
import GifPlayer from "@/app/_components/GifPlayer";
import usePreviewAnimation from "@/app/create/_hooks/usePreviewAnimation";

export default function LookPreview() {
  const { url, selectedAnimation, setSelectedAnimation } =
    usePreviewAnimation();

  return (
    <GifPlayer
      src={url}
      selectedAnimation={selectedAnimation}
      handleAnimationChange={setSelectedAnimation}
    />
  );
}
