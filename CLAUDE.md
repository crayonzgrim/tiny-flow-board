# TinyBoard — Claude Code Instructions

## Project Overview

TinyBoard: 링크, 메모, 이미지를 미니 캔버스 보드에 정리하고 공유하는 웹앱.
핵심 가치: "정리 자체가 즐거운 경험". 생산성 도구이되, 사용감은 장난감처럼 가볍고 사랑스럽게.

## Key Decisions

- **인증 없음**: 로그인 기능 제외. 모든 사용자가 즉시 보드를 만들고 사용 가능
- **무료 스택 only**: 유료 서비스 사용 금지. 모든 의존성은 무료 또는 OSS
- **데이터 저장**: localStorage 기반 (MVP). 공유 기능 추가 시 Supabase 무료 티어 검토
- **배포**: Vercel 무료 티어

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animation**: Framer Motion
- **Storage**: localStorage (MVP)
- **Deployment**: Vercel

## Commands

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint
```

## Architecture

### Folder Structure

```
app/
  (marketing)/page.tsx          # 랜딩 페이지
  dashboard/page.tsx            # 내 보드 목록
  board/[boardId]/page.tsx      # 보드 편집 (캔버스)
  b/[slug]/page.tsx             # 공개 보드 (읽기 전용) — Phase 2
  api/link-preview/route.ts     # 링크 OG 메타 파싱
  layout.tsx
  globals.css

components/
  board/
    board-canvas.tsx            # 캔버스 컨테이너
    board-card.tsx              # 개별 카드 (드래그 가능)
    board-toolbar.tsx           # 상단 툴바
    empty-board.tsx             # 빈 보드 상태
  cards/
    text-card.tsx               # 텍스트 카드
    link-card.tsx               # 링크 미리보기 카드
    image-card.tsx              # 이미지 카드
  ui/                           # shadcn/ui 컴포넌트

lib/
  storage.ts                    # localStorage 래퍼
  types.ts                      # 공통 타입 정의
  utils/
    slug.ts                     # slug 생성
    link-preview.ts             # 링크 메타 파싱 유틸
```

### Data Model (localStorage)

```ts
// Board
{
  id: string           // nanoid
  title: string
  description?: string
  slug: string         // 공유 URL용
  isPublic: boolean
  theme: 'default' | 'cream' | 'lavender'
  createdAt: string
  updatedAt: string
}

// Card
{
  id: string           // nanoid
  boardId: string
  type: 'text' | 'link' | 'image'
  title?: string
  content?: string
  url?: string
  imageUrl?: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  createdAt: string
  updatedAt: string
}
```

## Coding Rules

### Must Do

- Next.js App Router만 사용 (Pages Router 금지)
- TypeScript strict mode 유지
- UI는 shadcn/ui + Tailwind 기반으로 통일
- 컴포넌트 파일 하나에 하나의 책임
- 드래그/애니메이션은 client component에서 처리
- 에러 발생 시 토스트로 짧게 안내, 데이터 손실처럼 보이지 않게

### Must NOT Do

- 로그인/인증 관련 코드 추가 금지
- 유료 서비스 의존성 추가 금지
- 무거운 canvas 라이브러리 도입 금지 (Fabric.js, Konva 등)
- 실시간 협업/WebSocket 구현 금지
- 과한 상태관리 라이브러리 도입 금지 (zustand 정도는 OK)
- 지나친 추상화, 과설계 금지

### Style Guide

- 카드: `rounded-2xl`, 부드러운 shadow
- 배경: 완전 흰색 대신 따뜻한 톤 (cream/off-white)
- 컬러 팔레트: 크림/라벤더/민트 계열
- 애니메이션: Framer Motion, duration 0.18~0.28s, 과한 bounce 금지
- 드래그 시 카드 살짝 확대 + 그림자 진해짐
- 새 카드 생성 시 pop-in 모션
- 보드 진입 시 카드 순차 fade/slide-in

### Priority Order

1. 보드 생성/조회/편집이 실제로 동작
2. 카드 드래그와 저장이 안정적으로 동작
3. 링크 카드가 보기 좋게 렌더링
4. 전체 UI가 귀엽고 부드러움
5. 그 다음에 디자인 디테일

## MVP Scope

### 포함

- 보드 CRUD (로그인 없이 localStorage)
- 카드 CRUD (text, link, image URL)
- 카드 자유 드래그 이동 + 위치 저장
- 링크 카드 OG 미리보기
- 대시보드 (보드 목록)
- 랜딩 페이지
- 반응형 UI (데스크톱 우선)
- 테마 1~2개

### 제외

- 로그인/회원가입
- 서버 DB
- 공개 공유 URL (Phase 2 — DB 필요)
- 실시간 협업
- 파일 업로드
- AI 기능
- 복잡한 권한 체계

## Error Handling

- 잘못된 boardId → "보드를 찾을 수 없습니다" + 대시보드로 리다이렉트
- localStorage 용량 초과 → 토스트 경고
- 링크 미리보기 fetch 실패 → URL 기반 fallback 카드
- 카드 저장 실패 → 재시도 + 토스트
