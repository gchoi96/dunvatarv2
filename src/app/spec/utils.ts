import { ItemRarity } from "@/types/model/SpecDetail";

interface RankStyles {
  border: string;
  badge: string;
  gradient: string;
}

const RANK_STYLES: Record<number, RankStyles> = {
  1: {
    border: "border-yellow-500/50",
    badge: "bg-yellow-500",
    gradient: "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30",
  },
  2: {
    border: "border-gray-400/50",
    badge: "bg-gray-400",
    gradient: "from-gray-400/20 to-gray-500/20 border-gray-400/30",
  },
  3: {
    border: "border-amber-600/50",
    badge: "bg-amber-600",
    gradient: "from-amber-600/20 to-amber-700/20 border-amber-600/30",
  },
};

export const getAvatarBorderColor = (rank: number) =>
  RANK_STYLES[rank]?.border ?? "";

export const getRankBadgeColor = (rank: number) => {
  if (RANK_STYLES[rank]) return RANK_STYLES[rank].badge;
  return rank <= 10 ? "bg-primary" : "bg-muted-foreground";
};

export const getRankColor = (rank: number) => {
  if (RANK_STYLES[rank]) return RANK_STYLES[rank].gradient;
  if (rank <= 10) return "from-primary/10 to-primary/20 border-primary/20";
  return "bg-card";
};

export const getPageRange = (page: number, totalPages: number) => {
  const delta = 2;
  const range: number[] = [];
  const rangeWithDots: (number | string)[] = [];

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

interface RarityStyles {
  text: string;
  bg: string;
}

const RARITY_STYLES: Record<string, RarityStyles> = {
  에픽: { text: "text-[#FFB400]", bg: "bg-[#FFB400]" },
  레전더리: { text: "text-[#FF7800]", bg: "bg-[#FF7800]" },
  태초: {
    text: "bg-[linear-gradient(to_bottom,#28d931,#33acea)] bg-clip-text text-transparent",
    bg: "bg-[linear-gradient(to_bottom,#28d931,#33acea)]",
  },
  유니크: { text: "text-[#FF00FF]", bg: "bg-[#FF00FF]" },
  레어: { text: "text-[#B36BFF]", bg: "bg-[#B36BFF]" },
};

export const getRarityTextColor = (rarity: ItemRarity | string) =>
  RARITY_STYLES[rarity]?.text ?? "";

export const getRarityBGColor = (rarity: ItemRarity | string) =>
  RARITY_STYLES[rarity]?.bg ?? "";

const SET_SHORT_NAMES: Record<string, string> = {
  "영원히 이어지는 황금향 세트": "황금향",
  "무리 사냥의 길잡이 세트": "무리",
  "용투장의 난 세트": "용투장",
  "세렌디피티 세트": "세렌",
  "고대 전장의 발키리 세트": "발키리",
  "마력의 영역 세트": "마력",
  "압도적인 자연 세트": "자연",
  "그림자에 숨은 죽음 세트": "그림자",
  "에테리얼 오브 아츠 세트": "에테리얼",
  "한계를 넘어선 에너지 세트": "한계",
  "칠흑의 정화 세트": "칠흑",
  "소울 페어리 세트": "페어리",
  "차원 속의 이야기 세트": "차원",
  "테라 스카이 디스크 세트": "버퍼고유",
  "신도의 맹세 세트": "버퍼고유",
};

export const getSetShortName = (fullName: string) =>
  SET_SHORT_NAMES[fullName] ?? "";
