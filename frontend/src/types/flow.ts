export type Tone = 'indigo' | 'blue' | 'purple' | 'green' | 'red'
export type NodeKind = 'start' | 'ask' | 'knowledge' | 'reply' | 'condition'

export type FlowNodeData = {
  id: string
  kind: NodeKind
  title: string
  icon: string
  tone: Tone
  x: number
  y: number
  w: number
  h: number
}

export type FlowEdgeData = {
  id: string
  from: string // leaves from right side
  to: string
  toSide: 'left' | 'top'
}