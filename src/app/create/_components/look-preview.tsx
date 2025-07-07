"use client";
import GifPlayer from "@/app/_components/gif-player";
import usePreviewAnimation from "@/app/list/_hooks/use-preview-animation";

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
