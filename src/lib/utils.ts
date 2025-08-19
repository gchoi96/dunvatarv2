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
