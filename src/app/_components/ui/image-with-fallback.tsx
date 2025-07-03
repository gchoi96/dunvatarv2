import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface ImageWithFallbackProps extends ImageProps {
  fallbackSrc: string;
}

export default function ImageWithFallback({
  fallbackSrc,
  ...props
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(props.src);

  const onError = () => {
    setImgSrc(fallbackSrc);
  };

  return <Image {...props} alt={props.alt} src={imgSrc} onError={onError} />;
}
