# TinyBoard — Cloud Code 실행용 PRD / MVP 스펙

## 0. 프로젝트 한 줄 설명

TinyBoard는 **링크, 메모, 이미지, 참고 자료를 1인용 미니 캔버스 보드에 예쁘게 정리하고 공유할 수 있는 웹앱**이다.
핵심 가치는 **"정리 자체가 즐거운 경험"**이며, 초기 MVP는 **혼자 쓰는 보드 + 공개 공유 + 감성적인 캔버스 UX**에 집중한다.

---

## 1. 목표

### 제품 목표

* 사용자가 링크/메모를 빠르게 저장하고
* 캔버스 위에서 자유롭게 배치하고
* 보기 좋은 형태로 공유할 수 있게 한다.

### 비즈니스 목표

* 초기에는 무료로 운영
* 사용자가 늘어나면 아래 기능으로 유료화 가능하게 설계

  * 비공개 보드
  * 보드 개수 무제한
  * 고급 테마
  * export 기능
  * 협업 기능

### MVP 목표

일주일 안에 배포 가능한 수준으로 다음만 구현한다.

* 로그인
* 보드 생성 / 수정 / 삭제
* 카드 생성 / 수정 / 삭제
* 카드 드래그 이동
* 링크 카드 미리보기
* 공개 공유 페이지
* 기본 테마 1~2개

---

## 2. 타겟 사용자

### 1차 타겟

* 자료를 많이 모으는 개발자, 디자이너, 학생, 마케터
* 북마크 서비스는 딱딱해서 안 쓰게 되는 사람
* 노션보다 가볍고, 핀터레스트보다 개인적인 정리 툴을 원하는 사람

### 주요 사용 시나리오

1. 레퍼런스 링크를 모아서 프로젝트별로 정리한다.
2. 유튜브/트윗/문서 링크를 한 보드에 묶는다.
3. 취업 준비 / 사이드 프로젝트 / 여행 준비처럼 주제별로 자료를 정리한다.
4. 정리한 보드를 링크로 공유한다.

---

## 3. MVP 범위

### 포함

* 이메일 또는 간단한 OAuth 로그인
* 보드 CRUD
* 카드 CRUD
* 카드 타입

  * text
  * link
  * image (초기에는 URL 기반)
* 카드 위치 저장(x, y)
* 카드 크기 저장(간단한 small / medium / large 또는 width / height)
* 공개 보드 공유 URL
* 보드 제목 / 설명
* 반응형 UI(데스크톱 우선, 모바일 최소 대응)

### 제외

* 실시간 협업
* 다중 사용자 편집
* 댓글
* 폴더 구조
* 파일 업로드
* 복잡한 권한 체계
* AI 자동 정리
* 무한 줌/복잡한 그래프 연결

---

## 4. 핵심 UX 원칙

### UX 방향

TinyBoard는 생산성 툴이지만, 딱딱한 업무 툴처럼 느껴지면 안 된다.
목표는 **"정리하고 싶은 기분이 드는 캔버스"**다.

### UX 키워드

* 즉시성: 붙여넣으면 바로 카드가 생긴다.
* 귀여움: 카드 등장/이동 애니메이션이 부드럽다.
* 시각적 만족감: 배치만 해도 보기 좋다.
* 가벼움: 사용법을 설명하지 않아도 된다.

### Wow 포인트

* 새 카드 생성 시 살짝 튀어나오는 모션
* 드래그 시 카드가 살짝 확대되고 그림자가 진해짐
* 보드 첫 진입 시 카드가 순차적으로 fade/slide-in
* 빈 보드에서는 점선 가이드와 부드러운 일러스트성 empty state 노출

### 디자인 톤

* 미니멀 + 소프트
* shadcn/ui 기반
* rounded-2xl 중심
* 컬러는 크림/라벤더/민트 계열 추천
* 그림자와 blur를 과하게 쓰지 말고, 카드 레이어 구분 정도만 사용

---

## 5. 기술 스택 제안

### 필수

* Next.js 16 (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui
* Framer Motion

### 선택

* 인증: NextAuth/Auth.js 또는 Clerk 중 더 빠른 쪽
* DB: Supabase Postgres 또는 Vercel Postgres
* ORM: Drizzle ORM
* 배포: Vercel
* 메타데이터 파싱: 링크 preview용 경량 fetch/파서

### 원칙

* 백엔드 서버를 별도 구축하지 않는다.
* 가능한 한 Next.js 내부 기능(Server Actions / Route Handlers / Server Components)으로 해결한다.

---

## 6. 권장 폴더 구조

```txt
app/
  (marketing)/
    page.tsx                  # 랜딩
  (app)/
    dashboard/page.tsx        # 내 보드 목록
    board/[boardId]/page.tsx  # 보드 편집 화면
  b/[slug]/page.tsx           # 공개 보드 공유 페이지
  api/link-preview/route.ts   # 링크 미리보기 수집
  layout.tsx
  globals.css

components/
  board/
    board-canvas.tsx
    board-card.tsx
    board-toolbar.tsx
    empty-board.tsx
  cards/
    text-card.tsx
    link-card.tsx
    image-card.tsx
  ui/

lib/
  auth.ts
  db.ts
  actions/
    board-actions.ts
    card-actions.ts
  validators/
    board.ts
    card.ts
  utils/
    slug.ts
    link-preview.ts

server/
  queries/
    boards.ts
    cards.ts

drizzle/
  schema.ts
```

---

## 7. 데이터 모델

초기에는 아래 3개 테이블이면 충분하다.

### users

```ts
id
email
name
image
createdAt
updatedAt
```

### boards

```ts
id
userId
title
description
slug
isPublic
theme
createdAt
updatedAt
```

### cards

```ts
id
boardId
type            // 'text' | 'link' | 'image'
title
content
url
imageUrl
x
y
width
height
zIndex
createdAt
updatedAt
```

### 비고

* `slug`는 공개 공유 URL 용도
* `x`, `y`는 캔버스 상 위치
* `width`, `height`는 단순 숫자 또는 preset
* link 카드의 경우 `url`, `title`, `imageUrl`를 사용

---

## 8. 핵심 기능 상세

### A. 대시보드

#### 목적

사용자의 보드 목록을 보여주고 새 보드를 생성한다.

#### 필요 기능

* 보드 목록 표시
* 새 보드 만들기 버튼
* 보드 수정 / 삭제
* 공개 여부 표시

#### UI 요구사항

* 카드형 리스트
* hover 시 살짝 떠오르는 애니메이션
* 빈 상태면 “첫 번째 보드 만들기” CTA 강조

---

### B. 보드 편집 화면

#### 목적

캔버스 위에서 카드를 배치/수정하는 핵심 화면

#### 필요 기능

* 보드 제목 수정
* 카드 추가 버튼
* 링크 붙여넣기 시 link 카드 생성
* 텍스트 카드 생성
* 이미지 URL 카드 생성
* 카드 드래그 이동
* 카드 삭제
* 카드 내용 수정
* 공개 링크 복사

#### UI 요구사항

* 상단 sticky toolbar
* 보드 배경은 과하지 않은 패턴 또는 dot grid
* 카드 드래그 시 snapping 없이 자유 이동
* 저장은 자동 저장 또는 액션 후 즉시 반영

---

### C. 링크 카드 미리보기

#### 목적

단순 URL이 아니라 시각적으로 이해되는 카드 제공

#### 필요 기능

* URL 입력 시 title/description/image 추출 시도
* 실패하면 URL 기반 fallback 카드 생성

#### 구현 원칙

* 서버 측 route handler에서 metadata fetch
* CORS/파싱 실패 시 graceful fallback
* 절대 무거운 크롤러를 붙이지 말 것

---

### D. 공개 공유 페이지

#### 목적

예쁘게 정리된 보드를 외부에 공유 가능하게 한다.

#### 필요 기능

* 공개 보드 전용 URL
* 읽기 전용 렌더링
* OG 메타태그 기본 대응

#### UI 요구사항

* 편집 버튼 없음
* 깔끔한 presentation 모드 느낌
* 카드 hover 애니메이션은 최소화

---

## 9. 페이지별 명세

### `/`

마케팅 랜딩 페이지

섹션 구성:

1. Hero
2. 기능 소개
3. 캔버스 미리보기
4. 사용 사례
5. CTA

카피 예시:

* "링크와 메모를 가장 기분 좋게 정리하는 방법"
* "붙여넣고, 배치하고, 공유하세요"

### `/dashboard`

내 보드 목록

### `/board/[boardId]`

보드 편집 페이지

### `/b/[slug]`

공개 보드 페이지

---

## 10. Server Actions / 서버 로직 요구사항

Cloud Code는 아래 액션을 구현해야 한다.

### board actions

* createBoard(input)
* updateBoard(input)
* deleteBoard(boardId)
* toggleBoardPublic(boardId)

### card actions

* createTextCard(input)
* createLinkCard(input)
* createImageCard(input)
* updateCardPosition(cardId, x, y)
* updateCardContent(input)
* deleteCard(cardId)

### validation

* zod로 모든 입력 검증
* 권한 체크: board owner만 수정 가능

---

## 11. 성능 / 구현 원칙

### 필수 원칙

* 초기 보드 렌더는 빠르게
* 과도한 상태관리 라이브러리 도입 금지
* 먼저 단순 구현 후 필요한 곳만 최적화

### 권장 방식

* 보드/카드 데이터는 서버에서 가져오고
* 드래그 같은 상호작용은 client component에서 처리
* 낙관적 업데이트는 카드 위치 이동 정도에만 제한적으로 적용

### 상태 관리

* 가능하면 React state + server refresh로 해결
* 전역 상태는 최소화

---

## 12. 스타일 가이드

### 전체 스타일

* 카드 반경 크게: `rounded-2xl`
* 카드 shadow는 부드럽게
* 배경은 완전한 흰색보다 따뜻한 톤
* grid/dot pattern 활용 가능

### 카드 스타일

* 텍스트 카드: 메모지 느낌
* 링크 카드: 썸네일 + 제목 + 도메인
* 이미지 카드: 상단 이미지, 하단 캡션

### 애니메이션 가이드

* Framer Motion으로 충분
* duration 0.18 ~ 0.28 사이의 짧은 모션 선호
* 과한 bounce 금지
* 드래그 시작/종료의 미세한 scale 변화 적극 활용

---

## 13. 인증 정책

### MVP 기준

* 로그인한 사용자만 보드 생성 가능
* 공개 보드는 비로그인 사용자도 조회 가능
* 편집은 소유자만 가능

### 빠른 구현 우선순위

1. Google OAuth
2. magic link

둘 중 더 빨리 붙는 걸 선택한다.

---

## 14. 에러 처리 정책

반드시 아래 케이스를 처리한다.

* 잘못된 boardId 접근
* 권한 없는 보드 수정 시도
* 공개되지 않은 slug 접근
* 링크 미리보기 fetch 실패
* 카드 저장 실패

UX 원칙:

* 토스트로 짧게 안내
* 데이터 손실처럼 보이지 않게 한다.

---

## 15. 분석 이벤트(선택)

초기에도 아래 정도는 심어두면 좋다.

* 보드 생성
* 카드 생성
* 공유 링크 복사
* 공개 보드 조회

도구는 간단한 analytics만 사용하고 복잡한 대시보드는 나중으로 미룬다.

---

## 16. 수익화 확장 포인트

MVP 이후 아래 순서로 확장 가능하게 구조를 열어둔다.

### Phase 2

* 비공개 보드 수 제한
* 프리미엄 테마
* export to image / pdf
* custom cover

### Phase 3

* 협업 보드
* 댓글
* 템플릿 갤러리
* AI 정리 제안

### 결제 시점 가설

사용자는 아래 순간에 결제할 가능성이 높다.

* 보드를 업무용으로 많이 쌓기 시작할 때
* 팀/클라이언트와 공유해야 할 때
* 보기 좋은 결과물을 export하고 싶을 때
* 더 예쁜 테마와 브랜딩이 필요할 때

---

## 17. 7일 MVP 개발 로드맵

### Day 1

* 프로젝트 초기 세팅
* auth / db / schema 구성
* 기본 레이아웃 및 라우팅

### Day 2

* 대시보드 구현
* 보드 CRUD 구현

### Day 3

* 보드 편집 화면 기본 캔버스 구현
* 텍스트 카드 CRUD

### Day 4

* 드래그 이동 구현
* 카드 위치 저장
* 링크 카드 생성

### Day 5

* 링크 미리보기 route handler
* 공개 공유 페이지

### Day 6

* 모션/스타일 polish
* empty state / onboarding 문구
* 모바일 대응

### Day 7

* 에러 처리
* SEO/OG 기본 설정
* 랜딩 페이지 polish
* Vercel 배포

---

## 18. Cloud Code 작업 지시문

아래 원칙으로 구현한다.

### 구현 원칙

* Next.js 16 App Router만 사용
* TypeScript strict mode 유지
* 가능한 한 Server Actions 중심으로 구현
* 코드 복잡도보다 배포 속도를 우선
* 지나친 추상화 금지
* UI는 shadcn/ui + Tailwind 기반으로 일관성 있게 구성
* 드래그 가능한 캔버스 편집 경험이 핵심이므로 이 부분 UX 완성도를 높일 것

### 우선순위

1. 보드 생성/조회/편집이 실제로 동작할 것
2. 카드 드래그와 저장이 안정적으로 동작할 것
3. 링크 카드가 보기 좋게 렌더링될 것
4. 공유 페이지가 예쁘게 보일 것
5. 그 다음에 디자인 디테일을 올릴 것

### 절대 하지 말 것

* 협업/실시간 기능 먼저 넣지 말 것
* 복잡한 아키텍처로 과설계하지 말 것
* 무거운 canvas 라이브러리를 초반부터 넣지 말 것
* 관리자 기능을 과하게 만들지 말 것

---

## 19. MVP 완료 기준 (Definition of Done)

아래 조건을 만족하면 MVP 완료로 본다.

* 로그인 후 보드를 만들 수 있다.
* 보드 안에서 텍스트/링크 카드를 만들 수 있다.
* 카드를 드래그해서 위치를 바꿀 수 있다.
* 새로고침 후에도 위치가 유지된다.
* 공개 보드 링크를 생성해 타인이 볼 수 있다.
* 전체 UI가 충분히 귀엽고 부드럽다.
* 배포된 URL에서 핵심 플로우가 정상 동작한다.

---

## 20. 추가 메모

이 프로젝트의 핵심은 기능 수가 아니라 **정리 경험의 감정적 만족감**이다.
Cloud Code는 아래 질문을 항상 기준으로 구현 판단을 내릴 것.

> “이 화면은 사용자가 자료를 더 정리하고 싶게 만드는가?”

생산성 도구처럼 보이되, 사용감은 장난감처럼 가볍고 사랑스럽게 만든다.

