import FlowNode from '../FlowNode'
import type { FlowNodeData } from '@/types/flow'

export default function StartNode({ data }: { data: FlowNodeData }) {
  return (
    <FlowNode data={data} output>
      <p className="leading-snug">Trigger: new WhatsApp message</p>
    </FlowNode>
  )
}