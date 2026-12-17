import { useState } from 'react'
import { motion } from 'framer-motion'
import FlowNode from '../FlowNode'
import { cn } from '@/lib/cn'
import type { FlowNodeData } from '@/types/flow'

const branches = ['is_valid', 'is_invalid']

export default function ConditionNode({ data }: { data: FlowNodeData }) {
  const [active, setActive] = useState('is_valid')

  return (
    <FlowNode data={data}>
      <div className="-mx-2 -my-1 flex flex-col gap-1">
        {branches.map((b) => (
          <button
            key={b}
            onClick={() => setActive(b)}
            className="relative rounded-md px-2 py-2 text-left font-mono text-[11px]"
          >
            {active === b && (
              <motion.span
                layoutId="branch-hl"
                className="absolute inset-0 rounded-md bg-neutral-200/70"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className={cn('relative', active === b ? 'text-red-400' : 'text-neutral-500')}>
              {b}
            </span>
          </button>
        ))}
      </div>
    </FlowNode>
  )
}