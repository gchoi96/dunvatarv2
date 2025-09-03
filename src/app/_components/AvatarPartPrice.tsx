"use client";

import { cn, formatUpdatedDate } from "@/lib/utils";
import { AvatarPart } from "@/types/AvatarPart";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@radix-ui/react-hover-card";
import { CircleQuestionMark } from "lucide-react";
import { useMemo } from "react";

interface Props {
  avatarPart: AvatarPart;
}
const selectedFontVariants = "font-bold text-primary";
export default function AvatarPartPrice({ avatarPart }: Props) {
  const createPriceString = (price?: number) => {
    return price ? `${price.toLocaleString()} 골드` : "정보 없음";
  };

  const selectedPrice = useMemo(
    () =>
      avatarPart.averagePrice || avatarPart.latestPrice
        ? Math.min(
            avatarPart.averagePrice || Number.MAX_SAFE_INTEGER,
            avatarPart.latestPrice || Number.MAX_SAFE_INTEGER
          )
        : null,
    [avatarPart]
  );

  return (
    <HoverCard>
      <HoverCardTrigger>
        <button
          className={cn(
            "flex gap-1 items-center bg-none",
            selectedPrice && "cursor-pointer"
          )}
        >
          <span className={"font-medium text-foreground"}>
            {selectedPrice
              ? `${selectedPrice.toLocaleString()} 골드`
              : "가격 정보 없음"}
          </span>
          {selectedPrice && (
            <CircleQuestionMark className="text-primary h-3 w-3 mt-[1.5px]" />
          )}
        </button>
      </HoverCardTrigger>
      {selectedPrice && (
        <HoverCardContent className="twitter-card z-100">
          <div className="flex flex-col gap-2 text-[10px]">
            <div className="flex flex-col gap-1">
              <p
                className={cn(
                  selectedPrice === avatarPart.latestPrice &&
                    selectedFontVariants
                )}
              >
                {`최근 거래가 : ${createPriceString(avatarPart.latestPrice)}`}
              </p>
              <p
                className={cn(
                  selectedPrice === avatarPart.averagePrice &&
                    selectedFontVariants
                )}
              >
                {`평균 거래가 : ${createPriceString(avatarPart.averagePrice)}`}
              </p>
            </div>
            <div className="flex w-full justify-center">
              <p className="text-[10px]">{`기준 일시 : ${formatUpdatedDate(avatarPart.updatedAt)}`}</p>
            </div>
          </div>
        </HoverCardContent>
      )}
    </HoverCard>
  );
}
