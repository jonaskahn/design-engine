"use client"
import { motion, useReducedMotion } from "motion/react"
export function Reveal({ children, ready }: Props) {
  const reduce = useReducedMotion()
  return <motion.div initial={reduce ? false : { y: 8 }} animate={{ y: 0 }}>{children}</motion.div>
}
