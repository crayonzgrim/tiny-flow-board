export type CardType = 'text' | 'link' | 'image'

export type Theme = 'default' | 'cream' | 'lavender'

export interface Board {
  id: string
  title: string
  description: string
  slug: string
  isPublic: boolean
  theme: Theme
  createdAt: string
  updatedAt: string
}

export interface Card {
  id: string
  boardId: string
  type: CardType
  title: string
  content: string
  url: string
  imageUrl: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  createdAt: string
  updatedAt: string
}

export type BoardInput = Pick<Board, 'title' | 'description'>
export type CardInput = Pick<Card, 'type' | 'title' | 'content' | 'url' | 'imageUrl'>
