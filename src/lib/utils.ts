import { clsx, type ClassValue } from "clsx";
import { decompressFrames, parseGIF } from "gifuct-js";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ko";

dayjs.extend(relativeTime);
dayjs.locale("ko");

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function getFramesFromGif(src: string) {
  const res = await fetch(src);
  const buffer = await res.arrayBuffer();
  const gif = parseGIF(buffer);
  const frames = decompressFrames(gif, true);
  return frames;
}

export function createCanvasFromFrame(frame: HTMLImageElement) {
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = 200;
  tempCanvas.height = 230;

  const tempCtx = tempCanvas.getContext("2d");
  if (!tempCtx) return;

  tempCanvas.width = frame.width;
  tempCanvas.height = frame.height;

  tempCtx.drawImage(frame, 0, 0);

  return tempCanvas;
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
  if (n >= 1e3 && n < 1e4) return +(n / 1e3).toFixed(1) + "천";
  if (n >= 1e4 && n < 1e8) return +(n / 1e4).toFixed(1) + "만";
  if (n >= 1e8 && n < 1e12) return +(n / 1e8).toFixed(1) + "억";
  if (n >= 1e12) return +(n / 1e12).toFixed(1) + "조";
  return n + "";
};

export const createQueryString = (params: object) => {
  const searchParams = new URLSearchParams(
    Object.entries(params).reduce<Record<string, string>>(
      (acc, [key, value]) => {
        if (Array.isArray(value)) {
          acc[key] = value.join(",");
        } else {
          acc[key] = String(value);
        }
        return acc;
      },
      {}
    )
  );
  return searchParams.toString();
};
