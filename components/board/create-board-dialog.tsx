"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { createBoard } from "@/lib/storage"
import { Plus } from "lucide-react"

export function CreateBoardDialog() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const router = useRouter()

  function handleCreate() {
    const board = createBoard({ title: title.trim() || "Untitled Board", description: "" })
    setTitle("")
    setOpen(false)
    router.push(`/board/${board.id}`)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="lg" className="gap-2 rounded-2xl" />}>
        <Plus className="size-4" />
        새 보드 만들기
      </DialogTrigger>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>새 보드</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleCreate()
          }}
          className="flex flex-col gap-4 pt-2"
        >
          <Input
            placeholder="보드 이름을 입력하세요"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <Button type="submit" className="rounded-2xl">
            만들기
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
