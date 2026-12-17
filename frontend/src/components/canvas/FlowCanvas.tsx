// dotted bg, holds node, 
import type { ComponentType } from 'react'
import { motion } from 'framer-motion'
import { nodes, SCENE_H, SCENE_W } from '@/data/flow'
import { stagger } from '@/lib/motion'
import type { FlowNodeData, NodeKind } from '@/types/flow'
import FlowEdges from './FlowEdges'
import StartNode from './nodes/StartNode'
import AskInputNode from './nodes/AskInputNode'
import KnowledgeNode from './nodes/KnowledgeNode'
import SendReplyNode from './nodes/SendReplyNode'
import ConditionNode from './nodes/ConditionNode'

const registry: Record<NodeKind, ComponentType<{ data: FlowNodeData }>> = {
  start: StartNode,
  ask: AskInputNode,
  knowledge: KnowledgeNode,
  reply: SendReplyNode,
  condition: ConditionNode,
}

export default function FlowCanvas({ zoom = 1 }: { zoom?: number }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: 'radial-gradient(#cfcfcf 1.5px, transparent 1.5px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: SCENE_W, height: SCENE_H, transform: `scale(${zoom})` }}
      >
        <FlowEdges />
        <motion.div variants={stagger(0.12)} initial="hidden" animate="show" className="absolute inset-0">
          {nodes.map((n) => {
            const Node = registry[n.kind]
            return <Node key={n.id} data={n} />
          })}
        </motion.div>
      </div>
    </div>
  )
}