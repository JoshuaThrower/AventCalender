import { motion } from "motion/react"

type DoorProps = {
  day: number
  index: number
  isOpen: boolean
  unlocked: boolean
  onOpen: () => void
}

export default function Door({ day, index, isOpen, unlocked, onOpen }: DoorProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: index * 0.04, type: "spring", bounce: 0.4 },
      }}
      whileHover={unlocked ? { scale: 1.06 } : undefined}
      whileTap={unlocked ? { scale: 0.95 } : undefined}
      onClick={onOpen}
      disabled={!unlocked}
      className={`aspect-[3/4] rounded-2xl border text-3xl text-thistle-200
        shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[20px]
        hover:bg-white/80
        disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white/64
        ${
          isOpen
            ? "border-dashed border-thistle-400 bg-white/30"
            : "border-white/50 bg-white/64"
        }`}
    >
      {day}
    </motion.button>
  )
}