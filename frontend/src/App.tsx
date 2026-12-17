import AppShell from '@/components/layout/AppShell'
import FlowCanvas from '@/components/canvas/FlowCanvas'
import PublishBar from '@/components/canvas/PublishBar'
import Toolbar from '@/components/canvas/Toolbar'
import { useZoom } from '@/hooks/useZoom'

export default function App() {
  const zoom = useZoom()

  return (
    <AppShell>
      <FlowCanvas zoom={zoom.zoom} />
      <PublishBar />
      <Toolbar zoom={zoom} />
    </AppShell>
  )
}