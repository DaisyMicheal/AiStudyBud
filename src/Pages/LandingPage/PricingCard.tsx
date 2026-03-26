import { Check, Info } from 'lucide-react'

const plans = [
  {
    title: 'Starter',
    price: '$19',
    cta: 'Try for free',
    highlight: false,
    features: ['Limited AI chat', 'Basic study planner', 'Notes & summaries', 'Access on all devices'],
  },
  {
    title: 'Student Pro',
    price: '$19',
    cta: 'Start plan',
    highlight: true,
    features: ['Unlimited AI chat', 'Smart planner', 'Flashcards & quizzes', 'Priority support'],
  },
]

export default function PricingCard() {
  return (
    <section className="mt-24">
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-[#18181b]">Simple Pricing for Student</h2>
        <p className="mt-2 text-sm text-[#52525b]">Start free. Upgrade when you need more study power.</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <article key={plan.title} className="rounded-3xl border border-[#ece8fb] bg-white p-8 shadow-[0_12px_30px_rgba(63,47,136,0.08)]">
            <h3 className="text-2xl font-semibold text-[#18181b]">{plan.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#52525b]">
              Built for students who want to stay organized and improve results consistently.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <p className="text-4xl font-bold text-[#111827]">
                {plan.price}
                <span className="ml-1 text-sm font-medium text-[#71717a]">/month</span>
              </p>
              <Info size={14} className="text-[#a1a1aa]" />
            </div>

            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-[#27272a]">
                  <Check size={16} />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`mt-8 w-full rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                plan.highlight
                  ? 'border-[#5b46f5] bg-[#5b46f5] text-white hover:bg-[#4f3fdb]'
                  : 'border-[#5b46f5] text-[#1f2937] hover:bg-[#f4f0ff]'
              }`}
            >
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
