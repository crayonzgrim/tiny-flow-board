"use client"

import { useState, memo } from "react"
import { type NodeProps } from "@xyflow/react"
import { updateCard, deleteCard } from "@/lib/storage"
import type { Card } from "@/lib/types"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export const TextCardNode = memo(function TextCardNode({ data }: NodeProps) {
  const card = data.card as Card
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(card.title)
  const [content, setContent] = useState(card.content)

  function handleSave() {
    setIsEditing(false)
    updateCard(card.id, { title, content })
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    deleteCard(card.id)
    // Force parent refresh by dispatching custom event
    window.dispatchEvent(new CustomEvent("tinyboard:refresh"))
  }

  return (
    <div
      className="group rounded-2xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
      onDoubleClick={() => setIsEditing(true)}
    >
      <Button
        variant="ghost"
        size="icon-xs"
        className="absolute -right-2 -top-2 opacity-0 transition-opacity group-hover:opacity-100 rounded-full bg-background border shadow-sm"
        onClick={handleDelete}
      >
        <Trash2 className="size-3 text-destructive" />
      </Button>

      {isEditing ? (
        <div className="flex flex-col gap-2 nodrag">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목"
            className="bg-transparent text-sm font-semibold outline-none"
            autoFocus
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력하세요..."
            className="min-h-[60px] resize-none bg-transparent text-sm outline-none"
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Escape") handleSave()
            }}
          />
        </div>
      ) : (
        <div>
          {title && <p className="text-sm font-semibold">{title}</p>}
          <p className="mt-1 text-sm text-muted-foreground whitespace-pre-wrap">
            {content || "더블클릭하여 수정"}
          </p>
        </div>
      )}
    </div>
  )
})
