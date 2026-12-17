import { useCallback, useState } from 'react'

const MIN = 0.5
const MAX = 1.5
const STEP = 0.1

const clamp = (v: number) => Math.min(MAX, Math.max(MIN, Math.round(v * 10) / 10))

export function useZoom(initial = 1) {
  const [zoom, setZoom] = useState(initial)

  const zoomIn = useCallback(() => setZoom((z) => clamp(z + STEP)), [])
  const zoomOut = useCallback(() => setZoom((z) => clamp(z - STEP)), [])
  const reset = useCallback(() => setZoom(1), [])

  return { zoom, percent: Math.round(zoom * 100), zoomIn, zoomOut, reset, canIn: zoom < MAX, canOut: zoom > MIN }
}

export type ZoomApi = ReturnType<typeof useZoom>