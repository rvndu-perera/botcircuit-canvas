import FlowNode from '../FlowNode'
import type { FlowNodeData } from '@/types/flow'

export default function SendReplyNode({ data }: { data: FlowNodeData }) {
  return (
    <FlowNode data={data} input>
      <p>Respond with lookup result</p>
    </FlowNode>
  )
}