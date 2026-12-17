import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import Icon from '@/components/ui/Icon'
import { popIn } from '@/lib/motion'
import { cn } from '@/lib/cn'
import type { FlowNodeData, Tone } from '@/types/flow'

const tones: Record<Tone, string> = {
  indigo: 'bg-indigo-100 text-indigo-600',
  blue: 'bg-blue-100 text-blue-600',
  purple: 'bg-purple-100 text-purple-600',
  green: 'bg-emerald-100 text-emerald-600',
  red: 'bg-red-100 text-red-500',
}

const Port = ({ side }: { side: 'left' | 'right' }) => (
  <span
    className={cn(
      'absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full border border-neutral-400 bg-white',
      side === 'left' ? '-left-1.25' : '-right-1.25'
    )}
  />
)

type Props = {
  data: FlowNodeData
  children: ReactNode
  input?: boolean
  output?: boolean
}

export default function FlowNode({ data, children, input, output }: Props) {
  return (
    <motion.div
      variants={popIn}
      whileHover={{ y: -3, boxShadow: '0 10px 24px rgba(0,0,0,0.10)' }}
      className="absolute overflow-visible rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
      style={{ left: data.x, top: data.y, width: data.w, height: data.h }}
    >
      <div className="flex items-center gap-2.5 rounded-t-lg bg-neutral-200/80 px-4 py-2.5">
        <span className={cn('grid size-6 place-items-center rounded-md', tones[data.tone])}>
          <Icon name={data.icon} size={15} fill />
        </span>
        <span className="text-[15px] font-semibold text-neutral-800">{data.title}</span>
      </div>
      <div className="px-4 py-3 text-[13px] text-neutral-700">{children}</div>
      {input && <Port side="left" />}
      {output && <Port side="right" />}
    </motion.div>
  )
}