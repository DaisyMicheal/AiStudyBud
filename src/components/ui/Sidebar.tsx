import {
 BotMessageSquare,
 BriefcaseBusiness,
 CalendarDays,
 ChevronDown,
 ChevronUp,
 LayoutDashboard,
 Moon,
 Settings,
 Sun,
} from 'lucide-react'
import type { ReactNode } from 'react'

export type SidebarItemKey =
 | 'dashboard'
 | 'ai-chat'
 | 'schedules'
 | 'workshop'
 | 'tasks'
 | 'note-planner'
 | 'settings'

export type SidebarVariant =
 | 'expanded'
 | 'collapsed'
 | 'collapsedFlyout'
 | 'expandedSubmenu'
 | 'collapsedTooltip'

type SidebarProps = {
 variant?: SidebarVariant
 activeItem?: SidebarItemKey
 className?: string
}

type NavItem = {
 key: SidebarItemKey
 label: string
 icon: ReactNode
 children?: Array<{ key: SidebarItemKey; label: string }>
}

const MAIN_ITEMS: NavItem[] = [
 {
  key: 'dashboard',
  label: 'Dashboard',
  icon: <LayoutDashboard size={14} />,
 },
 {
  key: 'ai-chat',
  label: 'Ai chat',
  icon: <BotMessageSquare size={14} />,
 },
 {
  key: 'schedules',
  label: 'Schedules',
  icon: <CalendarDays size={14} />,
 },
 {
  key: 'workshop',
  label: 'Workshop',
  icon: <BriefcaseBusiness size={14} />,
  children: [
   { key: 'tasks', label: 'Tasks' },
   { key: 'note-planner', label: 'Note planner' },
  ],
 },
]

const SETTINGS_ITEM: NavItem = {
 key: 'settings',
 label: 'Settings',
 icon: <Settings size={14} />,
}

const DEFAULT_ACTIVE_BY_VARIANT: Record<SidebarVariant, SidebarItemKey | undefined> = {
 expanded: undefined,
 collapsed: undefined,
 collapsedFlyout: 'workshop',
 expandedSubmenu: 'note-planner',
 collapsedTooltip: 'dashboard',
}

function Sidebar({
 variant = 'expanded',
 activeItem: controlledActiveItem,
 className = '',
}: SidebarProps) {
 const activeItem = controlledActiveItem ?? DEFAULT_ACTIVE_BY_VARIANT[variant]
 const isExpanded = variant === 'expanded' || variant === 'expandedSubmenu'
 const showExpandedSubmenu = variant === 'expandedSubmenu'
 const showFlyout = variant === 'collapsedFlyout'
 const showTooltip = variant === 'collapsedTooltip'
 const workshopOpened =
  showExpandedSubmenu || variant === 'collapsedFlyout' || activeItem === 'note-planner'

 const widthClass = isExpanded ? 'w-[250px]' : 'w-[66px]'

 const isParentActive = (item: NavItem) => {
  if (!item.children) return activeItem === item.key
  return item.children.some((child) => child.key === activeItem) || activeItem === item.key
 }

 return (
  <aside
   className={`relative flex h-[560px] ${widthClass} flex-col rounded-[14px] border border-[#d9d9de] bg-white ${className}`}
  >
   <div className='flex h-[52px] items-center border-b border-[#ececf1] px-4'>
    <div className='h-5 w-5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#c4b5fd_0,#8b5cf6_50%,#6d28d9_100%)]' />
    {isExpanded ? (
     <p className='ml-2 text-[14px] font-semibold text-[#101018]'>
      Study<span className='text-[#6d28d9]'>Bud</span>
     </p>
    ) : null}

    <button
     type='button'
     className='absolute -right-2 top-[28px] z-30 rounded-md border border-[#d6d6dc] bg-white p-0.5 text-[#6d6d77]'
     aria-label='Collapse sidebar'
    >
     <ChevronDown size={10} className='rotate-90' />
    </button>
   </div>

   <div className='px-3 pt-4'>
    <p className={`${isExpanded ? 'px-1' : 'text-center'} text-[9px] font-semibold tracking-[0.12em] text-[#9a9aa3]`}>
     MAIN
    </p>

    <nav className='mt-2 space-y-1'>
     {MAIN_ITEMS.map((item) => {
      const parentActive = isParentActive(item)
      const shouldShowChildren = isExpanded && item.key === 'workshop' && workshopOpened

      return (
       <div key={item.key} className='relative'>
        <button
         type='button'
         className={`group relative flex w-full items-center rounded-md text-[12px] transition ${
          isExpanded
           ? `px-2.5 py-2 ${parentActive ? 'bg-[#f2ebff] text-[#6d28d9]' : 'text-[#3f3f46] hover:bg-[#f8f8fb]'}`
           : `justify-center py-2 ${parentActive ? 'text-[#6d28d9]' : 'text-[#5f606b]'}`
         }`}
        >
         <span className='shrink-0'>{item.icon}</span>
         {isExpanded ? <span className='ml-2'>{item.label}</span> : null}

         {isExpanded && item.children ? (
          <span className='ml-auto text-[#8e8e99]'>
           {workshopOpened ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </span>
         ) : null}

         {!isExpanded && showTooltip && activeItem === item.key ? (
          <span className='pointer-events-none absolute left-[38px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[4px] bg-[#6d28d9] px-3 py-1 text-[11px] font-medium text-white shadow-[0_8px_14px_rgba(108,40,217,0.3)]'>
           {item.label}
          </span>
         ) : null}
        </button>

        {shouldShowChildren ? (
         <div className='ml-5 mt-1 space-y-1 border-l border-[#ececf1] pl-3'>
          {item.children?.map((child) => (
           <button
            key={child.key}
            type='button'
            className={`w-full rounded-md px-2 py-1.5 text-left text-[11px] transition ${
             activeItem === child.key
              ? 'bg-[#f2ebff] font-medium text-[#6d28d9]'
              : 'text-[#666775] hover:bg-[#f8f8fb]'
            }`}
           >
            {child.label}
           </button>
          ))}
         </div>
        ) : null}

        {!isExpanded && showFlyout && item.key === 'workshop' && workshopOpened ? (
         <div className='pointer-events-none absolute left-[42px] top-[8px] w-[130px] rounded-[10px] border border-[#e5e5ee] bg-white p-2 shadow-[0_18px_35px_rgba(45,45,70,0.2)]'>
          {item.children?.map((child) => (
           <p
            key={child.key}
            className={`rounded px-2 py-1 text-[11px] ${
             activeItem === child.key ? 'bg-[#f2ebff] font-medium text-[#6d28d9]' : 'text-[#61626f]'
            }`}
           >
            {child.label}
           </p>
          ))}
         </div>
        ) : null}
       </div>
      )
     })}
    </nav>
   </div>

   <div className='mt-auto border-t border-[#ececf1] px-3 py-4'>
    <p className={`${isExpanded ? 'px-1' : 'text-center'} text-[9px] font-semibold tracking-[0.12em] text-[#9a9aa3]`}>
     SETTINGS
    </p>

   <button
     type='button'
     className={`relative mt-2 flex w-full items-center rounded-md text-[12px] transition ${
      isExpanded
       ? `${activeItem === 'settings' ? 'bg-[#f2ebff] text-[#6d28d9]' : 'text-[#3f3f46] hover:bg-[#f8f8fb]'} px-2.5 py-2`
       : `justify-center py-2 ${activeItem === 'settings' ? 'text-[#6d28d9]' : 'text-[#5f606b]'}`
     }`}
    >
     {SETTINGS_ITEM.icon}
     {isExpanded ? <span className='ml-2'>{SETTINGS_ITEM.label}</span> : null}
     {!isExpanded && showTooltip && activeItem === 'settings' ? (
      <span className='pointer-events-none absolute left-[38px] whitespace-nowrap rounded-[4px] bg-[#6d28d9] px-3 py-1 text-[11px] font-medium text-white shadow-[0_8px_14px_rgba(108,40,217,0.3)]'>
       Settings
      </span>
     ) : null}
    </button>
   </div>

  {isExpanded ? (
    <div className='border-t border-[#ececf1] px-3 py-3'>
     <div className='grid grid-cols-2 gap-2 rounded-md bg-[#f6f6f8] p-1'>
      <button
       type='button'
       className='flex items-center justify-center gap-1 rounded bg-white py-1.5 text-[11px] font-medium text-[#33343f]'
      >
       <Sun size={12} />
       Light
      </button>
      <button type='button' className='flex items-center justify-center gap-1 py-1.5 text-[11px] text-[#6a6b75]'>
       <Moon size={12} />
       Dark
      </button>
     </div>
    </div>
  ) : (
    <div className='border-t border-[#ececf1] px-3 py-3'>
     <button
      type='button'
      className='mx-auto block h-5 w-5 rounded-full border border-[#d7d7dc] bg-[#f5f5f8]'
      aria-label='Theme switcher'
     />
    </div>
   )}
  </aside>
 )
}

export default Sidebar
