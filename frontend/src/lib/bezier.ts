// edge part calculator.
import type { FlowNodeData } from '@/types/flow'

export type Pt = { x: number; y: number }

export const outPoint = (n: FlowNodeData): Pt => ({ x: n.x + n.w, y: n.y + n.h / 2 })

export const inPoint = (n: FlowNodeData, side: 'left' | 'top'): Pt =>
  side === 'left' ? { x: n.x, y: n.y + n.h / 2 } : { x: n.x + n.w / 2, y: n.y }

export function edgePath(a: Pt, b: Pt, side: 'left' | 'top') {
  if (side === 'top') {
    const dy = Math.max(120, (b.y - a.y) * 0.6)
    return `M${a.x} ${a.y} C${a.x + 90} ${a.y} ${b.x} ${b.y - dy} ${b.x} ${b.y}`
  }
  const dx = Math.max(80, (b.x - a.x) * 0.5)
  return `M${a.x} ${a.y} C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}`
}