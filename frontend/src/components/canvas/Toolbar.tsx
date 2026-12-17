// inputs, outputs, dev, flow, variables, save
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '@/components/ui/Icon'
import { toolbarItems } from '@/data/toolbarItems'
import { ease } from '@/lib/motion'
import type { ZoomApi } from '@/hooks/useZoom'
import ZoomControls from '@/components/canvas/ZoonControls'

const roundBtn =
  'grid size-10 place-items-center rounded-full bg-[#3b6fd8] text-white shadow-sm'

export default function Toolbar({ zoom }: { zoom: ZoomApi }) {
  const [open, setOpen] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay: 0.4 }}
      className="absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full bg-white p-2 pl-4 shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
    >
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="tools"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'auto', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="flex items-center gap-5 pr-2">
              {toolbarItems.map(({ label, icon }) => (
                <motion.button
                  key={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  className="flex flex-col items-center gap-1 text-neutral-800"
                >
                  <Icon name={icon} size={20} />
                  <span className="text-xs font-medium">{label}</span>
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className={roundBtn} aria-label="Undo">
                <Icon name="undo" size={20} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className={roundBtn} aria-label="Redo">
                <Icon name="redo" size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ZoomControls zoom={zoom} />

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-[#3b6fd8] shadow-[0_4px_14px_rgba(0,0,0,0.10)]"
        aria-label={open ? 'Collapse toolbar' : 'Expand toolbar'}
      >
        <motion.span animate={{ rotate: open ? 0 : 180 }} transition={{ duration: 0.35, ease }} className="inline-flex">
          <Icon name="keyboard_double_arrow_right" size={24} />
        </motion.span>
      </motion.button>
    </motion.div>
  )
}