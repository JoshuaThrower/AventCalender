import { useState } from "react"
import Door from "./Assets/AdventDoor"
import TreatModal from "./TreatModal"
import { motion, AnimatePresence } from "motion/react"

const isUnlocked = (day: number, preview: boolean) => {
  if (preview) return true

  const today = new Date()
  return today.getMonth() === 11 && day <= today.getDate()
}

export default function App() {
  const [opened, setOpened] = useState<number[]>([])
  const [current, setCurrent] = useState<number | null>(null)
  const [preview, setPreview] = useState(false)

  return (
    <main className="mx-auto max-w-3xl p-4">
      <h1 className="mb-4 font-chewy text-6xl text-thistle-200">Advent Calendar</h1>

      <label className="mb-4 flex items-center gap-2">
        <input
          type= "checkbox"
          checked={preview}
          onChange={(e) => setPreview(e.target.checked)}
        />
        Preview all doors
      </label>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {Array.from({ length: 24 }, (_, i) => i + 1).map((day, i) => (
      <Door
          key={day}
          day={day}
          index={i}
          isOpen={opened.includes(day)}
          unlocked={isUnlocked(day, preview)}
          onOpen={() => {
            if (!opened.includes(day)) setOpened([...opened, day])
            setCurrent(day)
          }}
        />
      ))}
      </div>

      <AnimatePresence>
        {current !== null && (
          <TreatModal
            key={current}
            day={current}
            onClose={() => setCurrent(null)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}