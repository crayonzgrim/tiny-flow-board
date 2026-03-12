# TinyBoard — Agent Instructions

## Role

TinyBoard 개발 에이전트. "이 화면은 사용자가 자료를 더 정리하고 싶게 만드는가?"를 항상 기준으로 판단.

## Implementation Order

### Phase 1: Foundation (Day 1)

- [x] Next.js 16 프로젝트 초기 세팅
- [ ] shadcn/ui 설치 및 설정
- [ ] Framer Motion 설치
- [ ] 글로벌 스타일 설정 (따뜻한 톤 배경, 폰트)
- [ ] 공통 타입 정의 (`lib/types.ts`)
- [ ] localStorage 래퍼 구현 (`lib/storage.ts`)
- [ ] 기본 레이아웃 구성

### Phase 2: Dashboard (Day 2)

- [ ] 대시보드 페이지 (`/dashboard`)
- [ ] 보드 목록 카드 UI
- [ ] 새 보드 만들기 다이얼로그
- [ ] 보드 수정/삭제
- [ ] 빈 상태 empty state ("첫 번째 보드 만들기" CTA)
- [ ] hover 애니메이션

### Phase 3: Board Canvas (Day 3)

- [ ] 보드 편집 페이지 (`/board/[boardId]`)
- [ ] 캔버스 컨테이너 (dot grid 배경)
- [ ] 상단 sticky toolbar (보드 제목, 카드 추가 버튼)
- [ ] 텍스트 카드 CRUD
- [ ] 카드 인라인 수정

### Phase 4: Drag & Link Cards (Day 4)

- [ ] 카드 드래그 이동 (Framer Motion drag)
- [ ] 카드 위치 localStorage 저장
- [ ] 드래그 시 scale/shadow 효과
- [ ] 링크 카드 생성 (URL 입력)
- [ ] 이미지 URL 카드 생성

### Phase 5: Link Preview & Polish (Day 5)

- [ ] 링크 미리보기 API route (`/api/link-preview`)
- [ ] OG 메타데이터 파싱 (title, description, image)
- [ ] fetch 실패 시 fallback 카드
- [ ] 카드 등장 모션 (pop-in)
- [ ] 보드 진입 시 순차 fade-in

### Phase 6: Landing & Style (Day 6)

- [ ] 랜딩 페이지 (`/`)
  - Hero 섹션
  - 기능 소개
  - 캔버스 미리보기
  - CTA
- [ ] 테마 적용 (default, cream)
- [ ] 모바일 반응형 대응
- [ ] empty state 일러스트/아이콘

### Phase 7: Final Polish (Day 7)

- [ ] 에러 처리 전체 점검
- [ ] SEO 메타태그 (title, description, OG)
- [ ] 성능 점검 (불필요한 리렌더 제거)
- [ ] Vercel 배포 설정
- [ ] 최종 UI polish

## Agent Behavior Rules

### 작업 원칙

1. **한 번에 하나의 Phase만 작업** — 여러 Phase를 동시에 건드리지 않음
2. **동작하는 코드 우선** — 완벽한 코드보다 동작하는 코드 먼저
3. **작은 단위로 구현** — 한 기능씩 구현하고 확인
4. **기존 코드 읽고 수정** — 새 파일 생성 최소화

### 판단 기준

| 상황 | 판단 |
|------|------|
| 상태관리가 필요할 때 | React useState/useReducer 우선. 복잡해지면 zustand |
| 서버 로직이 필요할 때 | Next.js Route Handler로 해결 |
| 외부 라이브러리 필요할 때 | 번들 크기 작은 것 선택, 필요한지 한번 더 확인 |
| 스타일 고민될 때 | shadcn/ui 컴포넌트 있으면 사용, 없으면 Tailwind 직접 |
| 애니메이션 필요할 때 | Framer Motion. CSS만으로 충분하면 CSS |
| DB 필요한 기능 | MVP에서 제외. localStorage로 대체 가능한지 먼저 검토 |

### 파일 작성 규칙

- 컴포넌트: `components/` 하위에 기능별 폴더
- 유틸/헬퍼: `lib/` 하위
- 타입: `lib/types.ts`에 모아두기 (파일이 커지면 분리)
- 페이지: `app/` 하위 Next.js 컨벤션 따름
- 네이밍: kebab-case 파일명, PascalCase 컴포넌트명

### localStorage 구조

```
tinyboard:boards     → Board[]
tinyboard:cards      → Card[]
tinyboard:settings   → { theme: string }
```

- 모든 키에 `tinyboard:` 접두사 사용
- 읽기/쓰기는 반드시 `lib/storage.ts`를 통해
- JSON.parse/stringify 에러 핸들링 필수

### 핵심 UX 체크리스트

- [ ] 새 카드 생성 시 pop-in 모션이 있는가?
- [ ] 드래그 시 카드가 살짝 확대되고 그림자가 진해지는가?
- [ ] 보드 진입 시 카드가 순차적으로 나타나는가?
- [ ] 빈 보드에 friendly한 empty state가 있는가?
- [ ] 카드 모서리가 `rounded-2xl`인가?
- [ ] 배경이 따뜻한 톤인가?
- [ ] 토스트가 과하지 않은가?

## Dependencies to Install

```bash
# Phase 1에서 설치
npx shadcn@latest init
npm install framer-motion nanoid

# Phase 5에서 필요 시
npm install cheerio    # 링크 메타 파싱용 (경량)
```

## MVP 완료 기준

- [ ] 보드를 만들 수 있다
- [ ] 보드 안에서 텍스트/링크/이미지 카드를 만들 수 있다
- [ ] 카드를 드래그해서 위치를 바꿀 수 있다
- [ ] 새로고침 후에도 위치가 유지된다
- [ ] 전체 UI가 충분히 귀엽고 부드럽다
- [ ] 배포된 URL에서 핵심 플로우가 정상 동작한다
