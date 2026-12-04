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
      <section className="mb-12 flex h-[316px] overflow-hidden surface-card">
        <div className="flex w-[420px] flex-col items-start justify-center px-14">
          <h2 className="mb-3 font-heading text-[24px] font-bold text-dark">Get Our Updates</h2>
          <p className="mb-5 font-body text-[13px] leading-[1.5] text-muted">Browse our wide selection of electronics and find the perfect promo for you from our newsletter.</p>
          <form onSubmit={submitNewsletter} className="flex w-full flex-col items-start gap-2">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setSubmitted(false) }}
              placeholder="Enter your email address ..."
              required
              className="h-[44px] w-full rounded-[6px] border border-line-strong bg-white px-3 font-body text-[12px] text-dark outline-none focus:border-primary"
            />
            <button type="submit" className="rounded-[8px] bg-primary px-6 py-3 font-body text-[13px] font-semibold text-white hover:bg-primary-hover">
              Subscribe
            </button>
            {submitted && <span role="status" className="font-body text-[12px] text-muted">Thanks for your interest!</span>}
          </form>
        </div>
        <PlaceholderBox className="w-[calc(100%-420px)]"/>
      </section>
    </SectionWrapper>
  )
}
