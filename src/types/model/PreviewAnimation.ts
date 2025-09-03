import { ANIMATION, JOB, SLOT } from "@/lib/enum";

export interface PreviewAnimationRequest {
  job: JOB;
  items: { slot: SLOT; id: string; dye?: number }[];
  motionType: ANIMATION;
}

export default interface PreviewAnimationResponse {
  dataUrl: string;
}
