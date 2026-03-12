"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { updateBoard } from "@/lib/storage"
import type { Board } from "@/lib/types"
import { ArrowLeft, Type, Link as LinkIcon, Image } from "lucide-react"

interface BoardToolbarProps {
  board: Board
  onAddCard: (type: "text" | "link" | "image") => void
}

export function BoardToolbar({ board, onAddCard }: BoardToolbarProps) {
  const [title, setTitle] = useState(board.title)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  useEffect(() => {
    if (title === board.title) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      updateBoard(board.id, { title })
    }, 500)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [title, board.id, board.title])

  return (
    <div className="sticky top-0 z-40 flex items-center gap-2 border-b bg-background/80 px-3 py-2 backdrop-blur-sm sm:gap-3 sm:px-4">
      <Link href="/dashboard">
        <Button variant="ghost" size="icon-sm">
          <ArrowLeft className="size-4" />
        </Button>
      </Link>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground sm:text-lg"
        placeholder="보드 이름"
      />
      <div className="flex gap-1">
        <Button variant="outline" size="icon-sm" className="rounded-xl sm:hidden" onClick={() => onAddCard("text")}>
          <Type className="size-3.5" />
        </Button>
        <Button variant="outline" size="icon-sm" className="rounded-xl sm:hidden" onClick={() => onAddCard("link")}>
          <LinkIcon className="size-3.5" />
        </Button>
        <Button variant="outline" size="icon-sm" className="rounded-xl sm:hidden" onClick={() => onAddCard("image")}>
          <Image className="size-3.5" />
        </Button>
        <Button variant="outline" size="sm" className="hidden gap-1.5 rounded-xl sm:inline-flex" onClick={() => onAddCard("text")}>
          <Type className="size-3.5" /> 텍스트
        </Button>
        <Button variant="outline" size="sm" className="hidden gap-1.5 rounded-xl sm:inline-flex" onClick={() => onAddCard("link")}>
          <LinkIcon className="size-3.5" /> 링크
        </Button>
        <Button variant="outline" size="sm" className="hidden gap-1.5 rounded-xl sm:inline-flex" onClick={() => onAddCard("image")}>
          <Image className="size-3.5" /> 이미지
        </Button>
      </div>
    </div>
  )
}
