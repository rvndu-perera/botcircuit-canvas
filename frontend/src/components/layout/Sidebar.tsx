// nav list + read docs + profile
import { useState } from 'react'
import { motion } from 'framer-motion'
import { navItems } from '@/data/navItems'
import { slideRight, stagger } from '@/lib/motion'
import SidebarItem from './SidebarItem'
import UserCard from './UserCard'

export default function Sidebar() {
  const [active, setActive] = useState('Agent Flows')

  return (
    <motion.aside
      variants={slideRight}
      initial="hidden"
      animate="show"
      className="flex w-52 min-h-0 shrink-0 flex-col overflow-hidden rounded-2xl bg-white p-3 shadow-sm sm:w-56 sm:rounded-3xl sm:p-4 xl:w-60"
    >
      <motion.nav
        variants={stagger()}
        initial="hidden"
        animate="show"
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pt-1"
      >
        {navItems.map((item) => (
          <SidebarItem
            key={item.label}
            {...item}
            active={active === item.label}
            onClick={() => setActive(item.label)}
          />
        ))}
      </motion.nav>

      <div className="mt-4 flex shrink-0 flex-col gap-2">
        <SidebarItem label="Read Docs" icon="book_2" />
        <UserCard />
      </div>
    </motion.aside>
  )
}