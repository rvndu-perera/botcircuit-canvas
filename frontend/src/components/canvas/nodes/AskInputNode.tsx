import FlowNode from '../FlowNode'
import type { FlowNodeData } from '@/types/flow'

export default function AskInputNode({ data }: { data: FlowNodeData }) {
  return (
    <FlowNode data={data} input>
      <p className="flex items-center gap-1.5">
        Saves reply to
        <code className="rounded bg-neutral-200 px-1.5 py-0.5 font-mono text-[11px]">order_id</code>
      </p>
    </FlowNode>
  )
}