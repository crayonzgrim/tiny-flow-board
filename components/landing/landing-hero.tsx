"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function LandingHero() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <span className="rounded-full border bg-secondary px-4 py-1 text-xs font-medium text-muted-foreground">
          무료로 시작하세요
        </span>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          링크와 메모를
          <br />
          <span className="text-primary">가장 기분 좋게</span> 정리하는 방법
        </h1>
        <p className="max-w-md text-base text-muted-foreground sm:text-lg">
          붙여넣고, 배치하고, 공유하세요.
          <br />
          TinyBoard에서 자료 정리가 즐거워집니다.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link href="/dashboard">
          <Button size="lg" className="gap-2 rounded-2xl text-base">
            보드 만들기
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
