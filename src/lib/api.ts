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

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH";

interface FetchOptions extends Omit<RequestInit, "body"> {
  queryString?: string;
  next?: { revalidate?: number; tags?: string[] };
  method?: HttpMethod;
  body?: object;
}

export const apiFetch = async <T>(
  input: string,
  { method = "GET", body, queryString, ...options }: FetchOptions = {}
): Promise<T> => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
  const url = new URL(
    `${input}${queryString ? `?${queryString}` : ""}`,
    baseUrl
  );
  const res = await fetch(url.toString(), {
    headers: { "Content-Type": "application/json" },
    method,
    body: body ? JSON.stringify(body) : null,
    ...options,
  });
  const json = await res.json();

  if (!res.ok) {
    throw new ApiError(json.message as string, json.statusCode as number);
  }

  return (json as ApiResponse<T>).data;
};

export const createPreviewAnimation = async (
  data: CreateLookRequest & { motionType: ANIMATION }
) =>
  apiFetch<{ dataUrls: string[] }>(`look/previews/animations`, {
    method: "POST",
    body: data,
  });

export const createLook = async (data: CreateLookRequest) =>
  apiFetch<CreateLookResponse>(`look`, {
    method: "POST",
    body: data,
  });

export const getLookDetail = async (id: string) =>
  apiFetch<LookResponse>(`look/${id}`, {
    next: { tags: [QUERY_KEYS.LOOK_DETAIL, id] },
    cache: "force-cache",
  });

export const getAuctionInfo = async (id: string) =>
  apiFetch<AuctionInfo>(`auction?itemId=${id}`, {
    next: { tags: [QUERY_KEYS.AUCTION_INFO, id], revalidate: 60 * 5 },
  });

export const getReinforceMaterialsInfo = async () => {
  const responses = await Promise.all(
    Object.entries(REINFORCE_MATERIAL_MAP).map(async ([key, { id }]) => {
      const price = (await getAuctionInfo(id)).price;
      return [key as REINFORCE_MATERIAL, price] as const;
    })
  );

  return responses.reduce<Record<REINFORCE_MATERIAL, number>>(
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

export const getLookAnimation = async (id: string, motionType: ANIMATION) =>
  apiFetch<LookAnimationResponse>(
    `look/${id}/animations?motionType=${motionType}`,
    {
      next: {
        tags: [QUERY_KEYS.LOOK_ANIMATION, id, motionType],
        revalidate: 60 * 5,
      },
    }
  );

export const toggleLookLike = async (id: string) =>
  apiFetch<LookLikeResponse>(`look/${id}/likes`, { method: "PUT" });

export const getFeaturedLookList = async () =>
  apiFetch<RecommendedResponse>(`look/featured`, {
    next: { tags: [QUERY_KEYS.FEATURED_ITEMS], revalidate: 60 * 60 },
  });

export const getNoticeList = async () =>
  apiFetch<NoticeListResponse>(`notice`, {
    next: { tags: [QUERY_KEYS.NOTICE_LIST], revalidate: 60 * 60 },
  });

export const getLookList = async ({
  avatarPartIds,
  ...rest
}: LookListRequest) => {
  const params = new URLSearchParams();
  Object.entries(rest).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  });
  avatarPartIds?.forEach((id) => params.append("avatarPartIds", id));

  return apiFetch<LookListResponse>(`look`, {
    queryString: params.toString(),
  });
};

export const getAvatarPartList = async (params: AvatarPartListRequest) => {
  const queryString = createQueryString(params);
  return apiFetch<AvatarPartListResponse>(`avatar-part`, {
    queryString,
    next: {
      tags: [QUERY_KEYS.AVATAR_PART_LIST, queryString],
      revalidate: 60 * 60,
    },
  });
};

export const getRankingData = async (params: RankingRequest) =>
  apiFetch<RankingResponse>(`/spec/ranking`, {
    queryString: createQueryString(params),
    next: { revalidate: 60 * 3 },
  });

export const getSpecDetail = async (params: SpecDetailRequest) =>
  apiFetch<SpecDetailResponse>(`/spec`, {
    queryString: createQueryString(params),
  });

export const getSpecSearch = async (server: string, nickname: string) => {
  const validServer = Object.values(SERVER).includes(server as SERVER)
    ? (server as SERVER)
    : server === "adventure"
      ? "adventure"
      : "all";

  return apiFetch<SpecSearchResponse>(
    `/spec/search?server=${validServer}&nickname=${nickname}`,
    { cache: "no-store" }
  );
};

export const getRankingMain = async () =>
  apiFetch<RankingMainResponse>("/spec/ranking/main", {
    next: { tags: [QUERY_KEYS.RANKING_MAIN], revalidate: 60 * 5 },
  });
