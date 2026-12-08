// logo + bell + bot avatar
import { motion } from 'framer-motion'
import Icon from '@/components/ui/Icon'
import aiHead from '@/assets/ai-head.png'
import logo from '@/assets/logo.png'
import { fadeDown } from '@/lib/motion'

export default function Header() {
  return (
    <motion.header
      variants={fadeDown}
      initial="hidden"
      animate="show"
      className="flex h-16 shrink-0 items-center justify-between rounded-2xl bg-white px-4 shadow-sm sm:h-20 sm:rounded-3xl sm:px-6"
    >
      <img src={logo} alt="BotCircuit" className="h-16 w-auto shrink-0 sm:h-20" />

      <div className="flex items-center gap-4 text-brand sm:gap-6">
        <motion.button
          aria-label="Notifications"
          whileHover={{ rotate: [0, -12, 12, -8, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon name="notifications_unread" size={24} />
        </motion.button>
        <motion.button
          aria-label="Bot avatar"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="shrink-0"
        >
          <img src={aiHead} alt="" className="size-9 rounded-full object-contain sm:size-10" />
        </motion.button>
      </div>
    </motion.header>
  )
}