import { User, CalendarClock, Shirt, Zap, ShoppingBag, Heart } from 'lucide-react'

// Edit the wording here; each item is one card.
const ITEMS = [
  {
    icon: User,
    title: 'A dedicated assistant',
    text: 'One person who knows your plans, your preferences and your people, and stays by your side.',
  },
  {
    icon: CalendarClock,
    title: 'Your schedule, handled',
    text: 'We keep your timings on track so the day moves smoothly and you are never rushed.',
  },
  {
    icon: Shirt,
    title: 'Effortless outfit changes',
    text: 'Help with dressing, trains, veils and touch-ups, every time you change.',
  },
  {
    icon: Zap,
    title: 'Last-minute requests',
    text: 'Something unexpected comes up? Tell us, and consider it dealt with.',
  },
  {
    icon: ShoppingBag,
    title: 'Your essentials, looked after',
    text: 'Shoes, bag, phone, water, a quick fix. Everything you need, right when you need it.',
  },
  {
    icon: Heart,
    title: 'Calm, start to finish',
    text: 'You stay in the moment. We stay quietly in the background, taking care of the rest.',
  },
]

export default function WhatsIncluded() {
  return (
    <section
      id="whats-included"
      aria-labelledby="whats-included-heading"
      className="scroll-mt-20 border-t border-line bg-white"
    >
      <div className="mx-auto max-w-[1120px] px-6 pb-24 pt-[72px]">
        <p className="mb-3 text-[15px] font-medium text-rose">What you get</p>
        <h2
          id="whats-included-heading"
          className="max-w-[760px] text-balance text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[40px]"
        >
          Every detail looked after.{' '}
          <span className="font-normal italic text-rose">Nothing left for you to carry.</span>
        </h2>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-3xl border border-line bg-blush-50 p-7 transition-colors duration-200 hover:border-line-strong hover:bg-blush-100"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-blush-100 text-wine">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.01em]">{title}</h3>
              <p className="mt-2 text-plum-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}