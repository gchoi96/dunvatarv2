import { LookAvatarPart } from "./LookAvatarPart";

export interface Look {
  id: string;
  job: string;
  title: string;
  likeCount: number;
  viewCount: number;
  createdAt: string;
  lookAvatarParts: LookAvatarPart[];
}
