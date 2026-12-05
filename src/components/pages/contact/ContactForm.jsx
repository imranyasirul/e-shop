import { useState } from 'react'
import Input from '../../common/Input.jsx'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')

  const updateField = (setter) => (event) => {
    setter(event.target.value)
    setSent(false)
    setFormError('')
  }

  const submitMessage = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please complete the required fields before submitting.')
      setSent(false)
      return
    }

    setFormError('')
    setSent(true)
  }

  return (
    <section className="w-full min-w-0 min-[1320px]:w-[740px] min-[1320px]:shrink-0">
      <h1 className="mb-2 font-heading text-[34px] font-bold text-dark">Contact Us</h1>
      <p className="mb-8 font-body text-[14px] text-muted">Have any questions for us? Don’t hesitate to contact us.</p>

      <form onSubmit={submitMessage} className="flex flex-col gap-6 font-body">
        <Input id="contact-name" label="Name" required type="text" autoComplete="name" value={name} onChange={updateField(setName)} placeholder="Amelia Robert Watson"/>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 min-[1320px]:flex min-[1320px]:justify-between">
          <Input id="contact-phone" label="Phone Number" type="tel" autoComplete="tel" value={phone} onChange={updateField(setPhone)} placeholder="+123 456 7890" className="w-full min-[1320px]:w-[270px]"/>
          <Input id="contact-email" label="Email Address" required type="email" autoComplete="email" value={email} onChange={updateField(setEmail)} placeholder="amelia.watson@eshop.com" className="w-full min-[1320px]:w-[446px]"/>
        </div>

        <Input id="contact-message" label="Message" required as="textarea" value={message} onChange={updateField(setMessage)} placeholder="Enter your message ..." inputClassName="h-[170px] resize-none"/>

        {formError && <p role="alert" className="text-[13px] text-error-dark">{formError}</p>}
        {sent && <p role="status" className="rounded-[8px] border border-success-border bg-success-soft px-4 py-3 text-[13px] font-semibold text-success-dark">Thank you! Your message has been sent to E-Shop Support.</p>}
        <button type="submit" className="mt-1 w-fit cursor-pointer rounded-[8px] bg-primary px-10 py-3.5 text-[14px] font-semibold text-white transition hover:bg-primary-hover">Submit</button>
      </form>
    </section>
  )
}
