import { clsx, type ClassValue } from "clsx";
import { decompressFrames, ParsedFrame, parseGIF } from "gifuct-js";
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

export function createCanvasFromFrame(frame: ParsedFrame) {
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = frame.dims.width;
  tempCanvas.height = frame.dims.height;

  const tempCtx = tempCanvas.getContext("2d");
  if (!tempCtx) return;

  const imageData = tempCtx.createImageData(
    frame.dims.width,
    frame.dims.height
  );
  imageData.data.set(frame.patch);
  tempCtx.putImageData(imageData, 0, 0);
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
