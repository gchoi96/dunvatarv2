// import { DamageDealerSummary } from "@/types/CharacterSummary";
// import { RankingMainResponse } from "@/types/model/RankingMain";

// import { http, HttpResponse } from "msw";
// import { SERVER } from "@/lib/enum";

// const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

// const specRankerInfos: DamageDealerSummary[] = [
//   {
//     id: "1b18bb406f934058c7a9e26957e8355a",
//     server: SERVER.CAIN,
//     nickname: "도도도",
//     adventure: "나나나나",
//     jobGrowId: "데몬슬레이어",
//     power: 999999,
//     fame: 78888,
//     rank: 1,
//     critical: 121,
//     isBuffer: false,
//   },
//   {
//     id: "92a86f9a1c1bf016ee8910c57b7e2f5c",
//     server: SERVER.SIROCO,
//     nickname: "도도도",
//     adventure: "나나나나",
//     jobGrowId: "데몬슬레이어",
//     power: 999999,
//     fame: 78888,
//     critical: 121,
//     rank: 2,
//     isBuffer: true,
//   },
//   {
//     id: "6de929ddf601d438d2d96fea3ec72d63",
//     server: SERVER.CAIN,
//     nickname: "도도도",
//     adventure: "나나나나",
//     jobGrowId: "데몬슬레이어",
//     power: 999999,
//     fame: 78888,
//     rank: 3,
//     critical: 121,
//     isBuffer: false,
//   },
// ];
// const damageDealerDetail = {
//   ranking: {
//     totalRanking: 12114,
//     totalCharacterCount: 84623,
//     jobRanking: 32257,
//     jobCharacterCount: 389098,
//   },
//   character: {
//     fame: 76171,
//     level: 115,
//     id: "34b18c337faf7c1d79e0ef927dd33e5e",
//     jobGrowId: "인챈트리스",
//     nickname: "레레레",
//     server: "cain",
//     adventure: "나나나나",
//     score1: 24150.868511881326,
//     score2: 5037562.436306569,
//     set: {
//       setName: "칠흑의 정화 세트",
//       setPoint: 2640,
//       setGrade: "태초",
//     },
//     mainStat: {
//       type: "지능",
//       value: 7887.77,
//     },
//     creature: {
//       id: "b2358abfe3ea375267720b1a9d3dd598",
//       name: "SD 흰 구름 전령 에를리히",
//       artifacts: [
//         {
//           id: "76c6b3c272a8e9803eb21ef9e4e62d7e",
//           name: "거룩한 저주의 서",
//         },
//         {
//           id: "a530005cff817aaf54f8bffffe65ca75",
//           name: "[이벤트]태양을 삼킨 달",
//         },
//         {
//           id: "aecfe66a42894ce37646ebf629f616f9",
//           name: "빛을 머금은 이슬",
//         },
//       ],
//     },
//     buff: {
//       level: 10,
//       equipments: [],
//       creature: null,
//       avatars: [
//         {
//           id: "0c32018a4a260bcce2652c174460785a",
//           name: "혼돈의 루시퍼 레이스 스커트",
//           stats: [
//             {
//               _name: "지능",
//               _value: 15,
//             },
//             {
//               _name: "지능",
//               _value: 15,
//             },
//           ],
//           level: 1,
//         },
//         {
//           id: "231c4579397dff96daf57df91379bd6d",
//           name: "순백의 미카엘 퍼플라인 블라우스",
//           stats: [
//             {
//               _name: "지능",
//               _value: 15,
//             },
//             {
//               _name: "지능",
//               _value: 15,
//             },
//           ],
//           level: 2,
//         },
//       ],
//     },
//     equipments: [
//       {
//         id: "ec6b9047e4b8ac8261e01dd059cf1357",
//         refine: 8,
//         name: "칠흑의 기원",
//         rarity: "에픽",
//         slot: "무기",
//         enchant: "스탯 +110   ",
//         upgrade: true,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: null,
//       },
//       {
//         id: "42fd3d4144f788b37ed19c70281dcda6",
//         refine: 0,
//         name: "프로스트의 전설",
//         rarity: "레어",
//         slot: "칭호",
//         enchant: "화속강 +6 스탯 +25   ",
//         upgrade: false,
//         reinforce: {
//           step: 0,
//           isAmplification: false,
//         },
//         fusion: null,
//       },
//       {
//         id: "d51d0071c181d4fe99b04e19f2fd6a82",
//         refine: 0,
//         name: "칠흑의 정화 상의",
//         rarity: "에픽",
//         slot: "상의",
//         enchant: "스탯 +125    패시브 +4",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "09f9260d5f1acd3a78eba9d19b58456f",
//           name: "욕망 : 잃어버린 영혼",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "2444288a5ba59fe11dacd68b811ffc18",
//         refine: 0,
//         name: "때 묻지 않은 정화 어깨",
//         rarity: "레전더리",
//         slot: "머리어깨",
//         enchant: "스탯 +120    패시브 +3",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "3b4a6bbd58ff57b54e089cbdf4ff7761",
//           name: "배신 : 상처가 낳은 비극",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "94884ed108c1b7edf1082298bb5dd9ac",
//         refine: 0,
//         name: "칠흑의 정화 하의",
//         rarity: "에픽",
//         slot: "하의",
//         enchant: "스탯 +125    패시브 +4",
//         upgrade: false,
//         reinforce: {
//           step: 12,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "3ee52b42459e76ccbac0f6f61f135600",
//           name: "욕망 : 무너져버린 고결한 자태",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "6f6202187264130623fb7386af92735f",
//         refine: 0,
//         name: "칠흑의 정화 신발",
//         rarity: "에픽",
//         slot: "신발",
//         enchant: "스탯 +100    패시브 +3",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "8850ecfa2145ebf030623478bd2f4776",
//           name: "기품 : 허울 뿐인 우아함",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "6fb2ab3331418a5afa6200fb88aa5855",
//         refine: 0,
//         name: "칠흑의 정화 벨트",
//         rarity: "에픽",
//         slot: "벨트",
//         enchant: "스탯 +120    크리티컬 +7 패시브 +3",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "1a13bc488e70a768e677abd6ffdb4eb2",
//           name: "욕망 : 원망조차 사라진 시선",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "0eb5d7cad40b1aeaad80c8997cc7fc99",
//         refine: 0,
//         name: "칠흑의 정화 목걸이",
//         rarity: "에픽",
//         slot: "목걸이",
//         enchant: "스탯 +100    패시브 +1",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "ad7a202d58d025cf079978402834d2f1",
//           name: "창조 : 뒤틀린 시간",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "8cda0e4d867c18bcc1f91fcd4d8493e0",
//         refine: 0,
//         name: "혼돈의 정화 팔찌",
//         rarity: "태초",
//         slot: "팔찌",
//         enchant: "스탯 +100    패시브 +1",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "cde51f4f18b1b8334e66f4a5d6ee9af1",
//           name: "테아나 : 계속되는 탄생",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "0801473c91a3bcc11f9ea84571034f69",
//         refine: 0,
//         name: "혼돈의 정화 반지",
//         rarity: "태초",
//         slot: "반지",
//         enchant: "스탯 +100    패시브 +1",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "edd79e8b4cfc90a013be06dc608afa4c",
//           name: "테아나 : 영원한 기억",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "c021686f1c75aaa52d9a868d6e4eacc8",
//         refine: 0,
//         name: "칠흑의 정화 보조장비",
//         rarity: "에픽",
//         slot: "보조장비",
//         enchant: "스탯 +100    패시브 +3",
//         upgrade: false,
//         reinforce: {
//           step: 12,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "39745500a4580caeacbd1c9bf96c43dc",
//           name: "정화 : 생명을 베어내는 어둠",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "1ec42a6c4087627c396daa257475ed5c",
//         refine: 0,
//         name: "칠흑의 정화 마법석",
//         rarity: "에픽",
//         slot: "마법석",
//         enchant: "스탯 +120    패시브 +3",
//         upgrade: false,
//         reinforce: {
//           step: 12,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "5d477f0c626186d66f080ae4432ed569",
//           name: "정화 : 억압하는 매정한 어둠",
//           rarity: "에픽",
//         },
//       },
//       {
//         id: "ffcad6ffb4e4629f61b56052f158f805",
//         refine: 0,
//         name: "칠흑의 정화 귀걸이",
//         rarity: "에픽",
//         slot: "귀걸이",
//         enchant: "스탯 +200   ",
//         upgrade: false,
//         reinforce: {
//           step: 11,
//           isAmplification: true,
//         },
//         fusion: {
//           id: "df55368ab619213703597b7b475809ec",
//           name: "정화 : 조화롭게 이루어진 균형",
//           rarity: "에픽",
//         },
//       },
//     ],
//     avatars: [
//       {
//         id: "92d9839ad426f31e9de3508d001f84ca",
//         name: "레어 모자 클론 아바타",
//         slot: "모자",
//         rarity: "레어",
//         option: "지능 55 증가",
//         emblems: [
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "b307bddf9ae7fd51cdb2cd4c2311d8f2",
//         name: "레어 머리 클론 아바타",
//         slot: "머리",
//         rarity: "레어",
//         option: "지능 55 증가",
//         emblems: [
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "32898f26a4e314163e68db8a8e8048f5",
//         name: "레어 얼굴 클론 아바타",
//         slot: "얼굴",
//         rarity: "레어",
//         option: "공격 속도 6.0% 증가",
//         emblems: [
//           {
//             id: "d2bd47fe3776466e1523eeff3dafe53b",
//             name: "찬란한 옐로우 엠블렘[지능]",
//           },
//           {
//             id: "d2bd47fe3776466e1523eeff3dafe53b",
//             name: "찬란한 옐로우 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "5838c99d8d457c6422a7b8027ef9f7df",
//         name: "레어 상의 클론 아바타",
//         slot: "상의",
//         rarity: "레어",
//         option: "마리오네트 스킬Lv +1",
//         emblems: [
//           {
//             id: "f1f05a6e7b230ba56efed7f955e9f9d2",
//             name: "플래티넘 엠블렘[퍼페티어]",
//           },
//           {
//             id: "d8847b5c0076e252d858804b09079ba3",
//             name: "찬란한 듀얼 엠블렘[지능 + HP MAX]",
//           },
//           {
//             id: "d8847b5c0076e252d858804b09079ba3",
//             name: "찬란한 듀얼 엠블렘[지능 + HP MAX]",
//           },
//         ],
//       },
//       {
//         id: "2fd4d583eef28dfcca026403aa786fa9",
//         name: "레어 하의 클론 아바타",
//         slot: "하의",
//         rarity: "레어",
//         option: "HP MAX 400 증가",
//         emblems: [
//           {
//             id: "f1f05a6e7b230ba56efed7f955e9f9d2",
//             name: "플래티넘 엠블렘[퍼페티어]",
//           },
//           {
//             id: "d8847b5c0076e252d858804b09079ba3",
//             name: "찬란한 듀얼 엠블렘[지능 + HP MAX]",
//           },
//           {
//             id: "d8847b5c0076e252d858804b09079ba3",
//             name: "찬란한 듀얼 엠블렘[지능 + HP MAX]",
//           },
//         ],
//       },
//       {
//         id: "af59e97005cafdb621af0801b713eb0d",
//         name: "레어 신발 클론 아바타",
//         slot: "신발",
//         rarity: "레어",
//         option: "이동 속도 6.0% 증가",
//         emblems: [
//           {
//             id: "b1e968130b9f2334aff2be3155a3e26c",
//             name: "찬란한 푸른빛 엠블렘[이동속도]",
//           },
//           {
//             id: "b1e968130b9f2334aff2be3155a3e26c",
//             name: "찬란한 푸른빛 엠블렘[이동속도]",
//           },
//         ],
//       },
//       {
//         id: "6e699ae53d4a03bc13fbfdb528968c0f",
//         name: "레어 목가슴 클론 아바타",
//         slot: "목가슴",
//         rarity: "레어",
//         option: "공격 속도 6.0% 증가",
//         emblems: [
//           {
//             id: "d2bd47fe3776466e1523eeff3dafe53b",
//             name: "찬란한 옐로우 엠블렘[지능]",
//           },
//           {
//             id: "d2bd47fe3776466e1523eeff3dafe53b",
//             name: "찬란한 옐로우 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "c5549838b6aa321e476e5023649b8d29",
//         name: "레어 허리 클론 아바타",
//         slot: "허리",
//         rarity: "레어",
//         option: "회피율 5.5% 증가",
//         emblems: [
//           {
//             id: "b1e968130b9f2334aff2be3155a3e26c",
//             name: "찬란한 푸른빛 엠블렘[이동속도]",
//           },
//           {
//             id: "b1e968130b9f2334aff2be3155a3e26c",
//             name: "찬란한 푸른빛 엠블렘[이동속도]",
//           },
//         ],
//       },
//       {
//         id: "72aea5222cb0bbd12c363292bc9b0646",
//         name: "어둠 정령의 용사 살굿빛 피부[A타입]",
//         slot: "스킨",
//         rarity: "커먼",
//         option: "물리 방어력 1000 증가",
//         emblems: [
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//           {
//             id: "adbc4cc9f51a5f2fa103add45c92884f",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "ba7dbd55e9e0fa422fb5d9be30621bc4",
//         name: "아라드 로얄 패스 오라",
//         slot: "오라",
//         rarity: "레어",
//         option: null,
//         emblems: [
//           {
//             id: "c1296e4b8b78908f6f3921f38c5dc376",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//           {
//             id: "c1296e4b8b78908f6f3921f38c5dc376",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//         ],
//       },
//       {
//         id: "03d465c90a2f051e2a489b2f04f6040c",
//         name: "레어 무기 클론 아바타[70Lv]",
//         slot: "무기",
//         rarity: "레어",
//         option: "지능 55 증가",
//         emblems: [
//           {
//             id: "705074df29288aed86817abfa0897ee3",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//           {
//             id: "705074df29288aed86817abfa0897ee3",
//             name: "찬란한 붉은빛 엠블렘[지능]",
//           },
//         ],
//       },
//     ],
//     isBuffer: false,
//     flag: {
//       id: "6b8c084337908366810e47f2913619cf",
//       name: "영광스러운 승리의 휘장",
//       rarity: "에픽",
//       jams: [
//         {
//           id: "9ef04aeb40ec0a392d32a836388d51b7",
//           name: "찬란한 용기의 젬",
//           rarity: "레전더리",
//         },
//         {
//           id: "18e2d70240ff2e9e15808a3e6a40c24c",
//           name: "찬란한 지혜의 젬",
//           rarity: "레전더리",
//         },
//         {
//           id: "44698c70aecee893c723e7cda49ecbfd",
//           name: "찬란한 수호의 젬",
//           rarity: "레전더리",
//         },
//         {
//           id: "6ba7cf90038adc07ffff6204b0d5dbbb",
//           name: "찬란한 가호의 젬",
//           rarity: "레전더리",
//         },
//       ],
//       reinforce: 12,
//     },
//     attackPower: 2552,
//     elementalEnhance: 253,
//     cooldownReduction: 0,
//     cooldownRecoverySpeed: 0,
//     finalCooldownReduction: 0,
//     critical: 49.5,
//     attackIncrease: 62866.500000000015,
//     attackAmplify: 51,
//     buffEnhance: 100,
//     finalDamageIncrease: 2322408.57772113,
//   },
// };
export const handlers = [
  //   // http.get(`${baseUrl}/spec/ranking/main`, () => {
  //   //   const data: RankingMainResponse = specRankerInfos;
  //   //   return HttpResponse.json({ statusCode: 200, data }, {});
  //   // }),
  //   // http.get(`${baseUrl}/spec`, () => {
  //   //   return HttpResponse.json({ statusCode: 200, data: damageDealerDetail }, {});
  //   // }),
  //   // http.get(`${baseUrl}/spec/ranking`, ({ request }) => {
  //   //   const url = new URL(request.url);
  //   //   const page = Number(url.searchParams.get("page")) || 1;
  //   //   const totalPages = 9999;
  //   //   const items = Array.from({ length: 20 }, (_, idx) => {
  //   //     return { ...specRankerInfos[0], rank: (page - 1) * 20 + idx + 1 };
  //   //   });
  //   //   return HttpResponse.json(
  //   //     {
  //   //       statusCode: 200,
  //   //       data: {
  //   //         items: items,
  //   //         pagination: {
  //   //           page,
  //   //           hasNext: page === totalPages,
  //   //           totalPages,
  //   //           limit: 20,
  //   //         },
  //   //       },
  //   //     },
  //   //     {}
  //   //   );
  //   // }),
  //   // http.get(`${baseUrl}/spec/search`, () => {
  //   //   const data = new Array(10).fill(null).reduce(
  //   //     (acc) => [
  //   //       ...acc,
  //   //       ...specRankerInfos.map((el) => ({
  //   //         ...el,
  //   //         rank: Math.floor(Math.random() * 100),
  //   //       })),
  //   //     ],
  //   //     [...specRankerInfos]
  //   //   );
  //   //   return HttpResponse.json({ statusCode: 200, data }, {});
  //   // }),
];
