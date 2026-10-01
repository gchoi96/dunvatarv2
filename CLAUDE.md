# 던바타(DunvatarV2) 코드베이스 가이드

## 프로젝트 개요

던전앤파이터(DNF) 아바타 룩 시뮬레이터 & 게임 유틸리티 플랫폼.
주요 기능: 아바타 룩 생성/공유, 커뮤니티 브라우징, 캐릭터 장비 점수/랭킹, 증폭 시뮬레이터.

## 기술 스택

- **Next.js 15** (App Router) + **React 19** + **TypeScript 5**
- **Zustand 5** — UI/클라이언트 상태 (선택, 필터, 폼)
- **TanStack React Query 5** — 서버 상태, 캐싱, 페이지네이션
- **shadcn/ui** + **Radix UI** + **Tailwind CSS 4** — UI 컴포넌트
- **gifuct-js** — GIF 프레임 파싱 (Canvas 기반 렌더링)
- **Web Worker** — 증폭 시뮬레이션 (CPU 집약 연산 분리)

## 아키텍처 & 데이터 흐름

```
SSR 페이지 (prefetchQuery)
  → HydrationBoundary
  → 클라이언트 컴포넌트 (useQuery / useMutation)
  → lib/api.ts (apiFetch wrapper)
  → 백엔드 API (NEXT_PUBLIC_API_BASE_URL)

UI 상태: Zustand 스토어 (stores/)
무거운 연산: Web Worker (util/reinforce/worker.ts)
```

### 폴더 구조

```
src/
├── app/                    # Next.js App Router 페이지 & 컴포넌트
│   ├── _components/        # 앱 전체 공통 컴포넌트 (GifPlayer, LookCard 등)
│   ├── create/             # 룩 시뮬레이션 페이지
│   ├── list/               # 룩 목록 페이지
│   ├── detail/[id]/        # 룩 상세 페이지
│   ├── spec/               # 캐릭터 스펙/랭킹 페이지
│   └── util/               # 증폭 시뮬레이터 등 유틸리티
├── lib/                    # 공통 유틸리티
│   ├── api.ts              # API fetch wrapper (apiFetch)
│   ├── constants.ts        # 게임 데이터 맵 (JOB_MAP, SLOT_MAP 등)
│   ├── enum.ts             # TypeScript enum (JOB, SLOT, ANIMATION 등)
│   ├── utils.ts            # 범용 헬퍼 함수
│   ├── reinforce.ts        # 증폭 시뮬레이션 로직
│   └── queryClient.ts      # React Query 설정
├── stores/                 # Zustand 스토어
└── types/                  # TypeScript 타입 정의
    ├── *.ts                # 도메인 타입
    └── model/              # API 요청/응답 타입
```

---

## 코드 컨벤션

### TypeScript

- **`enum` 대신 `const` 객체나 union type 선호**: HTTP 메서드처럼 단순 문자열 집합은 `"GET" | "POST"` 방식 사용.
- **타입 중복 금지**: `types/` vs `types/model/` 구분 유지. 도메인 타입은 `types/`, API 계약은 `types/model/`.
- **`Partial<Record<K, V>>`** — 옵셔널 map 표현에 `{ [key in K]?: V }` 대신 사용.

### React 컴포넌트

- **컴포넌트는 렌더 함수 바깥에 정의**: 렌더마다 새 컴포넌트 생성 방지.
- **early return 패턴**: 조건 중첩보다 early return으로 가독성 확보.
- **조건부 렌더링 메시지**: "더 이상 없습니다" 류 메시지는 `data?.length === 0` 조건 필수.

### Zustand 스토어

- **객체 구조분해 사용** (배열 구조분해 금지):

  ```typescript
  // ❌ 순서 의존적이고 유지보수 어려움
  const [goal, isWeapon, setResults] = useStore(s => [s.goal, s.isWeapon, s.setResults]);

  // ✅ 명시적이고 순서 무관
  const { goal, isWeapon, setResults } = useStore(s => ({
    goal: s.goal,
    isWeapon: s.isWeapon,
    setResults: s.setSimulateResults,
  }));
  ```

- **스토어 정의 시 간단한 setter는 `set({...})` 직접 사용** (불필요한 `set(() => ...)` 팩토리 형태 지양).
- **`setMaterialPrices` 류 복합 업데이트에서 `...state` spread 불필요** — Zustand는 자동으로 병합.

### API 레이어 (`lib/api.ts`)

- 모든 API 호출은 `apiFetch` wrapper 사용.
- 쿼리스트링 빌드는 `createQueryString(params)` 또는 `URLSearchParams` 직접 사용 (수동 문자열 조합 금지).
- 배열 파라미터가 필요한 경우 `URLSearchParams.append(key, value)` 반복 사용 (쉼표 join 금지).

  ```typescript
  // ❌ 문자열 조합
  .map(([key, value]) => `${key}=${value}`).join("&")

  // ✅ URLSearchParams
  const params = new URLSearchParams();
  ids.forEach(id => params.append("avatarPartIds", id));
  ```

### 유틸리티 함수

- **반복되는 if-else 분기 → 룩업 테이블(Record/Map)**:

  ```typescript
  // ❌ 반복 분기
  if (rarity === "에픽") return "text-[#FFB400]";
  if (rarity === "레전더리") return "text-[#FF7800]";

  // ✅ 룩업 테이블
  const RARITY_STYLES: Record<string, { text: string; bg: string }> = {
    에픽: { text: "text-[#FFB400]", bg: "bg-[#FFB400]" },
    ...
  };
  export const getRarityTextColor = (rarity: string) => RARITY_STYLES[rarity]?.text ?? "";
  ```

- **도메인 매핑 로직은 공통 유틸로 추출**: 여러 곳에서 동일한 변환이 필요하면 `lib/utils.ts`에 추가.
  - 예: `mapAvatarPartsToItems()` — `selectedAvatarParts` → API `items` 변환.

### 네이밍

- **이벤트 핸들러**: `handle` 접두사 사용 (`handleJobChange`, `handlePageChange`). `handel`(오타) 사용 금지.
- **Boolean 상태**: `is` 접두사 (`isLoading`, `isWeapon`, `isEvent`).
- **Zustand 스토어**: `use[Name]Store` 커스텀 훅 패턴 (`useCreateStore`, `useListStore`).
- **컴포넌트 파일명**: PascalCase, 기능을 명확히 설명 (`AvatarSelectSideBar`, `LookCard`).

### 성능

- **안정적인 배열 참조**: `?? []`로 폴백하는 경우 매 렌더마다 새 배열이 생성되므로 모듈 레벨 상수 사용:

  ```typescript
  const EMPTY: string[] = [];
  return { data: response?.items ?? EMPTY };
  ```

- **Canvas 직접 렌더링**: `HTMLImageElement`는 `ctx.drawImage(img, ...)` 직접 호출 (임시 Canvas 생성 불필요).
- **무거운 연산**: Web Worker 분리 유지 (`util/reinforce/worker.ts` 패턴 참고).
- **SSR 프리패치**: 초기 로드가 중요한 페이지는 `prefetchQuery` + `HydrationBoundary` 사용.

### 주석

- WHY가 명확하지 않은 경우에만 작성. 코드가 이미 설명하는 내용은 주석 금지.
- 주석 처리된 코드는 즉시 삭제 (git history로 복구 가능).
- `// eslint-disable` 주석은 최소화. 근본 원인을 해결하는 것 우선.

---

## 주요 참고 파일

| 역할 | 파일 |
|------|------|
| API 레이어 | `src/lib/api.ts` |
| 게임 데이터 상수 | `src/lib/constants.ts` |
| 게임 데이터 enum | `src/lib/enum.ts` |
| 공통 유틸 | `src/lib/utils.ts` |
| 증폭 시뮬 로직 | `src/lib/reinforce.ts` |
| React Query 설정 | `src/lib/queryClient.ts` |
| 룩 생성 스토어 | `src/stores/createStore.ts` |
| 룩 목록 스토어 | `src/stores/listStore.ts` |
| 스펙 유틸 | `src/app/spec/utils.ts` |
