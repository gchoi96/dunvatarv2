import {
  ANIMATION,
  DYE_COLOR,
  JOB,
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

export const JOB_MAP: Record<JOB, { id: JOB; display: string }> = {
  [JOB.SWORDMAN]: {
    id: JOB.SWORDMAN,
    display: "귀검사(남)",
  },
  [JOB.SWORDMAN_AT]: {
    id: JOB.SWORDMAN_AT,
    display: "귀검사(여)",
  },
  [JOB.FIGHTER]: {
    id: JOB.FIGHTER,
    display: "격투가(여)",
  },
  [JOB.FIGHTER_AT]: {
    id: JOB.FIGHTER_AT,
    display: "격투가(남)",
  },
  [JOB.GUNNER]: {
    id: JOB.GUNNER,
    display: "거너(남)",
  },
  [JOB.GUNNER_AT]: {
    id: JOB.GUNNER_AT,
    display: "거너(여)",
  },
  [JOB.MAGE]: {
    id: JOB.MAGE,
    display: "마법사(여)",
  },
  [JOB.MAGE_AT]: {
    id: JOB.MAGE_AT,
    display: "마법사(남)",
  },
  [JOB.PRIEST]: {
    id: JOB.PRIEST,
    display: "프리스트(남)",
  },
  [JOB.PRIEST_AT]: {
    id: JOB.PRIEST_AT,
    display: "프리스트(여)",
  },
  [JOB.THIEF]: {
    id: JOB.THIEF,
    display: "도적",
  },
  [JOB.KNIGHT]: {
    id: JOB.KNIGHT,
    display: "나이트",
  },
  [JOB.DEMONICLANCER]: {
    id: JOB.DEMONICLANCER,
    display: "마창사",
  },
  [JOB.GUNBLADER]: {
    id: JOB.GUNBLADER,
    display: "총검사",
  },
  [JOB.ARCHER]: {
    id: JOB.ARCHER,
    display: "아처",
  },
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
  [DYE_COLOR.남보라]: { code: "#7C4FA4", display: "보라" },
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
  SPEC_SEARCH: "specSearch",
  RANKING_LIST: "rankingList",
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

// export const JOB_GROW_MAP: {
//   [key in JOB_GROW]: { id: string; display: string };
// } = {
//   [JOB_GROW.웨펀마스터]: { id: JOB_GROW.웨펀마스터, display: "웨펀마스터" },
//   [JOB_GROW.버서커]: { id: JOB_GROW.버서커, display: "버서커" },
//   [JOB_GROW.소울브링어]: { id: JOB_GROW.소울브링어, display: "소울브링어" },
//   [JOB_GROW.아수라]: { id: JOB_GROW.아수라, display: "아수라" },
//   [JOB_GROW.검귀]: { id: JOB_GROW.검귀, display: "검귀" },
//   [JOB_GROW.남넨마스터]: { id: JOB_GROW.남넨마스터, display: "넨마스터" },
//   [JOB_GROW.남스트리트파이터]: {
//     id: JOB_GROW.남스트리트파이터,
//     display: "스트리트파이터",
//   },
//   [JOB_GROW.남그래플러]: { id: JOB_GROW.남그래플러, display: "그래플러" },
//   [JOB_GROW.남스트라이커]: { id: JOB_GROW.남스트라이커, display: "스트라이커" },
//   [JOB_GROW.남레인저]: { id: JOB_GROW.남레인저, display: "레인저" },
//   [JOB_GROW.남메카닉]: { id: JOB_GROW.남메카닉, display: "메카닉" },
//   [JOB_GROW.남런처]: { id: JOB_GROW.남런처, display: "런처" },
//   [JOB_GROW.남스핏파이어]: { id: JOB_GROW.남스핏파이어, display: "스핏파이어" },
//   [JOB_GROW.어썰트]: { id: JOB_GROW.어썰트, display: "어썰트" },
//   [JOB_GROW.블러드메이지]: {
//     id: JOB_GROW.블러드메이지,
//     display: "블러드메이지",
//   },
//   [JOB_GROW.엘레멘탈바머]: {
//     id: JOB_GROW.엘레멘탈바머,
//     display: "엘레멘탈바머",
//   },
//   [JOB_GROW.빙결사]: { id: JOB_GROW.빙결사, display: "빙결사" },
//   [JOB_GROW.디멘션워커]: { id: JOB_GROW.디멘션워커, display: "디멘션워커" },
//   [JOB_GROW.스위프트마스터]: {
//     id: JOB_GROW.스위프트마스터,
//     display: "스위프트마스터",
//   },
//   [JOB_GROW.남크루세이더]: { id: JOB_GROW.남크루세이더, display: "크루세이더" },
//   [JOB_GROW.퇴마사]: { id: JOB_GROW.퇴마사, display: "퇴마사" },
//   [JOB_GROW.인파이터]: { id: JOB_GROW.인파이터, display: "인파이터" },
//   [JOB_GROW.어벤저]: { id: JOB_GROW.어벤저, display: "어벤저" },
//   [JOB_GROW.소드마스터]: { id: JOB_GROW.소드마스터, display: "소드마스터" },
//   [JOB_GROW.다크템플러]: { id: JOB_GROW.다크템플러, display: "다크템플러" },
//   [JOB_GROW.베가본드]: { id: JOB_GROW.베가본드, display: "베가본드" },
//   [JOB_GROW.블레이드]: { id: JOB_GROW.블레이드, display: "블레이드" },
//   [JOB_GROW.여넨마스터]: { id: JOB_GROW.여넨마스터, display: "넨마스터" },
//   [JOB_GROW.여스트리트파이터]: {
//     id: JOB_GROW.여스트리트파이터,
//     display: "스트리트파이터",
//   },
//   [JOB_GROW.여그래플러]: { id: JOB_GROW.여그래플러, display: "그래플러" },
//   [JOB_GROW.여스트라이커]: { id: JOB_GROW.여스트라이커, display: "스트라이커" },
//   [JOB_GROW.여레인저]: { id: JOB_GROW.여레인저, display: "레인저" },
//   [JOB_GROW.여런처]: { id: JOB_GROW.여런처, display: "런처" },
//   [JOB_GROW.여메카닉]: { id: JOB_GROW.여메카닉, display: "메카닉" },
//   [JOB_GROW.여스핏파이어]: { id: JOB_GROW.여스핏파이어, display: "스핏파이어" },
//   [JOB_GROW.패러메딕]: { id: JOB_GROW.패러메딕, display: "패러메딕" },
//   [JOB_GROW.엘레멘탈마스터]: {
//     id: JOB_GROW.엘레멘탈마스터,
//     display: "엘레멘탈마스터",
//   },
//   [JOB_GROW.마도학자]: { id: JOB_GROW.마도학자, display: "마도학자" },
//   [JOB_GROW.배틀메이지]: { id: JOB_GROW.배틀메이지, display: "배틀메이지" },
//   [JOB_GROW.인챈트리스]: { id: JOB_GROW.인챈트리스, display: "인챈트리스" },
//   [JOB_GROW.소환사]: { id: JOB_GROW.소환사, display: "소환사" },
//   [JOB_GROW.여크루세이더]: { id: JOB_GROW.여크루세이더, display: "크루세이더" },
//   [JOB_GROW.이단심판관]: { id: JOB_GROW.이단심판관, display: "이단심판관" },
//   [JOB_GROW.미스트리스]: { id: JOB_GROW.미스트리스, display: "미스트리스" },
//   [JOB_GROW.무녀]: { id: JOB_GROW.무녀, display: "무녀" },
//   [JOB_GROW.로그]: { id: JOB_GROW.로그, display: "로그" },
//   [JOB_GROW.사령술사]: { id: JOB_GROW.사령술사, display: "사령술사" },
//   [JOB_GROW.쿠노이치]: { id: JOB_GROW.쿠노이치, display: "쿠노이치" },
//   [JOB_GROW.섀도우댄서]: { id: JOB_GROW.섀도우댄서, display: "섀도우댄서" },
//   [JOB_GROW.엘븐나이트]: { id: JOB_GROW.엘븐나이트, display: "엘븐나이트" },
//   [JOB_GROW.카오스]: { id: JOB_GROW.카오스, display: "카오스" },
//   [JOB_GROW.드래곤나이트]: {
//     id: JOB_GROW.드래곤나이트,
//     display: "드래곤나이트",
//   },
//   [JOB_GROW.팔라딘]: { id: JOB_GROW.팔라딘, display: "팔라딘" },
//   [JOB_GROW.뱅가드]: { id: JOB_GROW.뱅가드, display: "뱅가드" },
//   [JOB_GROW.듀얼리스트]: { id: JOB_GROW.듀얼리스트, display: "듀얼리스트" },
//   [JOB_GROW.다크랜서]: { id: JOB_GROW.다크랜서, display: "다크랜서" },
//   [JOB_GROW.드래고니안랜서]: {
//     id: JOB_GROW.드래고니안랜서,
//     display: "드래고니안랜서",
//   },
//   [JOB_GROW.요원]: { id: JOB_GROW.요원, display: "요원" },
//   [JOB_GROW.트러블슈터]: { id: JOB_GROW.트러블슈터, display: "트러블슈터" },
//   [JOB_GROW.스페셜리스트]: {
//     id: JOB_GROW.스페셜리스트,
//     display: "스페셜리스트",
//   },
//   [JOB_GROW.히트맨]: { id: JOB_GROW.히트맨, display: "히트맨" },
//   [JOB_GROW.트래블러]: { id: JOB_GROW.트래블러, display: "트래블러" },
//   [JOB_GROW.비질란테]: { id: JOB_GROW.비질란테, display: "비질란테" },
//   [JOB_GROW.헌터]: { id: JOB_GROW.헌터, display: "헌터" },
//   [JOB_GROW.키메라]: { id: JOB_GROW.키메라, display: "키메라" },
//   [JOB_GROW.뮤즈]: { id: JOB_GROW.뮤즈, display: "뮤즈" },
//   [JOB_GROW.크리에이터]: { id: JOB_GROW.크리에이터, display: "크리에이터" },
//   [JOB_GROW.다크나이트]: { id: JOB_GROW.다크나이트, display: "다크나이트" },
//   [JOB_GROW.데몬슬레이어]: {
//     id: JOB_GROW.데몬슬레이어,
//     display: "데몬슬레이어",
//   },
// };

// export const JOB_GROUP_MAP: {
//   [key in JOB | "외전"]: {
//     display: string;
//     jobGrows: { id: string; display: string }[];
//   };
// } = {
//   [JOB.SWORDMAN]: {
//     display: JOB_MAP[JOB.SWORDMAN].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.웨펀마스터],
//       JOB_GROW_MAP[JOB_GROW.버서커],
//       JOB_GROW_MAP[JOB_GROW.소울브링어],
//       JOB_GROW_MAP[JOB_GROW.아수라],
//       JOB_GROW_MAP[JOB_GROW.검귀],
//     ],
//   },
//   [JOB.SWORDMAN_AT]: {
//     display: JOB_MAP[JOB.SWORDMAN_AT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.소드마스터],
//       JOB_GROW_MAP[JOB_GROW.데몬슬레이어],
//       JOB_GROW_MAP[JOB_GROW.다크템플러],
//       JOB_GROW_MAP[JOB_GROW.베가본드],
//       JOB_GROW_MAP[JOB_GROW.블레이드],
//     ],
//   },
//   [JOB.FIGHTER]: {
//     display: JOB_MAP[JOB.FIGHTER].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.여넨마스터],
//       JOB_GROW_MAP[JOB_GROW.여스트리트파이터],
//       JOB_GROW_MAP[JOB_GROW.여그래플러],
//       JOB_GROW_MAP[JOB_GROW.여스트라이커],
//     ],
//   },
//   [JOB.FIGHTER_AT]: {
//     display: JOB_MAP[JOB.FIGHTER_AT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.남넨마스터],
//       JOB_GROW_MAP[JOB_GROW.남스트리트파이터],
//       JOB_GROW_MAP[JOB_GROW.남그래플러],
//       JOB_GROW_MAP[JOB_GROW.남스트라이커],
//     ],
//   },
//   [JOB.MAGE]: {
//     display: JOB_MAP[JOB.MAGE].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.엘레멘탈마스터],
//       JOB_GROW_MAP[JOB_GROW.마도학자],
//       JOB_GROW_MAP[JOB_GROW.배틀메이지],
//       JOB_GROW_MAP[JOB_GROW.인챈트리스],
//       JOB_GROW_MAP[JOB_GROW.소환사],
//     ],
//   },
//   [JOB.MAGE_AT]: {
//     display: JOB_MAP[JOB.MAGE_AT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.엘레멘탈바머],
//       JOB_GROW_MAP[JOB_GROW.빙결사],
//       JOB_GROW_MAP[JOB_GROW.디멘션워커],
//       JOB_GROW_MAP[JOB_GROW.블러드메이지],
//       JOB_GROW_MAP[JOB_GROW.스위프트마스터],
//     ],
//   },
//   [JOB.PRIEST]: {
//     display: JOB_MAP[JOB.PRIEST].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.남크루세이더],
//       JOB_GROW_MAP[JOB_GROW.퇴마사],
//       JOB_GROW_MAP[JOB_GROW.인파이터],
//       JOB_GROW_MAP[JOB_GROW.어벤저],
//     ],
//   },
//   [JOB.PRIEST_AT]: {
//     display: JOB_MAP[JOB.PRIEST_AT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.여크루세이더],
//       JOB_GROW_MAP[JOB_GROW.무녀],
//       JOB_GROW_MAP[JOB_GROW.이단심판관],
//       JOB_GROW_MAP[JOB_GROW.미스트리스],
//     ],
//   },
//   [JOB.THIEF]: {
//     display: JOB_MAP[JOB.THIEF].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.로그],
//       JOB_GROW_MAP[JOB_GROW.섀도우댄서],
//       JOB_GROW_MAP[JOB_GROW.사령술사],
//       JOB_GROW_MAP[JOB_GROW.쿠노이치],
//     ],
//   },
//   [JOB.KNIGHT]: {
//     display: JOB_MAP[JOB.KNIGHT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.엘븐나이트],
//       JOB_GROW_MAP[JOB_GROW.카오스],
//       JOB_GROW_MAP[JOB_GROW.드래곤나이트],
//       JOB_GROW_MAP[JOB_GROW.팔라딘],
//     ],
//   },
//   [JOB.DEMONICLANCER]: {
//     display: JOB_MAP[JOB.DEMONICLANCER].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.뱅가드],
//       JOB_GROW_MAP[JOB_GROW.듀얼리스트],
//       JOB_GROW_MAP[JOB_GROW.다크랜서],
//       JOB_GROW_MAP[JOB_GROW.드래고니안랜서],
//     ],
//   },
//   [JOB.GUNBLADER]: {
//     display: JOB_MAP[JOB.GUNBLADER].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.요원],
//       JOB_GROW_MAP[JOB_GROW.트러블슈터],
//       JOB_GROW_MAP[JOB_GROW.스페셜리스트],
//       JOB_GROW_MAP[JOB_GROW.히트맨],
//     ],
//   },
//   [JOB.GUNNER]: {
//     display: JOB_MAP[JOB.GUNNER].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.남레인저],
//       JOB_GROW_MAP[JOB_GROW.남메카닉],
//       JOB_GROW_MAP[JOB_GROW.남런처],
//       JOB_GROW_MAP[JOB_GROW.남스핏파이어],
//       JOB_GROW_MAP[JOB_GROW.어썰트],
//     ],
//   },
//   [JOB.GUNNER_AT]: {
//     display: JOB_MAP[JOB.GUNNER_AT].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.여레인저],
//       JOB_GROW_MAP[JOB_GROW.여런처],
//       JOB_GROW_MAP[JOB_GROW.여메카닉],
//       JOB_GROW_MAP[JOB_GROW.여스핏파이어],
//       JOB_GROW_MAP[JOB_GROW.패러메딕],
//     ],
//   },
//   [JOB.ARCHER]: {
//     display: JOB_MAP[JOB.ARCHER].display,
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.트래블러],
//       JOB_GROW_MAP[JOB_GROW.비질란테],
//       JOB_GROW_MAP[JOB_GROW.헌터],
//       JOB_GROW_MAP[JOB_GROW.키메라],
//       JOB_GROW_MAP[JOB_GROW.뮤즈],
//     ],
//   },
//   외전: {
//     display: "외전",
//     jobGrows: [
//       JOB_GROW_MAP[JOB_GROW.다크나이트],
//       JOB_GROW_MAP[JOB_GROW.크리에이터],
//     ],
//   },
// };

export const JOB_ID_MAP: Record<
  string,
  { display: string; jobGrow: Record<string, string> }
> = {
  "41f1cdc2ff58bb5fdc287be0db2a8df3": {
    display: "귀검사(남)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 웨펀마스터",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 소울브링어",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 버서커",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 아수라",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 검귀",
    },
  },

  a7a059ebe9e6054c0644b40ef316d6e9: {
    display: "격투가(여)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 넨마스터",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 스트라이커",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 스트리트파이터",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 그래플러",
    },
  },
  afdf3b989339de478e85b614d274d1ef: {
    display: "거너(남)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 레인저",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 런처",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 메카닉",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 스핏파이어",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 어썰트",
    },
  },
  "3909d0b188e9c95311399f776e331da5": {
    display: "마법사(여)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 엘레멘탈마스터",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 소환사",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 배틀메이지",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 마도학자",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 인챈트리스",
    },
  },
  f6a4ad30555b99b499c07835f87ce522: {
    display: "프리스트(남)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6_buff": "眞 크루세이더(버프)",
      "37495b941da3b1661bc900e68ef3b2c6_battle": "眞 크루세이더(배틀)",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 인파이터",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 퇴마사",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 어벤저",
    },
  },
  "944b9aab492c15a8474f96947ceeb9e4": {
    display: "거너(여)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 레인저",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 런처",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 메카닉",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 스핏파이어",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 패러메딕",
    },
  },
  ddc49e9ad1ff72a00b53c6cff5b1e920: {
    display: "도적",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 로그",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 사령술사",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 쿠노이치",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 섀도우댄서",
    },
  },
  ca0f0e0e9e1d55b5f9955b03d9dd213c: {
    display: "격투가(남)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 넨마스터",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 스트라이커",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 스트리트파이터",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 그래플러",
    },
  },
  a5ccbaf5538981c6ef99b236c0a60b73: {
    display: "마법사(님)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 엘레멘탈 바머",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 빙결사",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 블러드 메이지",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 스위프트 마스터",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 디멘션워커",
    },
  },
  "17e417b31686389eebff6d754c3401ea": {
    display: "다크나이트",
    jobGrow: { "0a49d9c8b5e1358efff324e5cb11d41e": "眞 다크나이트" },
  },
  b522a95d819a5559b775deb9a490e49a: {
    display: "크리에이터",
    jobGrow: { "0a49d9c8b5e1358efff324e5cb11d41e": "眞 크리에이터" },
  },
  "1645c45aabb008c98406b3a16447040d": {
    display: "귀검사(여)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 소드마스터",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 다크템플러",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 데몬슬레이어",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 베가본드",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 블레이드",
    },
  },
  "0ee8fa5dc525c1a1f23fc6911e921e4a": {
    display: "나이트",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 엘븐나이트",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 카오스",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 팔라딘",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 드래곤나이트",
    },
  },
  "3deb7be5f01953ac8b1ecaa1e25e0420": {
    display: "마창사",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 뱅가드",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 듀얼리스트",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 드래고니안 랜서",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 다크 랜서",
    },
  },
  "0c1b401bb09241570d364420b3ba3fd7": {
    display: "프리스트(여)",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 크루세이더",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 이단심판관",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 무녀",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 미스트리스",
    },
  },
  "986c2b3d72ee0e4a0b7fcfbe786d4e02": {
    display: "총검사",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 히트맨",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 요원",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 트러블 슈터",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 스페셜리스트",
    },
  },
  b9cb48777665de22c006fabaf9a560b3: {
    display: "아처",
    jobGrow: {
      "37495b941da3b1661bc900e68ef3b2c6": "眞 뮤즈",
      "618326026de1a1f1cfba5dbd0b8396e7": "眞 트래블러",
      "6d459bc74ba73ee4fe5cdc4655400193": "眞 헌터",
      c9b492038ee3ca8d27d7004cf58d59f3: "眞 비질란테",
      "92da05ec93fb43406e193ffb9a2a629b": "眞 키메라",
    },
  },
};
