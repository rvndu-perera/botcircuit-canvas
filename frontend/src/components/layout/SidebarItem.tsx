import { motion } from 'framer-motion'
import Icon from '@/components/ui/Icon'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

type Props = {
  label: string
  icon: string
  active?: boolean
  onClick?: () => void
}

export default function SidebarItem({ label, icon, active, onClick }: Props) {
  return (
    <motion.button
      variants={fadeUp}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-neutral-800 transition-colors',
        active ? 'bg-brand/10 text-brand' : 'hover:bg-neutral-100'
      )}
    >
      <Icon name={icon} size={20} fill={active} />
      <span className="truncate">{label}</span>
    </motion.button>
  )
}