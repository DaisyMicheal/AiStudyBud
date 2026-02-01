import { Link } from 'react-router-dom'

import Button from '../ui/Button'
import { ChevronDown } from 'lucide-react'

function Nav() {
  return (
    <nav className=' shadow-sm shadow-[#6561A7]/20  bg-white rounded-lg ' style={{ height: 60 }}>



      <div className='  px-6 flex items-center justify-between h-16'>
        <Link to='/' className='flex items-center'>
          {/* <img src={logo} alt='Logo' className='h-10 w-auto' /> */}
          <span className=' text-xl font-semibold '>
            Voxa
            <span className='text-primary font-bold '>Pay</span>
          </span>
        </Link>
        <div className='flex  justify-center  items-center text-center gap-6'>
          <Link to='/' className="text-sm font-medium hover:text-primary transition">Product </Link>
          <Link to='/' className="text-sm font-medium hover:text-primary transition">Ai chat </Link>
          <Link
            to="/about"
            className="flex items-center gap-1 text-sm font-medium hover:text-primary transition"
          >
            <span>Resources</span>
            <ChevronDown size={14} />
          </Link>
          <Link
            to="/about"
            className="flex items-center gap-1 text-sm font-medium hover:text-primary transition"
          >
            <span>Study tool</span>
            <ChevronDown size={14} />
          </Link>


          <Link to='contact' className=" text-sm font-medium hover:text-primary transition">Planner</Link>
        </div>
        <div className='flex flex-row justify-between gap-5'>
          <Button variant='ghost'>Log in</Button>
          <Button>Sign up free</Button>
        </div>
      </div>

    </nav>
  )
}

export default Nav
