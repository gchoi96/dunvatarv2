import { LookAvatarPart } from "../LookAvatarPart";

export interface FromCharacterResponse {
  lookId: string;
  title: string;
  message: string;
}

export interface FromCharacterResponseV2 {
  job: string;
  lookAvatarParts: LookAvatarPart[];
}

export interface FromCharacterError {
  message: string;
}
