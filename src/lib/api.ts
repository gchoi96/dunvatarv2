import axios from "axios";
import {
  GetAvatarPartsParams,
  GetAvatarPartsResponseDto,
  GetLookListParams,
  GetLookListResponseDto,
  PostLookRequestDto,
  PostLookResponseDto,
  GetLookDetailResponseDto,
  PostLookLikeResponseDto,
  PatchLookRequestDto,
  PostLookViewResponseDto,
  GetNoticeListParams,
  GetNoticeListResponseDto,
  GetNoticeDetailResponseDto,
  GetLookAnimationResponseDto,
  GetFeaturedItemsResponseDto,
  GetCharacterSearchResponseDto,
} from "@/types/api";
import { ANIMATION } from "./enum";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

type ResponseType<T> = {
  data: T;
  statusCode: number;
  message?: string;
};

// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const avatarPartApi = {
  getAvatarParts: async (
    params?: GetAvatarPartsParams
  ): Promise<ResponseType<GetAvatarPartsResponseDto>> => {
    const response = await apiClient.get("/avatar-part", { params });
    return response.data;
  },
};

export const getNotices = async (): Promise<
  ResponseType<GetNoticeListResponseDto>
> => {
  const response = await apiClient.get("/notice");
  return response.data;
};

export const lookApi = {
  getCharacterSearch: async (
    server: string,
    nickname: string
  ): Promise<ResponseType<GetCharacterSearchResponseDto>> => {
    const response = await apiClient.post(
      `/look/from-character`,
      {
        server,
        nickname,
      },
      { timeout: 1000 * 30 }
    );
    return response.data;
  },

  getFeaturedItems: async (): Promise<
    ResponseType<GetFeaturedItemsResponseDto>
  > => {
    const response = await apiClient.get("/look/featured");
    return response.data;
  },

  getLookList: async ({
    avatarPartIds,
    ...rest
  }: GetLookListParams): Promise<ResponseType<GetLookListResponseDto>> => {
    const queryString = [
      ...Object.entries(rest),
      ...(avatarPartIds
        ? avatarPartIds?.map((avatarPartId) => ["avatarPartIds", avatarPartId])
        : []),
    ]
      .map(([key, value]) => `${key}=${value}`)
      .join("&");

    const response = await apiClient.get(`/look?${queryString}`);
    return response.data;
  },

  getLookDetail: async (
    id: string
  ): Promise<ResponseType<GetLookDetailResponseDto>> => {
    const response = await apiClient.get(`/look/${id}`);
    return response.data;
  },

  updateLook: async (
    id: number,
    data: PatchLookRequestDto
  ): Promise<GetLookDetailResponseDto> => {
    const response = await apiClient.patch(`/look/${id}`, data);
    return response.data;
  },

  incrementLookViews: async (id: number): Promise<PostLookViewResponseDto> => {
    const response = await apiClient.patch(`/look/${id}`);
    return response.data;
  },

  toggleLike: async (id: string): Promise<PostLookLikeResponseDto> => {
    const response = await apiClient.put(`/look/${id}/likes`);
    return response.data;
  },

  createPreviewAnimation: async (
    data: PostLookRequestDto & { motionType: ANIMATION }
  ): Promise<ResponseType<{ dataUrls: string[] }>> => {
    const response = await apiClient.post("/look/previews/animations", data);
    return response.data;
  },

  createLook: async (
    data: PostLookRequestDto
  ): Promise<ResponseType<PostLookResponseDto>> => {
    const response = await apiClient.post("/look", data);
    return response.data;
  },

  getLookAnimation: async (
    id: string,
    motionType: ANIMATION
  ): Promise<ResponseType<GetLookAnimationResponseDto>> => {
    const response = await apiClient.get(
      `/look/${id}/animations?motionType=${motionType}`
    );
    return response.data;
  },
};

export const noticeApi = {
  getNoticeList: async (
    params?: GetNoticeListParams
  ): Promise<GetNoticeListResponseDto> => {
    const response = await apiClient.get("/notice", { params });
    return response.data;
  },

  getNotice: async (id: number): Promise<GetNoticeDetailResponseDto> => {
    const response = await apiClient.get(`/notice/${id}`);
    return response.data;
  },
};

export default apiClient;
