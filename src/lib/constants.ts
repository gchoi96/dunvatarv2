import {
  ANIMATION,
  DYE_COLOR,
  JOB,
  JOB_GROW_ID,
  LOOK_ORDER_TYPE,
  REINFORCE_MATERIAL,
  SERVER,
  SLOT,
} from "./enum";

export const REINFORCE_MATERIAL_MAP: Record<
  REINFORCE_MATERIAL,
  { id: string; display: string }
> = {
  [REINFORCE_MATERIAL.증폭보호권]: {
    id: "55be75a1c024aac3ef84ed3bed5b8db9",
    display: "증폭보호권",
  },
  [REINFORCE_MATERIAL.무색큐브조각]: {
    id: "785e56a0ed4e3efd573da1f56a45217d",
    display: "무색큐브조각",
  },
  [REINFORCE_MATERIAL.조화의결정체]: {
    id: "1f575027600618cabf8a3516601dfd29",
    display: "조화의 결정체",
  },
};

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
  [JOB.GUNNER]: { display: "거너(남)", id: "afdf3b989339de478e85b614d274d1ef" },
  [JOB.GUNNER_AT]: {
    display: "거너(여)",
    id: "944b9aab492c15a8474f96947ceeb9e4",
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
  [LOOK_ORDER_TYPE.DATE]: { id: "DATE", display: "최신순" },
  [LOOK_ORDER_TYPE.LIKE]: { id: "LIKE", display: "인기순" },
  [LOOK_ORDER_TYPE.RANDOM]: { id: "RANDOM", display: "랜덤" },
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
    [ANIMATION.STAND1]: { id: "STAND1", display: "대기1" },
    [ANIMATION.STAND2]: { id: "STAND2", display: "대기2" },
    [ANIMATION.ATTACK]: { id: "ATTACK", display: "공격" },
    [ANIMATION.WALK]: { id: "WALK", display: "걷기" },
    [ANIMATION.RUN]: { id: "RUN", display: "달리기" },
    [ANIMATION.JUMP]: { id: "JUMP", display: "점프" },
  };

export const DYE_COLOR_MAP: Record<
  DYE_COLOR,
  { code: string; display: string }
> = {
  [DYE_COLOR.기본]: { code: "", display: "기본" },
  [DYE_COLOR.녹옥]: { code: "#84D6DC", display: "녹옥" },
  [DYE_COLOR.은회색]: { code: "#9CA29C", display: "은회색" },
  [DYE_COLOR.연다홍]: { code: "#FF7574", display: "연다홍" },
  [DYE_COLOR.황토]: { code: "#E4A264", display: "황토" },
  [DYE_COLOR.레몬]: { code: "#FFF169", display: "레몬" },
  [DYE_COLOR.해록]: { code: "#74C29C", display: "해록" },
  [DYE_COLOR.연하늘]: { code: "#66C4FF", display: "연하늘" },
  [DYE_COLOR.하늘]: { code: "#549AEC", display: "하늘" },
  [DYE_COLOR.회보라]: { code: "#8D8AD4", display: "회보라" },
  [DYE_COLOR.분홍]: { code: "#DC9AC4", display: "분홍" },
  [DYE_COLOR.엉겅퀴]: { code: "#AC82AC", display: "엉겅퀴" },
  [DYE_COLOR.난초]: { code: "#BC63AC", display: "난초" },
  [DYE_COLOR.사틴]: { code: "#9EE0FF", display: "사틴" },
  [DYE_COLOR.연회색]: { code: "#CECCCB", display: "연회색" },
  [DYE_COLOR.루비]: { code: "#F92418", display: "루비" },
  [DYE_COLOR.토파즈]: { code: "#F9A018", display: "토파즈" },
  [DYE_COLOR.금색]: { code: "#FCCE3C", display: "금색" },
  [DYE_COLOR.황록]: { code: "#C4E645", display: "황록" },
  [DYE_COLOR.청록]: { code: "#00EEFF", display: "청록" },
  [DYE_COLOR.군청]: { code: "#3D84ED", display: "군청" },
  [DYE_COLOR.진청]: { code: "#667DFF", display: "진청" },
  [DYE_COLOR.산호]: { code: "#FC9FAC", display: "산호" },
  [DYE_COLOR.선홍]: { code: "#E0607C", display: "선홍" },
  [DYE_COLOR.핫핑크]: { code: "#FF55F9", display: "핫핑크" },
  [DYE_COLOR.회록]: { code: "#8BA4B9", display: "회록" },
  [DYE_COLOR.연황색]: { code: "#BC9C8D", display: "연황색" },
  [DYE_COLOR.진홍]: { code: "#C0221D", display: "진홍" },
  [DYE_COLOR.살구]: { code: "#EC6A2C", display: "살구" },
  [DYE_COLOR.올리브]: { code: "#AEB04A", display: "올리브" },
  [DYE_COLOR.연녹]: { code: "#47D85B", display: "연녹" },
  [DYE_COLOR.진청록]: { code: "#0E9699", display: "진청록" },
  [DYE_COLOR.밤하늘]: { code: "#2C66C0", display: "밤하늘" },
  [DYE_COLOR.청자색]: { code: "#5B4EA4", display: "청자색" },
  [DYE_COLOR.남보라]: { code: "#7C4FA4", display: "남보라" },
  [DYE_COLOR.적토색]: { code: "#A04562", display: "적토색" },
  [DYE_COLOR.자색]: { code: "#B433B0", display: "자색" },
  [DYE_COLOR.강청]: { code: "#45669C", display: "강청" },
  [DYE_COLOR.진회색]: { code: "#74776C", display: "진회색" },
  [DYE_COLOR.진자색]: { code: "#9B1513", display: "진자색" },
  [DYE_COLOR.갈색]: { code: "#955A22", display: "갈색" },
  [DYE_COLOR.풀색]: { code: "#6C9E1C", display: "풀색" },
  [DYE_COLOR.녹색]: { code: "#4C8E64", display: "녹색" },
  [DYE_COLOR.흑록]: { code: "#3C6F74", display: "흑록" },
  [DYE_COLOR.감색]: { code: "#3C4A74", display: "감색" },
  [DYE_COLOR.검보라]: { code: "#4A3764", display: "검보라" },
  [DYE_COLOR.진보라]: { code: "#844674", display: "진보라" },
  [DYE_COLOR.밤색]: { code: "#9C4A4C", display: "밤색" },
};

export const QUERY_KEYS = {
  AVATAR_PARTS: "avatarParts",
  AVATAR_PART_LIST: "avatarPartList",
  AVATAR_PART: "avatarPart",
  LOOK_LIST: "lookList",
  LOOK_DETAIL: "lookDetail",
  LOOK_ANIMATIONS: "lookAnimations",
  NOTICE_LIST: "noticeList",
  NOTICE_DETAIL: "noticeDetail",
  LIST_AVATAR_PART: "listAvatarPart",
  FEATURED_ITEMS: "featuredItems",
  LOOK_ANIMATION: "lookAnimation",
  TOGGLE_LIKE: "toggleLike",
  CHARACTER_SEARCH: "characterSearch",
  AUCTION_INFO: "auctionInfo",
  REINFORCE_MATERIAL_INFO: "reinforceMaterialInfo",
  RANKING_MAIN: "rankingMain",
} as const;

export const MUTATION_KEYS = {
  CREATE_PREVIEW_ANIMATION: "createPreviewAnimation",
} as const;

export const SERVER_MAP: { [key in SERVER]: { id: string; display: string } } =
  {
    [SERVER.ANTON]: { id: "anton", display: "안톤" },
    [SERVER.BAKAL]: { id: "bakal", display: "바칼" },
    [SERVER.CAIN]: { id: "cain", display: "카인" },
    [SERVER.CASILLAS]: { id: "casillas", display: "카시야스" },
    [SERVER.DIREGIE]: { id: "diregie", display: "디레지에" },
    [SERVER.HILDER]: { id: "hilder", display: "힐더" },
    [SERVER.PREY]: { id: "prey", display: "프레이" },
    [SERVER.SIROCO]: { id: "siroco", display: "시로코" },
  };

export const safetyTargetSteps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const reinforceCost = {
  default: 258_720,
  weapon: 739_200,
  cubePerStep: 1000,
};

export const reinforceSuccessRate: {
  [key: number]: {
    defaultRate: number;
    correction: number;
    safetyRate: number;
    safetyCost?: {
      gold: number;
      crystal: number;
      weapon: { gold: number; crystal: number };
    };
  };
} = {
  1: {
    defaultRate: 100,
    safetyRate: 100,
    correction: 0,
    safetyCost: {
      gold: 189_860,
      crystal: 16,
      weapon: { gold: 430_100, crystal: 36 },
    },
  },
  2: {
    defaultRate: 100,
    safetyRate: 100,
    correction: 0,
    safetyCost: {
      gold: 250_360,
      crystal: 21,
      weapon: { gold: 490_600, crystal: 41 },
    },
  },
  3: {
    defaultRate: 100,
    safetyRate: 100,
    correction: 0,
    safetyCost: {
      gold: 310_860,
      crystal: 26,
      weapon: { gold: 551_100, crystal: 46 },
    },
  },
  4: {
    defaultRate: 100,
    safetyRate: 100,
    correction: 0,
    safetyCost: {
      gold: 371_360,
      crystal: 31,
      weapon: { gold: 611_600, crystal: 51 },
    },
  },
  5: {
    defaultRate: 80,
    safetyRate: 70,
    correction: 10,
    safetyCost: {
      gold: 490_750,
      crystal: 46,
      weapon: { gold: 876_652, crystal: 55 },
    },
  },
  6: {
    defaultRate: 70,
    safetyRate: 60,
    correction: 10,
    safetyCost: {
      gold: 615_450,
      crystal: 58,
      weapon: { gold: 1_072_098, crystal: 67 },
    },
  },
  7: {
    defaultRate: 60,
    safetyRate: 50,
    correction: 10,
    safetyCost: {
      gold: 1_043_132,
      crystal: 98,
      weapon: { gold: 1_730_400, crystal: 109 },
    },
  },
  8: {
    defaultRate: 70,
    safetyRate: 50,
    correction: 5,
    safetyCost: {
      gold: 1_157_283,
      crystal: 109,
      weapon: { gold: 1_932_679, crystal: 122 },
    },
  },
  9: {
    defaultRate: 60,
    safetyRate: 40,
    correction: 5,
    safetyCost: {
      gold: 2_246_200,
      crystal: 212,
      weapon: { gold: 3_656_400, crystal: 230 },
    },
  },
  10: {
    defaultRate: 50,
    safetyRate: 30,
    correction: 5,
    safetyCost: {
      gold: 2_937_440,
      crystal: 277,
      weapon: { gold: 5_084_870, crystal: 320 },
    },
  },
  11: {
    defaultRate: 40,
    safetyRate: 0,
    correction: 0,
  },
  12: {
    defaultRate: 30,
    safetyRate: 0,
    correction: 0,
  },
  13: {
    defaultRate: 20,
    safetyRate: 0,
    correction: 0,
  },
  14: {
    defaultRate: 20,
    safetyRate: 0,
    correction: 0,
  },
  15: {
    defaultRate: 20,
    safetyRate: 0,
    correction: 0,
  },
};

export const JOB_GROW_MAP: {
  [key in JOB_GROW_ID]: { id: string; display: string };
} = {
  [JOB_GROW_ID.데몬슬레이어]: {
    id: JOB_GROW_ID.데몬슬레이어,
    display: "眞데몬슬레이어",
  },
};
