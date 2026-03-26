import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <nav className="mx-auto w-full max-w-6xl rounded-xl border border-[#eceaf7] bg-white/95 px-4 py-3 shadow-[0_2px_10px_rgba(38,30,112,0.08)] backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center text-lg font-semibold text-[#111111]">
          <span>Study</span>
          <span className="text-[#6b2bd9]">Bud</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-[#3f3f46] lg:flex">
          <Link to="/" className="transition hover:text-[#6b2bd9]">Product</Link>
          <Link to="/" className="transition hover:text-[#6b2bd9]">Ai chat</Link>
          <Link to="/" className="flex items-center gap-1 transition hover:text-[#6b2bd9]">
            <span>Resources</span>
            <ChevronDown size={14} />
          </Link>
          <Link to="/" className="flex items-center gap-1 transition hover:text-[#6b2bd9]">
            <span>Study tools</span>
            <ChevronDown size={14} />
          </Link>
          <Link to="/" className="flex items-center gap-1 transition hover:text-[#6b2bd9]">
            <span>Planner</span>
            <ChevronDown size={14} />
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            to="/login"
            className="hidden text-sm font-medium text-[#27272a] transition hover:text-[#6b2bd9] sm:inline"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-full bg-[#6b2bd9] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5b21b6] sm:px-5 sm:text-sm"
          >
            Sign up free
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Nav
