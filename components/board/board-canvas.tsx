"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  type Node,
  type NodeChange,
  type NodeTypes,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { AnimatePresence, motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { getBoard, getCards, createCard, updateCard, deleteCard, getLastStorageError } from "@/lib/storage"
import { isImageFile, fileToDataUrl, openFilePicker } from "@/lib/image-utils"
import type { Board, Card, CardType } from "@/lib/types"
import { BoardToolbar } from "./board-toolbar"
import { TextCardNode } from "./nodes/text-card-node"
import { LinkCardNode } from "./nodes/link-card-node"
import { ImageCardNode } from "./nodes/image-card-node"
import { EmptyBoard } from "./empty-board"

const nodeTypes: NodeTypes = {
  textCard: TextCardNode,
  linkCard: LinkCardNode,
  imageCard: ImageCardNode,
}

function cardToNode(card: Card): Node {
  return {
    id: card.id,
    type: card.type === "text" ? "textCard" : card.type === "link" ? "linkCard" : "imageCard",
    position: { x: card.x, y: card.y },
    data: { card },
    style: { width: card.width },
  }
}

function fetchLinkPreview(url: string, boardId: string, refresh: () => void) {
  fetch(`/api/link-preview?url=${encodeURIComponent(url)}`)
    .then((r) => r.json())
    .then((data) => {
      const cards = getCards(boardId)
      const card = cards.find((c) => c.url === url && c.type === "link")
      if (card) {
        updateCard(card.id, {
          title: data.title || card.title,
          content: data.description || "",
          imageUrl: data.image || "",
        })
        refresh()
      }
    })
    .catch(() => {})
}

export function BoardCanvas({ boardId }: { boardId: string }) {
  const [board, setBoard] = useState<Board | null>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [storageWarning, setStorageWarning] = useState(false)
  const router = useRouter()
  const flowRef = useRef<HTMLDivElement>(null)
  const lastMouseRef = useRef<{ x: number; y: number } | null>(null)

  const refresh = useCallback(() => {
    const b = getBoard(boardId)
    if (b) setBoard(b)
    const cards = getCards(boardId)
    setNodes(cards.map(cardToNode))
  }, [boardId, setNodes])

  useEffect(() => { refresh() }, [refresh])

  // Listen for refresh events from child nodes (e.g. delete)
  useEffect(() => {
    const handler = () => refresh()
    window.addEventListener("tinyboard:refresh", handler)
    return () => window.removeEventListener("tinyboard:refresh", handler)
  }, [refresh])

  // Redirect if board not found
  useEffect(() => {
    if (board === null) {
      const b = getBoard(boardId)
      if (!b) router.replace("/dashboard")
    }
  }, [board, boardId, router])

  // Track mouse
  useEffect(() => {
    const el = flowRef.current
    if (!el) return
    const handler = (e: MouseEvent) => {
      lastMouseRef.current = { x: e.clientX, y: e.clientY }
    }
    el.addEventListener("mousemove", handler)
    return () => el.removeEventListener("mousemove", handler)
  }, [])

  // Save position when nodes are dragged
  const handleNodesChange = useCallback((changes: NodeChange[]) => {
    onNodesChange(changes)
    for (const change of changes) {
      if (change.type === "position" && change.position && !change.dragging) {
        updateCard(change.id, { x: change.position.x, y: change.position.y })
      }
    }
  }, [onNodesChange])


  function getSpawnPosition() {
    // Default: center-ish of the viewport
    return {
      x: 200 + Math.random() * 100,
      y: 200 + Math.random() * 100,
    }
  }

  async function handleAddCard(type: CardType) {
    const pos = getSpawnPosition()

    if (type === "text") {
      createCard(boardId, { type: "text", title: "", content: "", url: "", imageUrl: "" })
    } else if (type === "link") {
      const url = prompt("링크 URL을 입력하세요")
      if (!url) return
      createCard(boardId, { type: "link", title: url, content: "", url, imageUrl: "" })
      fetchLinkPreview(url, boardId, refresh)
    } else if (type === "image") {
      const file = await openFilePicker()
      if (!file) return
      const dataUrl = await fileToDataUrl(file)
      createCard(boardId, { type: "image", title: file.name, content: "", url: "", imageUrl: dataUrl })
    }

    const allCards = getCards(boardId)
    const last = allCards[allCards.length - 1]
    if (last) {
      updateCard(last.id, { x: pos.x, y: pos.y })
    }

    if (getLastStorageError() === "quota_exceeded") {
      setStorageWarning(true)
      setTimeout(() => setStorageWarning(false), 4000)
    }
    refresh()
  }

  // File DnD
  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    if (e.currentTarget.contains(e.relatedTarget as globalThis.Node)) return
    setIsDragOver(false)
  }

  async function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files).filter(isImageFile)
    if (files.length === 0) return

    const rect = flowRef.current?.getBoundingClientRect()
    const dropX = rect ? e.clientX - rect.left : 200
    const dropY = rect ? e.clientY - rect.top : 200

    for (let i = 0; i < files.length; i++) {
      const dataUrl = await fileToDataUrl(files[i])
      createCard(boardId, { type: "image", title: files[i].name, content: "", url: "", imageUrl: dataUrl })
      const allCards = getCards(boardId)
      const last = allCards[allCards.length - 1]
      if (last) {
        updateCard(last.id, { x: dropX + i * 30, y: dropY + i * 30 })
      }
    }
    refresh()
  }

  if (!board) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">보드를 찾는 중...</p>
      </div>
    )
  }

  const isEmpty = nodes.length === 0

  return (
    <div className="flex h-screen flex-col">
      <BoardToolbar board={board} onAddCard={handleAddCard} />
      <div
        ref={flowRef}
        className={`flex-1 ${isDragOver ? "bg-primary/5" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isEmpty ? (
          <div className="flex h-full items-center justify-center">
            <EmptyBoard onAddCard={() => handleAddCard("text")} />
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={[]}
            onNodesChange={handleNodesChange}
            nodeTypes={nodeTypes}
            fitView={false}
            deleteKeyCode={null}
            selectionKeyCode={null}
            multiSelectionKeyCode={null}
            panOnScroll
            zoomOnPinch
            minZoom={0.3}
            maxZoom={3}
            defaultViewport={{ x: 0, y: 0, zoom: 1 }}
            proOptions={{ hideAttribution: true }}
          >
            <Background gap={24} size={1} color="#d4d0c8" />
            <Controls showInteractive={false} />
          </ReactFlow>
        )}
      </div>

      {/* Storage warning toast */}
      <AnimatePresence>
        {storageWarning && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border bg-destructive/10 px-4 py-2 text-sm text-destructive shadow-lg"
          >
            저장 공간이 부족합니다. 불필요한 카드를 삭제해주세요.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
