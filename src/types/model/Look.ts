import { JOB, SLOT } from "@/lib/enum";
import { LookAvatarPart } from "../LookAvatarPart";

export interface LookResponse {
  id: string;
  title: string;
  job: string;
  likeCount: number;
  viewCount: number;
  createdAt: string;
  liked: boolean;
  lookAvatarParts: LookAvatarPart[];
}

export interface CreateLookRequest {
  job: JOB;
  items: { slot: SLOT; id: string; dye?: number }[];
}

export interface CreateLookResponse {
  lookId: string;
  title: string;
  message: string;
}
