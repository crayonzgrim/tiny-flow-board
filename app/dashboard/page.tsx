import type { Metadata } from "next"
import { BoardList } from "@/components/board/board-list"
import { CreateBoardDialog } from "@/components/board/create-board-dialog"

export const metadata: Metadata = {
  title: "내 보드",
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">내 보드</h1>
        <CreateBoardDialog />
      </div>
      <div className="mt-8">
        <BoardList />
      </div>

      {/* Usage guide */}
      <div className="mt-16 rounded-2xl border bg-secondary/30 p-6">
        <h2 className="text-sm font-semibold text-muted-foreground">사용법</h2>
        <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-sm text-muted-foreground sm:grid-cols-2">
          <p><span className="font-medium text-foreground">보드 만들기</span> — 우측 상단 버튼 클릭</p>
          <p><span className="font-medium text-foreground">카드 추가</span> — 보드 안에서 텍스트 / 링크 / 이미지 버튼 클릭</p>
          <p><span className="font-medium text-foreground">카드 이동</span> — 카드를 드래그하여 자유 배치</p>
          <p><span className="font-medium text-foreground">카드 수정</span> — 텍스트 카드를 더블클릭</p>
          <p><span className="font-medium text-foreground">이미지 추가</span> — 파일을 캔버스에 드래그 앤 드롭</p>
          <p><span className="font-medium text-foreground">캔버스 줌</span> — Ctrl(Cmd) + 스크롤</p>
        </div>
      </div>
    </div>
  )
}
