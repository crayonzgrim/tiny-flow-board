"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function LandingCta() {
  return (
    <section className="border-t bg-secondary/30 px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-md flex-col items-center gap-4 text-center"
      >
        <h2 className="text-2xl font-bold sm:text-3xl">
          지금 바로 정리를 시작하세요
        </h2>
        <p className="text-muted-foreground">
          가입 없이, 무료로. 3초면 첫 보드를 만들 수 있어요.
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="rounded-2xl text-base">
            무료로 시작하기
          </Button>
        </Link>
      </motion.div>
    </section>
  )
}
