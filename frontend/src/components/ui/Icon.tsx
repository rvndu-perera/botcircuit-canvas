// material symbol wrapper
import { cn } from '@/lib/cn'

type Props = {
  name: string
  size?: number
  fill?: boolean
  className?: string
}

export default function Icon({ name, size = 24, fill = false, className }: Props) {
  return (
    <span
      aria-hidden
      className={cn('material-symbols-rounded select-none leading-none', className)}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
      }}
    >
      {name}
    </span>
  )
}