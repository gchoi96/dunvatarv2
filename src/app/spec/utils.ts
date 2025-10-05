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

export const getRarityTextColor = (rarity: ItemRarity | string) => {
  if (rarity === "에픽") {
    return `text-[#FFB400]`;
  }
  if (rarity === "레전더리") {
    return `text-[#FF7800]`;
  }
  if (rarity === "태초") {
    return `bg-[linear-gradient(to_bottom,#28d931,#33acea)] bg-clip-text text-transparent`;
  }
  if (rarity === "유니크") {
    return `text-[#FF00FF]`;
  }
  if (rarity === "레어") {
    return `text-[#B36BFF]`;
  }

  return "";
};
export const getRarityBGColor = (rarity: ItemRarity | string) => {
  console.log(rarity);
  if (rarity === "에픽") {
    return `bg-[#FFB400]`;
  }
  if (rarity === "레전더리") {
    return `bg-[#FF7800]`;
  }
  if (rarity === "태초") {
    return "bg-[linear-gradient(to_bottom,#28d931,#33acea)]";
  }
  if (rarity === "유니크") {
    return ` bg-[#FF00FF]`;
  }
  if (rarity === "레어") {
    return `bg-[#B36BFF]`;
  }

  return "";
};

export const getSetShortName = (fullName: string) => {
  if (fullName === "영원히 이어지는 황금향 세트") {
    return "황금향";
  }
  if (fullName === "무리 사냥의 길잡이 세트") {
    return "무리";
  }
  if (fullName === "용투장의 난 세트") {
    return "용투장";
  }
  if (fullName === "세렌디피티 세트") {
    return "세렌";
  }
  if (fullName === "고대 전장의 발키리 세트") {
    return "발키리";
  }
  if (fullName === "마력의 영역 세트") {
    return "마력";
  }
  if (fullName === "압도적인 자연 세트") {
    return "자연";
  }
  if (fullName === "그림자에 숨은 죽음 세트") {
    return "그림자";
  }
  if (fullName === "에테리얼 오브 아츠 세트") {
    return "에테리얼";
  }
  if (fullName === "한계를 넘어선 에너지 세트") {
    return "한계";
  }
  if (fullName === "칠흑의 정화 세트") {
    return "칠흑";
  }
  if (fullName === "소울 페어리 세트") {
    return "페어리";
  }
  if (fullName === "차원 속의 에너지 세트") {
    return "차원";
  }
  if (fullName === "테라 스카이 디스크 세트") {
    return "버퍼고유";
  }
  if (fullName === "신도의 맹세 세트") {
    return "버퍼고유";
  }
};
