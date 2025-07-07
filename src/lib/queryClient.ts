import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5분
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      retry: false,
    },
  },
});

export const QUERY_KEYS = {
  // 아바타 파츠
  AVATAR_PARTS: 'avatarParts',
  AVATAR_PART: 'avatarPart',
  
  // 룩
  LOOK_LIST: 'lookList',
  LOOK_DETAIL: 'lookDetail',
  LOOK_ANIMATIONS: 'lookAnimations',
  
  // 공지사항
  NOTICE_LIST: 'noticeList',
  NOTICE_DETAIL: 'noticeDetail',
} as const; 