"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { getBoards, deleteBoard, getCards } from "@/lib/storage"
import type { Board } from "@/lib/types"
import { Trash2, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BoardList() {
  const [boards, setBoards] = useState<Board[]>([])
  const router = useRouter()

  useEffect(() => {
    setBoards(getBoards())
  }, [])

  function handleDelete(e: React.MouseEvent, id: string) {
    e.stopPropagation()
    deleteBoard(id)
    setBoards(getBoards())
  }

  if (boards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-32 text-center">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-muted">
          <LayoutGrid className="size-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">아직 보드가 없어요</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            첫 번째 보드를 만들어 링크와 메모를 정리해보세요
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {boards.map((board) => {
          const cardCount = getCards(board.id).length
          return (
            <motion.div
              key={board.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={() => router.push(`/board/${board.id}`)}
              className="group relative cursor-pointer rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="font-semibold truncate">{board.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                카드 {cardCount}개
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {new Date(board.updatedAt).toLocaleDateString("ko-KR")}
              </p>
              <Button
                variant="ghost"
                size="icon-xs"
                className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100"
                onClick={(e) => handleDelete(e, board.id)}
              >
                <Trash2 className="size-3.5 text-destructive" />
              </Button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
