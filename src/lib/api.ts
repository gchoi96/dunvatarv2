import axios from 'axios';
import {
  GetAvatarPartsParams,
  GetAvatarPartsResponseDto,
  CreateAvatarPartRequestDto,
  GetAvatarPartResponseDto,
  UpdateAvatarPartPriceRequestDto,
  GetLookListParams,
  GetLookListResponseDto,
  PostLookRequestDto,
  PostLookResponseDto,
  GetLookDetailResponseDto,
  PostLookLikeResponseDto,
  PatchLookRequestDto,
  PostLookViewResponseDto,
  PostLookPreviewResponseDto,
  PostLookAnimationPreviewRequestDto,
  PostLookAnimationResponseDto,
  GetNoticeListParams,
  GetNoticeListResponseDto,
  GetNoticeDetailResponseDto,
} from '@/types/api';

// API 기본 URL 설정
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

// axios 인스턴스 생성
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
apiClient.interceptors.request.use(
  (config) => {
    // 로그인 토큰이 있으면 헤더에 추가
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // 토큰 만료 시 로그아웃 처리
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 아바타 파츠 API
export const avatarPartApi = {
  // 아바타 파츠 목록 조회
  getAvatarParts: async (params?: GetAvatarPartsParams): Promise<GetAvatarPartsResponseDto> => {
    const response = await apiClient.get('/avatar-part', { params });
    return response.data;
  },

  // 아바타 파츠 생성
  createAvatarPart: async (data: CreateAvatarPartRequestDto): Promise<GetAvatarPartResponseDto> => {
    const response = await apiClient.post('/avatar-part', data);
    return response.data;
  },

  // 아바타 파츠 상세 조회
  getAvatarPart: async (id: number): Promise<GetAvatarPartResponseDto> => {
    const response = await apiClient.get(`/avatar-part/${id}`);
    return response.data;
  },

  // 아바타 파츠 가격 업데이트
  updateAvatarPartPrice: async (id: number, data: UpdateAvatarPartPriceRequestDto): Promise<GetAvatarPartResponseDto> => {
    const response = await apiClient.patch(`/avatar-part/${id}/price`, data);
    return response.data;
  },
};

// 룩 API
export const lookApi = {
  // 룩 목록 조회
  getLookList: async (params?: GetLookListParams): Promise<GetLookListResponseDto> => {
    const response = await apiClient.get('/look', { params });
    return response.data;
  },

  // 룩 생성
  createLook: async (data: PostLookRequestDto): Promise<PostLookResponseDto> => {
    const response = await apiClient.post('/look', data);
    return response.data;
  },

  // 룩 상세 조회
  getLook: async (id: number): Promise<GetLookDetailResponseDto> => {
    const response = await apiClient.get(`/look/${id}`);
    return response.data;
  },

  // 룩 수정
  updateLook: async (id: number, data: PatchLookRequestDto): Promise<GetLookDetailResponseDto> => {
    const response = await apiClient.patch(`/look/${id}`, data);
    return response.data;
  },

  // 룩 조회수 증가
  incrementLookViews: async (id: number): Promise<PostLookViewResponseDto> => {
    const response = await apiClient.patch(`/look/${id}`);
    return response.data;
  },

  // 룩 좋아요 토글
  toggleLike: async (id: number): Promise<PostLookLikeResponseDto> => {
    const response = await apiClient.put(`/look/${id}/likes`);
    return response.data;
  },

  // 룩 미리보기 생성
  createPreview: async (lookId: number): Promise<PostLookPreviewResponseDto> => {
    const response = await apiClient.post('/look/previews', { lookId });
    return response.data;
  },

  // 룩 애니메이션 미리보기 생성
  createAnimationPreview: async (data: PostLookAnimationPreviewRequestDto): Promise<PostLookAnimationResponseDto> => {
    const response = await apiClient.post('/look/previews/animations', data);
    return response.data;
  },

  // 룩 애니메이션 조회
  getLookAnimations: async (id: number): Promise<PostLookAnimationResponseDto[]> => {
    const response = await apiClient.get(`/look/${id}/animations`);
    return response.data;
  },
};

// 공지사항 API
export const noticeApi = {
  // 공지사항 목록 조회
  getNoticeList: async (params?: GetNoticeListParams): Promise<GetNoticeListResponseDto> => {
    const response = await apiClient.get('/notice', { params });
    return response.data;
  },

  // 공지사항 상세 조회
  getNotice: async (id: number): Promise<GetNoticeDetailResponseDto> => {
    const response = await apiClient.get(`/notice/${id}`);
    return response.data;
  },
};

export default apiClient; 