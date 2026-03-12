"use client"

import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

interface EmptyBoardProps {
  onAddCard: () => void
}

export function EmptyBoard({ onAddCard }: EmptyBoardProps) {
  return (
    <div className="flex h-full min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-3xl border-2 border-dashed border-muted-foreground/30">
        <Sparkles className="size-6 text-muted-foreground/50" />
      </div>
      <div>
        <p className="font-medium text-muted-foreground">텅 빈 캔버스</p>
        <p className="mt-1 text-sm text-muted-foreground/70">
          카드를 추가해서 정리를 시작해보세요
        </p>
      </div>
      <Button variant="outline" className="rounded-2xl" onClick={onAddCard}>
        첫 번째 카드 만들기
      </Button>
    </div>
  )
}
