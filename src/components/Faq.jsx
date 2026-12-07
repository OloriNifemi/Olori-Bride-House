import { ChevronDown } from 'lucide-react'

// Edit or add questions here. Keep answers short and plain.
const FAQS = [
  {
    q: 'What is the difference between a bridal concierge and a wedding planner?',
    a: 'A wedding planner looks after the event: the vendors, the décor and the setup. We look after you. Your schedule, your outfit changes, your essentials and any last-minute requests. We work alongside your planner and vendors, not instead of them.',
  },
  {
    q: 'What does a bridal concierge do on the wedding day?',
    a: 'We stay with you from start to finish. We manage your personal schedule, take care of last-minute requests, help with your outfit changes and look after your personal essentials, so you can enjoy every moment.',
  },
  {
    q: 'How do I book?',
    a: 'You can start with a free consultation. Pick a day and time in the booking section on this page, and we will confirm with you on WhatsApp. Or choose a package in the Pricing tab and reserve it directly.',
  },
  {
    q: 'Which package is right for me?',
    a: 'Each package in the Pricing tab says how long we are with you and who it is best for. Not sure? Book a free consultation and we will help you choose.',
  },
  {
    q: 'Do you offer anything beyond the packages?',
    a: 'Yes. Each package lists optional add-ons. Add-ons are confirmed and invoiced separately.',
  },
  {
    q: 'Do I pay on this website?',
    a: 'No. Nothing is paid on the website. We confirm your availability and send payment details on WhatsApp.',
  },
]

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-line bg-white"
    >
      <div className="mx-auto grid max-w-[1120px] gap-12 px-6 pb-24 pt-[72px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-3 text-[15px] font-medium text-rose">Questions</p>
          <h2
            id="faq-heading"
            className="text-balance text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[40px]"
          >
            Good to know,{' '}
            <span className="font-normal italic text-rose">before you book.</span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-plum-soft">
            Still wondering about something? Book a free consultation and ask us anything.
          </p>
        </div>

        <div className="divide-y divide-line-strong/60 border-y border-line-strong/60">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} className="group py-1" open={i === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-left text-[17px] font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="flex-none text-wine transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[60ch] pb-5 pr-10 text-plum-soft">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}