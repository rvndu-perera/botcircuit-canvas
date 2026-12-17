import FlowNode from '../FlowNode'
import type { FlowNodeData } from '@/types/flow'

export default function KnowledgeNode({ data }: { data: FlowNodeData }) {
  return (
    <FlowNode data={data} input>
      <p>Search order DB &amp; documents</p>
    </FlowNode>
  )
}