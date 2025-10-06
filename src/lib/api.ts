import {
  CreateLookRequest,
  CreateLookResponse,
  LookResponse,
} from "@/types/model/Look";
import { ANIMATION, REINFORCE_MATERIAL, SERVER } from "./enum";
import { LookAnimationResponse } from "@/types/model/LookAnimation";
import { QUERY_KEYS, REINFORCE_MATERIAL_MAP } from "./constants";
import LookLikeResponse from "@/types/model/LookLike";
import RecommendedResponse from "@/types/model/Recommended";
import { NoticeListResponse } from "@/types/model/NoticeList";
import { createQueryString } from "./utils";
import {
  AvatarPartListRequest,
  AvatarPartListResponse,
} from "@/types/model/AvatarPartList";
import { LookListRequest, LookListResponse } from "@/types/model/LookList";
import { AuctionInfo } from "@/types/model/AuctionInfo";
import { RankingMainResponse } from "@/types/model/RankingMain";
import { SpecSearchResponse } from "@/types/model/SpecSearch";
import { RankingRequest, RankingResponse } from "@/types/model/Ranking";
import {
  SpecDetailRequest,
  SpecDetailResponse,
} from "@/types/model/SpecDetail";

interface ApiResponse<T> {
  statusCode: number;
  data: T;
}
export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

export enum FETCH_METHOD {
  POST = "POST",
  GET = "GET",
  PUT = "PUT",
  PATCH = "PATCH",
}

interface FetchOptions extends Omit<RequestInit, "body"> {
  queryString?: string;
  next?: { revalidate?: number; tags?: string[] };
  method?: FETCH_METHOD;
  body?: object;
}

export const apiFetch = async <T>(
  input: string,
  {
    method = FETCH_METHOD.GET,
    body,
    queryString,
    ...options
  }: FetchOptions = {}
): Promise<T> => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
  const url = new URL(
    `${input}${queryString ? `?${queryString}` : ""}`,
    baseUrl
  );
  const res = await fetch(url.toString(), {
    headers: {
      "Content-Type": "application/json",
    },
    method,
    body: body ? JSON.stringify(body) : null,
    ...options,
  });
  const json = await res.json();

  if (!res.ok) {
    const message = json.message as string;
    const statusCode = json.statusCode as number;
    throw new ApiError(message, statusCode);
  }

  return (json as ApiResponse<T>).data;
};

export const createPreviewAnimation = async (
  data: CreateLookRequest & { motionType: ANIMATION }
) => {
  const response = await apiFetch<{ dataUrls: string[] }>(
    `look/previews/animations`,
    {
      method: FETCH_METHOD.POST,
      body: data,
    }
  );
  return response;
};

export const createLook = async (data: CreateLookRequest) => {
  const response = await apiFetch<CreateLookResponse>(`look`, {
    method: FETCH_METHOD.POST,
    body: data,
  });
  return response;
};

export const getLookDetail = async (id: string) => {
  const res = await apiFetch<LookResponse>(`look/${id}`, {
    next: { tags: [QUERY_KEYS.LOOK_DETAIL, id] },
    cache: "force-cache",
  });
  return res;
};

export const getAuctionInfo = async (id: string) => {
  const res = await apiFetch<AuctionInfo>(`auction?itemId=${id}`, {
    next: { tags: [QUERY_KEYS.AUCTION_INFO, id], revalidate: 60 * 5 },
  });
  return res;
};

export const getReinforceMaterialsInfo = async () => {
  const responses: [REINFORCE_MATERIAL, number][] = await Promise.all(
    Object.entries(REINFORCE_MATERIAL_MAP).map(async ([key, { id }]) => {
      const price = (await getAuctionInfo(id)).price;
      return [key as REINFORCE_MATERIAL, price];
    })
  );

  return responses.reduce<{ [key in REINFORCE_MATERIAL]: number }>(
    (acc, [key, price]) => {
      acc[key] = price;
      return acc;
    },
    {
      [REINFORCE_MATERIAL.무색큐브조각]: 0,
      [REINFORCE_MATERIAL.조화의결정체]: 0,
      [REINFORCE_MATERIAL.증폭보호권]: 0,
    }
  );
};

export const getLookAnimation = async (id: string, motionType: ANIMATION) => {
  const res = await apiFetch<LookAnimationResponse>(
    `look/${id}/animations?motionType=${motionType}`,
    {
      next: {
        tags: [QUERY_KEYS.LOOK_ANIMATION, id, motionType],
        revalidate: 60 * 5,
      },
    }
  );
  return res;
};

export const toggleLookLike = async (id: string) => {
  const response = await apiFetch<LookLikeResponse>(`look/${id}/likes`, {
    method: FETCH_METHOD.PUT,
  });
  return response;
};

export const getFeaturedLookList = async () => {
  const res = await apiFetch<RecommendedResponse>(`look/featured`, {
    next: { tags: [QUERY_KEYS.FEATURED_ITEMS], revalidate: 60 * 60 },
  });
  return await res;
};

export const getNoticeList = async () => {
  const res = await apiFetch<NoticeListResponse>(`notice`, {
    next: { tags: [QUERY_KEYS.NOTICE_LIST], revalidate: 60 * 60 },
  });
  return await res;
};

export const getLookList = async ({
  avatarPartIds,
  ...rest
}: LookListRequest) => {
  const queryString = [
    ...Object.entries(rest),
    ...(avatarPartIds
      ? avatarPartIds?.map((avatarPartId) => ["avatarPartIds", avatarPartId])
      : []),
  ]
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  const response = await apiFetch<LookListResponse>(`look?${queryString}`);

  return response;
};

export const getAvatarPartList = async (params: AvatarPartListRequest) => {
  const queryString = createQueryString(params);
  const response = await apiFetch<AvatarPartListResponse>(
    `avatar-part?${queryString.toString()}`,
    {
      next: {
        tags: [QUERY_KEYS.AVATAR_PART_LIST, queryString.toString()],
        revalidate: 60 * 60,
      },
    }
  );
  return response;
};

export const getRankingData = async (params: RankingRequest) => {
  const queryString = createQueryString(params);
  const response = await apiFetch<RankingResponse>(`/spec/ranking`, {
    queryString,
    next: { revalidate: 60 * 3 },
  });
  return response;
};

export const getSpecDetail = async (params: SpecDetailRequest) => {
  const queryString = createQueryString(params);
  const response = await apiFetch<SpecDetailResponse>(`/spec`, { queryString });

  return response;
};

export const getSpecSearch = async (server: string, nickname: string) => {
  let _server: SERVER | "adventure" | "all";
  if (Object.values(SERVER).includes(server as SERVER)) {
    _server = server as SERVER;
  } else if (server === "adventure") {
    _server = "adventure";
  } else {
    _server = "all";
  }
  const res = await apiFetch<SpecSearchResponse>(
    `/spec/search?server=${_server}&nickname=${nickname}`,
    { cache: "no-store" }
  );
  return res;
};

export const getRankingMain = async () => {
  const res = await apiFetch<RankingMainResponse>("/spec/ranking/main", {
    next: { tags: [QUERY_KEYS.RANKING_MAIN], revalidate: 60 * 5 },
  });
  return res;
};
