"use client";

import { cx } from "class-variance-authority";
import Image from "next/image";
import React, { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLImageElement> {
  itemId: string;
}

export default function ItemIcon({ itemId, className, ...props }: Props) {
  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_ITEM_IMAGE_BASE_URL}/${itemId}`}
      alt="아이템 이미지"
      width={30}
      height={30}
      className={cx("rounded", className)}
      {...props}
    />
  );
}
