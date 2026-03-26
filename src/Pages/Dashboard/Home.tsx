import {
 ArrowUpRight,
 Bell,
 BookOpenText,
 ClipboardList,
 Clock3,
 EllipsisVertical,
 Flame,
 Maximize2,
 Plus,
 Search,
 Trophy,
 ChevronDown,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useMemo } from 'react'
import Sidebar from '../../components/ui/Sidebar'
import { getStoredProfile } from '../../utils/profileStorage'

const stats = [
 {
  id: 'tasks',
  label: 'Tasks today',
  value: 0,
  icon: <ClipboardList size={13} />,
  iconClass: 'bg-[#6d28d9]',
 },
 {
  id: 'read',
  label: 'Read',
  value: 0,
  icon: <BookOpenText size={13} />,
  iconClass: 'bg-[#ec4899]',
 },
 {
  id: 'hours',
  label: 'Study hour',
  value: 0,
  icon: <Clock3 size={13} />,
  iconClass: 'bg-[#a855f7]',
 },
 {
  id: 'streak',
  label: 'streak',
  value: 0,
  icon: <Trophy size={13} />,
  iconClass: 'bg-[#f97316]',
 },
]

function Panel({
 title,
 actions,
 emptyMessage,
}: {
 title: string
 actions?: ReactNode
 emptyMessage: string
}) {
 return (
  <section className='mt-6 rounded-xl border border-[#ececf1] bg-white'>
   <div className='flex items-center justify-between border-b border-[#f0f1f4] px-4 py-3'>
    <p className='text-[13px] font-medium text-[#1e1e26]'>{title}</p>
    {actions}
   </div>
   <div className='flex h-190px items-center justify-center text-[12px] text-[#9a9aa4]'>{emptyMessage}</div>
  </section>
 )
}

export default function DashboardHome() {
 const storedProfile = useMemo(() => getStoredProfile(), [])
 const displayName = storedProfile?.fullName || 'Daisy'
 const firstName = displayName.split(' ')[0] || displayName
 const profileInitial = displayName.trim().charAt(0).toUpperCase() || 'D'

 return (
  <section className='min-h-screen bg-[#f4f4f6]'>
   <div className='flex min-h-screen'>
    <Sidebar
     variant='expanded'
     activeItem='dashboard'
     className='sticky top-0 h-screen rounded-none border-y-0 border-l-0 border-r-[#dfdfe5] bg-[#f9f9fb]'
    />

    <main className='flex-1 p-4 sm:p-6'>
     <header className='flex flex-wrap items-start justify-between gap-4'>
      <div>
       <h1 className='text-[32px] leading-tight font-semibold text-[#22222a]'>
        Good Morning, {firstName}
       </h1>
       <p className='mt-1 text-[13px] text-[#84848f]'>
        You have tasks to complete today. Let&apos;s make it productive
       </p>
      </div>

      <div className='flex items-center gap-3'>
       <button
        type='button'
        className='relative rounded-lg p-2 text-[#40404c] transition hover:bg-white'
        aria-label='Notifications'
       >
        <Bell size={16} />
        <span className='absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500' />
       </button>
       <button
        type='button'
        className='flex items-center gap-2 rounded-lg px-2 py-1 transition hover:bg-white'
        aria-label='Open profile menu'
       >
        {storedProfile?.avatarUrl ? (
         <img
          src={storedProfile.avatarUrl}
          alt={`${displayName} profile`}
          className='h-7 w-7 rounded-full border border-[#e4e4ea] object-cover'
         />
        ) : (
         <div className='flex h-7 w-7 items-center justify-center rounded-full bg-[#6d28d9] text-[11px] font-semibold text-white'>
          {profileInitial}
         </div>
        )}
        <ChevronDown size={16} color='black' />
        
       </button>
      </div>
     </header>

     <section className='mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4'>
      {stats.map((item) => (
       <article key={item.id} className='rounded-xl border border-[#ececf1] bg-white px-4 py-3'>
        <span className={`inline-flex rounded-md p-1.5 text-white ${item.iconClass}`}>{item.icon}</span>
        <p className='mt-2 text-[22px] leading-none font-semibold text-[#1f1f27]'>{item.value}</p>
        <p className='mt-2 text-[13px] text-[#6a6b77]'>{item.label}</p>
       </article>
      ))}
     </section>

     <Panel
      title='Schedule Session'
      actions={
       <div className='flex items-center gap-2 text-[#5f606a]'>
        <button type='button' className='rounded p-1 transition hover:bg-[#f5f5f8]' aria-label='Expand'>
         <ArrowUpRight size={14} />
        </button>
        <button type='button' className='rounded p-1 transition hover:bg-[#f5f5f8]' aria-label='More options'>
         <EllipsisVertical size={14} />
        </button>
        <button
         type='button'
         className='rounded-md bg-[#6d28d9] p-1.5 text-white transition hover:bg-[#5b21b6]'
         aria-label='Add schedule'
        >
         <Plus size={13} />
        </button>
       </div>
      }
      emptyMessage='No schedule added'
     />

     <Panel
      title='Tasks'
      actions={
       <div className='flex items-center gap-2'>
        <button type='button' className='rounded p-1 text-[#5f606a] transition hover:bg-[#f5f5f8]' aria-label='Search tasks'>
         <Search size={14} />
        </button>
        <button type='button' className='rounded p-1 text-[#5f606a] transition hover:bg-[#f5f5f8]' aria-label='Expand tasks'>
         <Maximize2 size={13} />
        </button>
        <button
         type='button'
         className='rounded-md bg-[#6d28d9] px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-[#5b21b6]'
        >
         New Task
        </button>
       </div>
      }
      emptyMessage='Start adding tasks'
     />

     <div className='mt-6 flex items-center gap-2 text-[12px] text-[#888995]'>
      <Flame size={13} />
      Keep the streak going.
     </div>
    </main>
   </div>
  </section>
 )
}
