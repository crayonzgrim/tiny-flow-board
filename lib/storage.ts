import { nanoid } from 'nanoid'
import type { Board, Card, BoardInput, CardInput, Theme } from './types'

const KEYS = {
  boards: 'tinyboard:boards',
  cards: 'tinyboard:cards',
  settings: 'tinyboard:settings',
} as const

function get<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export type StorageError = 'quota_exceeded' | null
let lastError: StorageError = null

export function getLastStorageError(): StorageError {
  const err = lastError
  lastError = null
  return err
}

function set(key: string, value: unknown): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
    lastError = null
  } catch {
    lastError = 'quota_exceeded'
  }
}

// ── Boards ──

export function getBoards(): Board[] {
  return get<Board[]>(KEYS.boards, [])
}

export function getBoard(id: string): Board | undefined {
  return getBoards().find((b) => b.id === id)
}

export function createBoard(input: BoardInput): Board {
  const now = new Date().toISOString()
  const board: Board = {
    id: nanoid(),
    title: input.title || 'Untitled Board',
    description: input.description || '',
    slug: nanoid(10),
    isPublic: false,
    theme: 'default',
    createdAt: now,
    updatedAt: now,
  }
  const boards = getBoards()
  boards.push(board)
  set(KEYS.boards, boards)
  return board
}

export function updateBoard(id: string, updates: Partial<Board>): Board | undefined {
  const boards = getBoards()
  const idx = boards.findIndex((b) => b.id === id)
  if (idx === -1) return undefined
  boards[idx] = { ...boards[idx], ...updates, updatedAt: new Date().toISOString() }
  set(KEYS.boards, boards)
  return boards[idx]
}

export function deleteBoard(id: string): void {
  set(KEYS.boards, getBoards().filter((b) => b.id !== id))
  set(KEYS.cards, getCards().filter((c) => c.boardId !== id))
}

// ── Cards ──

export function getCards(boardId?: string): Card[] {
  const cards = get<Card[]>(KEYS.cards, [])
  return boardId ? cards.filter((c) => c.boardId === boardId) : cards
}

export function getCard(id: string): Card | undefined {
  return get<Card[]>(KEYS.cards, []).find((c) => c.id === id)
}

export function createCard(boardId: string, input: CardInput): Card {
  const now = new Date().toISOString()
  const cards = getCards()
  const boardCards = cards.filter((c) => c.boardId === boardId)
  const maxZ = boardCards.reduce((max, c) => Math.max(max, c.zIndex), 0)

  const card: Card = {
    id: nanoid(),
    boardId,
    type: input.type,
    title: input.title || '',
    content: input.content || '',
    url: input.url || '',
    imageUrl: input.imageUrl || '',
    x: 100 + Math.random() * 200,
    y: 100 + Math.random() * 200,
    width: input.type === 'image' ? 280 : 240,
    height: input.type === 'text' ? 160 : 200,
    zIndex: maxZ + 1,
    createdAt: now,
    updatedAt: now,
  }
  cards.push(card)
  set(KEYS.cards, cards)
  return card
}

export function updateCard(id: string, updates: Partial<Card>): Card | undefined {
  const cards = get<Card[]>(KEYS.cards, [])
  const idx = cards.findIndex((c) => c.id === id)
  if (idx === -1) return undefined
  cards[idx] = { ...cards[idx], ...updates, updatedAt: new Date().toISOString() }
  set(KEYS.cards, cards)
  return cards[idx]
}

export function deleteCard(id: string): void {
  set(KEYS.cards, get<Card[]>(KEYS.cards, []).filter((c) => c.id !== id))
}

// ── Settings ──

export function getTheme(): Theme {
  return get<{ theme: Theme }>(KEYS.settings, { theme: 'default' }).theme
}

export function setTheme(theme: Theme): void {
  set(KEYS.settings, { theme })
}
