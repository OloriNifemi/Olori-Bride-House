import { User, CalendarClock, Shirt, Zap, ShoppingBag, Heart } from 'lucide-react'
import BlockOne from '../assets/BlockOne.jpg'
import BlockTwo from '../assets/BlockTwo.jpg'
import Bridal from '../assets/Bridal.jpg'

// One tile per item. Add a photo by setting `photo` (and `alt`); a tile without
// a photo shows a soft blush tile with its icon until you have one.
// `position` controls which part of the photo stays visible (object-position).
const ITEMS = [
  {
    icon: User,
    title: 'A dedicated assistant',
    text: 'One person who knows your plans and your people, and stays by your side.',
    photo: BlockOne,
    alt: 'Two assistants helping a bride lift her gown as she walks',
    position: 'object-center',
  },
  {
    icon: CalendarClock,
    title: 'Your schedule, handled',
    text: 'We keep your timings on track so the day moves smoothly.',
    photo: Bridal,
    alt: 'A bride on the phone in her beaded gown and veil, holding her bouquet',
    position: 'object-top',
  },
  {
    icon: Shirt,
    title: 'Effortless outfit changes',
    text: 'Help with dressing, trains and veils, every time you change.',
    photo: BlockTwo,
    alt: 'A bridesmaid fastening the back of a bride\u2019s ball gown',
    position: 'object-center',
  },
  {
    icon: Zap,
    title: 'Last-minute requests',
    text: 'Something unexpected comes up? Tell us, and consider it dealt with.',
    photo: BlockOne,
    alt: 'Two assistants helping a bride lift her gown as she walks',
    position: 'object-top',
  },
  {
    icon: ShoppingBag,
    title: 'Your essentials, looked after',
    text: 'Shoes, bag, phone, water. Everything you need, right when you need it.',
    photo: Bridal,
    alt: 'A bride in a beaded gown while her assistant adjusts her shoes',
    position: 'object-bottom',
  },
  {
    icon: Heart,
    title: 'Calm, start to finish',
    text: 'You stay in the moment. We stay quietly in the background.',
    photo: BlockTwo,
    alt: 'A bridesmaid helping a bride with her ball gown by a window',
    position: 'object-top',
  },
]

function Tile({ icon: Icon, title, text, photo, alt, position, tone }) {
  const hasPhoto = Boolean(photo)

  return (
    <li
      className={`group relative isolate aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-full ${
        hasPhoto ? 'bg-plum' : tone
      }`}
    >
      {hasPhoto ? (
        <>
          <img
            src={photo}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 -z-20 h-full w-full object-cover ${position} transition-transform duration-700 motion-safe:group-hover:scale-105`}
          />
          {/* Dark fade so the white text stays readable on any photo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-plum/90 via-plum/35 to-transparent"
          />
        </>
      ) : (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[22%] grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-white/70 text-wine"
        >
          <Icon size={24} strokeWidth={1.7} />
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-6 text-center sm:p-7">
        <h3
          className={`text-[20px] font-semibold tracking-[-0.01em] ${
            hasPhoto ? 'text-white' : 'text-plum'
          }`}
        >
          {title}
        </h3>
        <p
          className={`mx-auto mt-1.5 max-w-[30ch] text-[14px] leading-6 ${
            hasPhoto ? 'text-white/90' : 'text-plum-soft'
          }`}
        >
          {text}
        </p>
      </div>
    </li>
  )
}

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

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ITEMS.map((item) => (
            <Tile key={item.title} {...item} />
          ))}
        </ul>
      </div>
    </section>
  )
}