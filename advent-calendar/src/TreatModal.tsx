import { treats } from "./Assets/treats"
import { motion } from "motion/react"

type Props = { day: number; onClose: () => void }

export default function TreatModal({ day, onClose }: Props) {
  const treat = treats[day - 1]

  return (
    <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 flex items-center justify-center bg-black/20 p-4"
    onClick={onClose}
>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", duration: 0.4, bounce: 0.3 }}
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-2xl border border-white/40 bg-white/27 p-6 text-thistle-100 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[8.2px]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-2 text-2xl">
          Day {day}: {treat.title}
        </h2>
        <p className="mb-6">{treat.text}</p>
        <button
          onClick={onClose}
          className="rounded-md bg-thistle-200 px-4 py-2 text-white hover:bg-thistle-300"
        >
          Close door
        </button>
      </motion.div>
    </motion.div>
  )
}