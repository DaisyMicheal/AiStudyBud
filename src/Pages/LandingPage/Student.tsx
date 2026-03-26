import { Brain, CalendarDays, Clock, Grid2x2 } from 'lucide-react'
import { AiChat, Anime, Calender, Conversation, Design, Note } from '../../assets/images'

const featureRows = [
  {
    title: 'Smart Study Planner',
    description: 'Plan your week, break down tasks, and stay on track before exams.',
    points: ['Weekly study schedule', 'Priority task lists', 'Visual progress tracking'],
    imageA: Design,
    imageB: Calender,
    button: 'Plan your week',
  },
  {
    title: 'AI Chat Tutor',
    description: 'Ask anything and get clear explanations, examples, and quick revision help.',
    points: ['Explain hard concepts', 'Practice by topic', 'Personalized guidance'],
    imageA: AiChat,
    imageB: Conversation,
    button: 'Try AI tutor',
  },
  {
    title: 'Note & Summaries',
    description: 'Turn long notes into key points, flashcards, and quick summaries.',
    points: ['Upload notes', 'Generate summaries', 'Create flashcards'],
    imageA: Note,
    imageB: Anime,
    button: 'Try summaries',
  },
]

const loveItems = [
  {
    icon: Brain,
    title: 'Study less, understand more',
    body: 'Clear explanations that simplify complex topics.',
  },
  {
    icon: CalendarDays,
    title: 'Never miss a study goal',
    body: 'Schedules and reminders keep you consistent.',
  },
  {
    icon: Grid2x2,
    title: 'Everything in one workspace',
    body: 'Planner, notes, AI help and revision in one place.',
  },
  {
    icon: Clock,
    title: 'Learn anytime',
    body: 'Access your materials and tools across devices.',
  },
]

function FeatureRow({
  row,
  reverse,
}: {
  row: (typeof featureRows)[number]
  reverse?: boolean
}) {
  return (
    <article className={`mt-16 grid items-center gap-10 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative">
        <div className="pointer-events-none absolute -left-4 -top-4 h-56 w-[92%] rotate-[5deg] rounded-xl bg-linear-to-r from-[#f4f0ff] via-white to-[#f4f0ff]" />
        <img src={row.imageA} alt={row.title} className="relative z-20 w-full rounded-2xl border border-[#ece8fb] shadow-xl" />
        <img
          src={row.imageB}
          alt=""
          className="absolute -bottom-8 right-0 z-10 hidden w-2/3 rounded-xl border border-[#ece8fb] shadow-lg sm:block"
        />
      </div>

      <div>
        <h3 className="text-3xl font-semibold text-[#18181b]">{row.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[#52525b]">{row.description}</p>
        <ul className="mt-4 space-y-2 text-sm text-[#27272a]">
          {row.points.map((point) => (
            <li key={point}>• {point}</li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-6 rounded-lg bg-[#5b46f5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4f3fdb]"
        >
          {row.button}
        </button>
      </div>
    </article>
  )
}

export default function Student() {
  return (
    <section className="mt-24">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <h2 className="text-4xl font-semibold leading-tight text-[#18181b]">Everything you need to study smarter</h2>
        <p className="text-sm leading-7 text-[#52525b]">
          Build better study habits with planning tools, AI tutoring, and fast revision workflows in
          one platform.
        </p>
      </div>

      {featureRows.map((row, index) => (
        <FeatureRow key={row.title} row={row} reverse={index % 2 === 1} />
      ))}

      <div className="mt-24 grid gap-6 lg:grid-cols-2">
        <h2 className="text-4xl font-semibold text-[#18181b]">Why Student Love It.</h2>
        <p className="text-sm leading-7 text-[#52525b]">
          The product is designed to help students stay focused, reduce stress, and consistently
          make progress.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {loveItems.map(({ icon: Icon, title, body }) => (
          <article key={title} className="rounded-2xl border border-[#ece8fb] bg-white p-5 shadow-sm">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#ece8ff] text-[#5b46f5]">
              <Icon size={18} />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-[#18181b]">{title}</h3>
            <p className="mt-2 text-sm text-[#52525b]">{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
