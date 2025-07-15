"use client";
import { SLOT } from "@/lib/enum";
import Image, { ImageProps } from "next/image";
import { useCallback, useEffect, useState } from "react";

interface AvatarIconProps extends Omit<ImageProps, "src"> {
  itemId: string;
  slot: SLOT;
}

export default function AvatarIcon({
  itemId,
  slot,
  ...props
}: AvatarIconProps) {
  const [src, setSrc] = useState(
    `${process.env.NEXT_PUBLIC_ICON_URL}/${itemId}`
  );

  const onError = useCallback(() => {
    setSrc(`/clone/${slot}.png`);
  }, [slot]);

  useEffect(() => {
    setSrc(`${process.env.NEXT_PUBLIC_ICON_URL}/${itemId}`);
  }, [itemId]);

  return (
    <Image
      {...props}
      alt={props.alt}
      src={src}
      onError={onError}
      fill
      className="scale-110"
    />
  );
}
