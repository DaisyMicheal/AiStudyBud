import { Conversation, File, Progress } from '../../assets/images'

const steps = [
  {
    title: 'Add Your Study Material',
    description: 'Upload notes, choose subjects, or paste questions to get started quickly.',
    image: File,
  },
  {
    title: 'Study With AI',
    description: 'Ask questions, summarize notes, and generate quizzes with your AI tutor.',
    image: Conversation,
  },
  {
    title: 'Track Progress',
    description: 'Stay organized with goals, planner reminders, and progress snapshots.',
    image: Progress,
  },
]

export default function Cards() {
  return (
    <section className="mt-20">
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-[#18181b]">How it Work?</h2>
        <p className="mt-2 text-sm text-[#52525b]">
          Easy AI learning workflow from upload to practice and progress tracking.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.title}
            className="overflow-hidden rounded-3xl border border-[#e8e5f4] bg-white shadow-[0_12px_30px_rgba(63,47,136,0.08)]"
          >
            <div className="bg-linear-to-b from-[#ede7ff] to-white p-5">
              <div className="rounded-2xl border border-[#ece8fb] bg-white p-2 shadow-sm">
                <img src={step.image} alt={step.title} className="h-44 w-full rounded-xl object-cover" />
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-semibold text-[#18181b]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#52525b]">{step.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
