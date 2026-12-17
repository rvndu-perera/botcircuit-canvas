// node positions + edge connection.
import type { FlowEdgeData, FlowNodeData } from '@/types/flow'

export const SCENE_W = 1500
export const SCENE_H = 895

export const nodes: FlowNodeData[] = [
  { id: 'start', kind: 'start', title: 'Start', icon: 'play_arrow', tone: 'indigo', x: 241, y: 283, w: 230, h: 125 },
  { id: 'ask', kind: 'ask', title: 'Ask order ID', icon: 'chat_bubble', tone: 'blue', x: 897, y: 78, w: 220, h: 102 },
  { id: 'kb', kind: 'knowledge', title: 'Query Knowledge Base', icon: 'search', tone: 'purple', x: 897, y: 292, w: 240, h: 97 },
  { id: 'reply', kind: 'reply', title: 'Send Reply', icon: 'send', tone: 'green', x: 897, y: 489, w: 220, h: 97 },
  { id: 'cond', kind: 'condition', title: 'Order found?', icon: 'call_split', tone: 'red', x: 450, y: 598, w: 220, h: 140 },
]

export const edges: FlowEdgeData[] = [
  { id: 'e1', from: 'start', to: 'ask', toSide: 'left' },
  { id: 'e2', from: 'start', to: 'kb', toSide: 'left' },
  { id: 'e3', from: 'start', to: 'reply', toSide: 'left' },
  { id: 'e4', from: 'start', to: 'cond', toSide: 'top' },
]