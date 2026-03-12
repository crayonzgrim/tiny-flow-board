"use client"

import { memo } from "react"
import { type NodeProps } from "@xyflow/react"
import { deleteCard } from "@/lib/storage"
import type { Card } from "@/lib/types"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export const LinkCardNode = memo(function LinkCardNode({ data }: NodeProps) {
  const card = data.card as Card

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    deleteCard(card.id)
    window.dispatchEvent(new CustomEvent("tinyboard:refresh"))
  }

  return (
    <div className="group rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md overflow-hidden">
      <Button
        variant="ghost"
        size="icon-xs"
        className="absolute -right-2 -top-2 z-10 opacity-0 transition-opacity group-hover:opacity-100 rounded-full bg-background border shadow-sm"
        onClick={handleDelete}
      >
        <Trash2 className="size-3 text-destructive" />
      </Button>

      {card.imageUrl && (
        <img
          src={card.imageUrl}
          alt={card.title}
          className="h-32 w-full object-cover"
          draggable={false}
        />
      )}
      <div className="p-3">
        <p className="text-sm font-semibold truncate">{card.title || "링크"}</p>
        {card.content && (
          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{card.content}</p>
        )}
        <a
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          className="nodrag mt-1.5 flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="truncate">
            {(() => { try { return new URL(card.url).hostname } catch { return card.url } })()}
          </span>
          <svg className="size-3 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 3H3v10h10v-3M9 2h5v5M14 2L7 9" />
          </svg>
        </a>
      </div>
    </div>
  )
})
