import { SERVER } from "@/lib/enum";
import { RankingMainResponse } from "@/types/model/RankingMain";
import { RankedCharacter } from "@/types/RankedCharacter";
import { http, HttpResponse } from "msw";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const specRankerInfo: RankedCharacter = {
  id: "1b18bb406f934058c7a9e26957e8355a",
  server: SERVER.CAIN,
  nickname: "도도도",
  adventure: "나나나나",
  jobGrowId: "6d459bc74ba73ee4fe5cdc4655400193",
  power: 999999.99,
};

export const handlers = [
  http.get(`${baseUrl}/spec/ranking/main`, () => {
    const data: RankingMainResponse = new Array(3).fill(specRankerInfo);
    return HttpResponse.json({ statusCode: 200, data }, {});
  }),
  http.get(`${baseUrl}/spec/ranking`, () => {
    return HttpResponse.json({ a: "a " }, {});
  }),
];
