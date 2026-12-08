import Icon from '@/components/ui/Icon'
import avatar from '@/assets/ai-head.png'

export default function UserCard() {
  return (
    <div className="flex min-w-0 items-center gap-2 border-t border-neutral-200 px-1 pt-3 sm:gap-3 sm:px-2">
      <img src={avatar} alt="Ravindu Perera" className="size-12 shrink-0 rounded-full object-contain" />
      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-sm font-bold text-brand">Ravindu</p>
        <p className="truncate text-sm text-neutral-500">Perera</p>
      </div>
      <button
        aria-label="User menu"
        className="grid size-8 shrink-0 place-items-center rounded-full text-neutral-600 hover:bg-neutral-100"
      >
        <Icon name="more_vert" size={20} />
      </button>
    </div>
  )
}