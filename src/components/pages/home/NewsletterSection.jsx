import { useState } from 'react'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submitNewsletter = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setEmail('')
  }

  return (
    <SectionWrapper as="div" padding="">
      <section className="mb-12 flex flex-col overflow-hidden surface-card sm:h-[316px] sm:flex-row">
        <div className="flex w-full flex-col items-start justify-center px-6 py-8 sm:w-[420px] sm:px-8 sm:py-10 lg:px-14">
          <h2 className="mb-3 font-heading text-[24px] font-bold text-dark">Get Our Updates</h2>
          <p className="mb-5 font-body text-[13px] leading-[1.5] text-muted">Browse our wide selection of electronics and find the perfect promo for you from our newsletter.</p>
          <form onSubmit={submitNewsletter} className="flex w-full max-w-[460px] flex-col items-stretch gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setSubmitted(false) }}
              placeholder="Enter your email address ..."
              required
              className="h-[44px] min-w-0 w-full rounded-[6px] border border-line-strong bg-white px-3 font-body text-[12px] text-dark outline-none focus:border-primary sm:w-[calc(100%-128px)]"
            />
            <button type="submit" className="rounded-[8px] bg-primary px-6 py-3 font-body text-[13px] font-semibold text-white hover:bg-primary-hover sm:shrink-0">
              Subscribe
            </button>
            {submitted && <span role="status" className="font-body text-[12px] text-muted">Thanks for your interest!</span>}
          </form>
        </div>
        <PlaceholderBox className="h-[180px] w-full sm:h-auto sm:w-[calc(100%-420px)]"/>
      </section>
    </SectionWrapper>
  )
}
