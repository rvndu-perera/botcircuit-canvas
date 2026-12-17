import Icon from '@/components/ui/Icon'
import type { ZoomApi } from '@/hooks/useZoom'

export default function ZoomControls({ zoom }: { zoom: ZoomApi }) {
  return (
    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-sm">
      <button
        onClick={zoom.zoomIn}
        disabled={!zoom.canIn}
        className="grid place-items-center text-neutral-800 transition-opacity hover:opacity-60 disabled:opacity-30"
        aria-label="Zoom in"
      >
        <Icon name="add" size={20} />
      </button>

      <button
        onClick={zoom.reset}
        className="w-10 text-center text-sm font-medium text-neutral-800 tabular-nums"
        title="Reset zoom"
      >
        {zoom.percent}%
      </button>

      <button
        onClick={zoom.zoomOut}
        disabled={!zoom.canOut}
        className="grid place-items-center text-neutral-800 transition-opacity hover:opacity-60 disabled:opacity-30"
        aria-label="Zoom out"
      >
        <Icon name="remove" size={20} />
      </button>
    </div>
  )
}