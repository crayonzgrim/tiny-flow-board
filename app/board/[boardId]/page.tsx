"use client"

import { useParams } from "next/navigation"
import { BoardCanvas } from "@/components/board/board-canvas"

export default function BoardPage() {
  const params = useParams<{ boardId: string }>()
  return <BoardCanvas boardId={params.boardId} />
}
