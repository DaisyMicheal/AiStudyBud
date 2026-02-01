import type { ReactNode } from 'react'
type ContainerProps = {
  children: ReactNode
}

function Container({ children }: ContainerProps) {
  return (
    <div className=' min-h-screen bg-[#F9FAFB]'>
      <div className='mx-auto max-w-7xl px-6'>{children}</div>
    </div>
  )
}
export default Container
