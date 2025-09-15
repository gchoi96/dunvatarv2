import { JOB_GROW, SERVER } from "@/lib/enum";
import { DamageDealerSummary } from "@/types/CharacterSummary";
import { RankingMainResponse } from "@/types/model/RankingMain";
import {
  BufferDetail,
  DamageDealerDetail,
  SpecDetail,
} from "@/types/model/SpecDetail";

import { http, HttpResponse } from "msw";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const specRankerInfos: DamageDealerSummary[] = [
  {
    id: "1b18bb406f934058c7a9e26957e8355a",
    server: SERVER.CAIN,
    nickname: "도도도",
    adventure: "나나나나",
    jobGrowId: "데몬슬레이어",
    power: 999999,
    fame: 78888,
    rank: 1,
    critical: 121,
    isBuffer: false,
  },
  {
    id: "92a86f9a1c1bf016ee8910c57b7e2f5c",
    server: SERVER.SIROCO,
    nickname: "도도도",
    adventure: "나나나나",
    jobGrowId: "데몬슬레이어",
    power: 999999,
    fame: 78888,
    critical: 121,
    rank: 2,
    isBuffer: true,
  },
  {
    id: "6de929ddf601d438d2d96fea3ec72d63",
    server: SERVER.CAIN,
    nickname: "도도도",
    adventure: "나나나나",
    jobGrowId: "데몬슬레이어",
    power: 999999,
    fame: 78888,
    rank: 3,
    critical: 121,
    isBuffer: false,
  },
];

const SpecDetailDealer: SpecDetail = {
  fame: 77777,
  id: "1b18bb406f934058c7a9e26957e8355a",
  jobGrowId: JOB_GROW.데몬슬레이어,
  nickname: "닉네임입니다",
  server: SERVER.CAIN,
  ranking: 33333,
  level: 115,
  adventure: {
    name: "모험단명일곱자",
    level: 44,
  },
  score: 5_000_000,
  set: {
    setName: "칠흑의 정화",
    setPoint: 2550,
    setGrade: "태초",
    step: 1,
  },
  creature: {
    id: "b2358abfe3ea375267720b1a9d3dd598",
    name: "SD 흰 구름 전령 에를리히",
    description: [
      "힘/지능/체력/정신력 +110",
      "크리티컬 히트 +3%",
      "공격/이동/캐스트 속도 +2%",
      "모든 속성 강화 +30",
      "공격력 증폭 +25%",
      "버프력 증폭 +7%",
    ].join("\n"),
    artifact: new Array(3).fill({
      id: "f0955af1d5e9224b23d4335cf2c2a554",
      name: "찬란한 어쩌구 달",
      description: [
        "수속성 강화 +4",
        "모든 속성 강화 +4",
        "공격력 증폭 +4%",
      ].join("\n"),
      rarity: "유니크",
    }),
  },
  buff: {
    level: 20,
    id: "03bb5314ffd41e9458d67ef924fef38f",
    name: "광폭화",
    maxLevel: 20,
    title: {
      id: "96e49833aa6f52bd7da5c81f918cd636",
      name: "선비의 수묵화[매화]",
      rarity: "레어",
      level: 3,
      description: "광폭화 +1",
      enchant: {
        description: "광폭화 +2",
      },
    },
    equipments: [
      ...new Array(9).fill({
        id: "48fcc6a732ca9905d76c6acc4a32f5f0",
        name: "짙은 심연의 편린 상의 : 광폭화",
        rarity: "유니크",
      }),
    ],
    creature: {
      id: "ade43766ae111d6ee0c64d033f77cb10",
      name: "파핑파핑 8비트 아처",
      rarity: "레어",
      level: 1,
      description: "버프력 증폭 +7%",
      enchant: {
        description: "광폭화 +1",
      },
    },
    avatars: new Array(2).fill({
      id: "d421d596eb834f4bc3f246d4a47a642d",
      name: "혼돈의 루시퍼 블랙 상의",
      rarity: "레어",
      level: 2,
      description: "광폭화 +1",
      enchant: {
        description: "광폭화 +1",
      },
    }),
  },
  mainStat: {
    type: "지능",
    value: 12345,
  },
  finalDamageIncrease: 33333,
  isBuffer: false,
  equipments: [
    {
      id: "a1b024bc3c80c0028e8408a5e008f915",
      refine: 8,
      name: "찬란한 황금향의 플레이트 아머",
      rarity: "에픽",
      slot: "상의",
      description: [
        "힘/지능/체력/정신력 +110",
        "크리티컬 히트 +3%",
        "최종 데미지 증가 +333.3%",
        "공격력 증가 +12345%",
      ].join("\n"),
      enchant: [
        "힘/지능/체력/정신력 +110",
        "크리티컬 히트 +3%",
        "최종 데미지 증가 +333.3%",
      ].join("\n"),
      reinforce: {
        step: 12,
        isAmplification: true,
      },
      fusion: {
        id: "09f9260d5f1acd3a78eba9d19b58456f",
        rarity: "에픽",
        name: "욕망 : 잃어버린 영혼",
        description: [
          "힘/지능/체력/정신력 +110",
          "크리티컬 히트 +3%",
          "최종 데미지 증가 +333.3%",
        ].join("\n"),
      },
    },
    ...new Array(11).fill({
      id: "a1b024bc3c80c0028e8408a5e008f915",
      refine: 0,
      name: "찬란한 황금향의 플레이트 아머",
      rarity: "에픽",
      slot: "상의",
      description: [
        "힘/지능/체력/정신력 +110",
        "크리티컬 히트 +3%",
        "최종 데미지 증가 +333.3%",
        "공격력 증가 +12345%",
      ].join("\n"),
      enchant: [
        "힘/지능/체력/정신력 +110",
        "크리티컬 히트 +3%",
        "최종 데미지 증가 +333.3%",
      ].join("\n"),
      reinforce: {
        step: 12,
        isAmplification: true,
      },
      fusion: {
        id: "09f9260d5f1acd3a78eba9d19b58456f",
        rarity: "에픽",
        name: "욕망 : 잃어버린 영혼",
        description: [
          "힘/지능/체력/정신력 +110",
          "크리티컬 히트 +3%",
          "최종 데미지 증가 +333.3%",
        ].join("\n"),
      },
    }),
  ],
  avatars: [
    {
      id: "f9d85b2027ce25b2eb7f1578078bca8c",
      name: "레어 하의 클론 아바타",
      rarity: "레어",
      slot: "하의",
      option: "MP MAX 400 증가",
      emblems: [
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "플래티넘 엠블렘[마검 제어]",
          rarity: "레전더리",
        },
      ],
    },
    {
      id: "f9d85b2027ce25b2eb7f1578078bca8c",
      name: "레어 하의 클론 아바타",
      rarity: "레어",
      slot: "하의",
      option: "MP MAX 400 증가",
      emblems: [
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
      ],
    },
    {
      id: "f9d85b2027ce25b2eb7f1578078bca8c",
      name: "레어 하의 클론 아바타",
      rarity: "레어",
      slot: "하의",
      option: "MP MAX 400 증가",
      emblems: [
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
        {
          id: "f9467cbe0180ed53840a3eeca80ca1b6",
          name: "찬란한 듀얼 엠블렘[힘 + 물리크리티컬]",
          rarity: "유니크",
        },
      ],
    },
  ],
  flag: {
    id: "6b8c084337908366810e47f2913619cf",
    rarity: "에픽",
    name: "영광스러운 승리의 휘장",
    reinforce: 12,
    description: [
      "공격력 증가 +3333.5%",
      "물리/마법/독립 공격력 +30",
      "힘/지능/체력/정신력 +48",
    ].join("\n"),
    jams: new Array(4).fill({
      id: "9ef04aeb40ec0a392d32a836388d51b7",
      rarity: "레전더리",
      name: "찬란한 용기의 젬",
      description: [
        "공격력 증가 +3333.5%",
        "물리/마법/독립 공격력 +30",
        "힘/지능/체력/정신력 +48",
      ].join("\n"),
    }),
  },
  aura: {
    id: "f0955af1d5e9224b23d4335cf2c2a554",
    name: "찬란한 어쩌구 달",
    description: [
      "수속성 강화 +4",
      "모든 속성 강화 +4",
      "공격력 증폭 +4%",
    ].join("\n"),
    rarity: "유니크",
  },
};

export const handlers = [
  http.get(`${baseUrl}/spec/ranking/main`, () => {
    const data: RankingMainResponse = specRankerInfos;
    return HttpResponse.json({ statusCode: 200, data }, {});
  }),

  http.get(`${baseUrl}/spec`, () => {
    const dealer: DamageDealerDetail = {
      ...SpecDetailDealer,
      attackIncrease: 3333333,
      attackAmplify: 33,
      elementalEnhance: 333,
      cooldownReduction: 33.3,
      cooldownRecoverySpeed: 333,
      finalCooldownReduction: 70,
      buffEnhance: 106,
      critical: 115,
    };
    return HttpResponse.json({ statusCode: 200, data: dealer }, {});
    const buffer: BufferDetail = {
      ...SpecDetailDealer,
      buffPower: 3333333,
      buffPowerAmplify: 33,
      buffSkillLevel: 33,
      statIncrease: 333333,
      attackPowerIncrease: 33333,
      jobPassiveLevel: 33,
      awakeningPassiveLevel: 33,
      isBuffer: true,
    };

    return HttpResponse.json({ statusCode: 200, data: buffer }, {});
  }),

  http.get(`${baseUrl}/spec/ranking`, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const totalPages = 9999;
    const items = Array.from({ length: 20 }, (_, idx) => {
      return { ...specRankerInfos[0], rank: (page - 1) * 20 + idx + 1 };
    });

    return HttpResponse.json(
      {
        statusCode: 200,
        data: {
          items: items,
          pagination: {
            page,
            hasNext: page === totalPages,
            totalPages,
            limit: 20,
          },
        },
      },
      {}
    );
  }),

  http.get(`${baseUrl}/spec/search`, () => {
    const data = new Array(10).fill(null).reduce(
      (acc) => [
        ...acc,
        ...specRankerInfos.map((el) => ({
          ...el,
          rank: Math.floor(Math.random() * 100),
        })),
      ],
      [...specRankerInfos]
    );

    return HttpResponse.json({ statusCode: 200, data }, {});
  }),
];
