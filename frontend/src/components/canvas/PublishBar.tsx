// preview + publish
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '@/components/ui/Icon'
import { ease } from '@/lib/motion'

type Status = 'idle' | 'publishing' | 'published'

export default function PublishBar() {
  const [status, setStatus] = useState<Status>('idle')

  const publish = () => {
    if (status !== 'idle') return
    setStatus('publishing')
    setTimeout(() => setStatus('published'), 1400)
    setTimeout(() => setStatus('idle'), 3200)
  }

  const label = { idle: 'Publish', publishing: 'Publishing…', published: 'Published' }[status]

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease, delay: 0.3 }}
      className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-white p-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
    >
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 min-w-32 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-brand"
      >
        Preview
        <Icon name="play_arrow" size={18} />
      </motion.button>

      <motion.button
        onClick={publish}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 min-w-32 items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#2c3f8f] to-[#1b2f78] px-5 text-sm font-semibold text-white"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2"
          >
            {status === 'publishing' && (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                className="inline-flex"
              >
                <Icon name="progress_activity" size={18} />
              </motion.span>
            )}
            {status === 'published' && <Icon name="check_circle" size={18} fill />}
            {label}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}