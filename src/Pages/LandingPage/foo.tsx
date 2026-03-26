import { MessageCircleMore } from 'lucide-react'
import { Design } from '../../assets/images'

const features = ['AI chat tutor', 'Study planner', 'Progress tracker', 'Notes & summaries']

export default function Foo() {
  return (
    <section className="mt-24 overflow-hidden rounded-3xl bg-linear-to-r from-[#f5f2ff] to-[#f1effa] px-6 py-10 sm:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr_auto]">
        <div>
          <h2 className="text-3xl font-semibold text-[#18181b]">Everything you need to study, in one place</h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#52525b]">
            Chat, plan, and organize your studies with one simple and focused tool.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-[#5b46f5] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4f3fdb]"
          >
            View demo
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {features.map((label) => (
            <div key={label} className="flex items-center gap-2 rounded-xl bg-white/70 px-4 py-2.5 text-sm font-medium text-[#27272a]">
              <MessageCircleMore size={14} className="text-[#5b46f5]" />
              {label}
            </div>
          ))}
        </div>

        <img src={Design} alt="Dashboard" className="hidden w-52 rotate-6 rounded-2xl border border-[#ece8fb] shadow-xl lg:block" />
      </div>
    </section>
  )
}
