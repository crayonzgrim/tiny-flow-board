"use client"

import { memo } from "react"
import { type NodeProps } from "@xyflow/react"
import { deleteCard } from "@/lib/storage"
import type { Card } from "@/lib/types"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export const ImageCardNode = memo(function ImageCardNode({ data }: NodeProps) {
  const card = data.card as Card

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    deleteCard(card.id)
    window.dispatchEvent(new CustomEvent("tinyboard:refresh"))
  }

  return (
    <div className="group rounded-2xl border bg-card p-3 shadow-sm transition-shadow hover:shadow-md">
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
          alt={card.title || "image"}
          className="w-full rounded-xl object-cover"
          draggable={false}
        />
      )}
      {card.title && (
        <p className="mt-2 text-xs text-muted-foreground truncate">{card.title}</p>
      )}
    </div>
  )
})
