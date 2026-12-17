// SVG bezier paths (animated)
import { motion } from 'framer-motion'
import { edges, nodes, SCENE_H, SCENE_W } from '@/data/flow'
import { edgePath, inPoint, outPoint } from '@/lib/bezier'

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

export default function FlowEdges() {
  return (
    <svg
      className="pointer-events-none absolute inset-0"
      width={SCENE_W}
      height={SCENE_H}
      viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M1 1 L9 5 L1 9" fill="none" stroke="#8a8a8a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {edges.map((e, i) => {
        const a = outPoint(byId[e.from])
        const b = inPoint(byId[e.to], e.toSide)
        return (
          <motion.path
            key={e.id}
            d={edgePath(a, b, e.toSide)}
            fill="none"
            stroke="#8a8a8a"
            strokeWidth={1.5}
            markerEnd="url(#arrow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 + i * 0.12, ease: 'easeInOut' }}
          />
        )
      })}
    </svg>
  )
}