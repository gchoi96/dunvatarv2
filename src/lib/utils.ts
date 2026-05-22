import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ko";
import { SLOT } from "./enum";
import { LookAvatarPart } from "@/types/LookAvatarPart";

dayjs.extend(relativeTime);
dayjs.locale("ko");

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string) {
  const today = dayjs();
  const dateObj = dayjs(date);

  const diff = today.diff(date, "day");
  if (diff < 1) {
    return dateObj.fromNow();
  }
  return dateObj.format("YYYY-MM-DD");
}

export function formatUpdatedDate(date: string) {
  return dayjs(date).format("YYYY-MM-DD HH:mm");
}

export const formatNumberWithUnits = (n: number) => {
  if (n < 1e3) return n + "";
  if (n < 1e4) return +(n / 1e3).toFixed(1) + "천";
  if (n < 1e8) return +(n / 1e4).toFixed(1) + "만";
  if (n < 1e12) return +(n / 1e8).toFixed(1) + "억";
  return +(n / 1e12).toFixed(1) + "조";
};

export const createQueryString = (params: object) => {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, String(v)));
    } else {
      searchParams.set(key, String(value));
    }
  }
  return searchParams.toString();
};

export const mapAvatarPartsToItems = (
  parts: Partial<Record<SLOT, LookAvatarPart>>
): { slot: SLOT; id: string; dye?: number }[] =>
  Object.values(parts).map((part) => ({
    slot: part.slot as SLOT,
    id: part.avatarPart.id,
    ...(part.dyeColor ? { dye: part.dyeColor } : {}),
  }));
