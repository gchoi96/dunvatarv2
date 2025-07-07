import { ANIMATION, JOB, LOOK_ORDER_TYPE, SLOT } from "./enum";

export const JOB_MAP: Record<JOB, { id: string; display: string }> = {
  [JOB.SWORDMAN]: {
    id: "41f1cdc2ff58bb5fdc287be0db2a8df3",
    display: "귀검사(남)",
  },
  [JOB.SWORDMAN_AT]: {
    id: "1645c45aabb008c98406b3a16447040d",
    display: "귀검사(여)",
  },
  [JOB.FIGHTER]: {
    id: "a7a059ebe9e6054c0644b40ef316d6e9",
    display: "격투가(여)",
  },
  [JOB.FIGHTER_AT]: {
    id: "ca0f0e0e9e1d55b5f9955b03d9dd213c",
    display: "격투가(남)",
  },
  [JOB.MAGE]: {
    id: "3909d0b188e9c95311399f776e331da5",
    display: "마법사(여)",
  },
  [JOB.MAGE_AT]: {
    id: "a5ccbaf5538981c6ef99b236c0a60b73",
    display: "마법사(남)",
  },
  [JOB.PRIEST]: {
    id: "f6a4ad30555b99b499c07835f87ce522",
    display: "프리스트(남)",
  },
  [JOB.PRIEST_AT]: {
    id: "0c1b401bb09241570d364420b3ba3fd7",
    display: "프리스트(여)",
  },
  [JOB.THIEF]: { id: "ddc49e9ad1ff72a00b53c6cff5b1e920", display: "도적" },
  [JOB.KNIGHT]: { id: "0ee8fa5dc525c1a1f23fc6911e921e4a", display: "나이트" },
  [JOB.DEMONICLANCER]: {
    id: "3deb7be5f01953ac8b1ecaa1e25e0420",
    display: "마창사",
  },
  [JOB.GUNBLADER]: {
    id: "986c2b3d72ee0e4a0b7fcfbe786d4e02",
    display: "총검사",
  },
  [JOB.ARCHER]: { id: "b9cb48777665de22c006fabaf9a560b3", display: "아처" },
};

export const LOOK_ORDER_TYPE_MAP: Record<
  LOOK_ORDER_TYPE,
  { id: string; display: string }
> = {
  [LOOK_ORDER_TYPE.LATEST]: { id: "LATEST", display: "최신순" },
  [LOOK_ORDER_TYPE.VIEWS]: { id: "VIEWS", display: "조회순" },
  [LOOK_ORDER_TYPE.LIKES]: { id: "LIKES", display: "인기순" },
};

export const SLOT_MAP: Record<SLOT, { id: string; display: string }> = {
  [SLOT.HAIR]: { id: "HAIR", display: "머리" },
  [SLOT.HEADGEAR]: { id: "HEADGEAR", display: "모자" },
  [SLOT.FACE]: { id: "FACE", display: "얼굴" },
  [SLOT.BREAST]: { id: "BREAST", display: "목가슴" },
  [SLOT.JACKET]: { id: "JACKET", display: "상의" },
  [SLOT.SKIN]: { id: "SKIN", display: "피부" },
  [SLOT.WAIST]: { id: "WAIST", display: "허리" },
  [SLOT.PANTS]: { id: "PANTS", display: "하의" },
  [SLOT.SHOES]: { id: "SHOES", display: "신발" },
  [SLOT.WEAPON]: { id: "WEAPON", display: "무기" },
};

export const ANIMATION_MAP: Record<ANIMATION, { id: string; display: string }> =
  {
    [ANIMATION.IDLE]: { id: "IDLE", display: "대기" },
    [ANIMATION.IDLE2]: { id: "IDLE2", display: "대기2" },
    [ANIMATION.WALK]: { id: "WALK", display: "걷기" },
    [ANIMATION.JUMP]: { id: "JUMP", display: "점프" },
  };
