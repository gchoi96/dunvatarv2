import { SLOT } from "@/lib/enum";
import Image, { ImageProps } from "next/image";
import { useCallback, useState } from "react";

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
