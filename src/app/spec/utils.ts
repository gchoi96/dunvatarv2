import { ItemRarity } from "@/types/model/SpecDetail";

export const getAvatarBorderColor = (rank: number) => {
  if (rank === 1) {
    return "border-yellow-500/50";
  }
  if (rank === 2) {
    return "border-gray-400/50";
  }
  if (rank === 3) {
    return "border-amber-600/50";
  }
  return "";
};

export const getRankBadgeColor = (rank: number) => {
  if (rank === 1) {
    return "bg-yellow-500";
  }
  if (rank === 2) {
    return "bg-gray-400";
  }
  if (rank === 3) {
    return "bg-amber-600";
  }
  return rank <= 10 ? "bg-primary" : "bg-muted-foreground";
};

export const getRankColor = (rank: number) => {
  if (rank === 1) {
    return "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30";
  }
  if (rank === 2) {
    return "from-gray-400/20 to-gray-500/20 border-gray-400/30";
  }
  if (rank === 3) {
    return "from-amber-600/20 to-amber-700/20 border-amber-600/30";
  }
  if (rank <= 10) {
    return "from-primary/10 to-primary/20 border-primary/20";
  }
  return "bg-card";
};

export const getPageRange = (page: number, totalPages: number) => {
  const delta = 2;
  const range = [];
  const rangeWithDots = [];

  for (
    let i = Math.max(2, page - delta);
    i <= Math.min(totalPages - 1, page + delta);
    i++
  ) {
    range.push(i);
  }

  if (page - delta > 2) {
    rangeWithDots.push(1, "...");
  } else if (totalPages > 1) {
    rangeWithDots.push(1);
  }

  rangeWithDots.push(...range);

  if (page + delta < totalPages - 1) {
    rangeWithDots.push("...", totalPages);
  } else {
    rangeWithDots.push(totalPages);
  }

  return rangeWithDots;
};

export const getAvatarUrl = (server: string, id: string) =>
  `${process.env.NEXT_PUBLIC_CHARACTER_IMAGE_URL}/${server}/characters/${id}?zoom=1`;

export const getItemIconUrl = (id: string) =>
  `${process.env.NEXT_PUBLIC_ITEM_IMAGE_BASE_URL}/${id}`;

export const getRarityTextColor = (rarity: ItemRarity) => {
  if (rarity === "에픽") {
    return "text-[#D39500]";
  }
  if (rarity === "레전더리") {
    return "text-[#FF0000]";
  }
  if (rarity === "태초") {
    return "text-[#36393F]";
  }
  if (rarity === "유니크") {
    return "text-[#DB00DB]";
  }
  if (rarity === "레어") {
    return "text-[#5001BC]";
  }

  return "";
};
