import { Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT_INFO } from '../../../Data/ThemeConfig.js'

export default function ContactInfoCard() {
  return (
    <aside className="w-full min-w-0 shrink-0 surface-card p-6 sm:p-8 min-[1320px]:w-[480px] min-[1320px]:p-11">
      <h2 className="mb-3 font-heading text-[22px] font-bold text-dark">Let’s Keep in Touch!</h2>
      <p className="mb-8 font-body text-[14px] leading-[1.65] text-muted">We would love to hear from you. Contact us for any inquiries you might have for us.</p>

      <div className="mb-9 flex flex-col gap-4 font-body text-[13px] font-bold text-dark">
        <a href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '')}`} className="flex min-w-0 items-start hover:text-primary">
          <Phone size={16} className="mr-3 shrink-0"/>
          {CONTACT_INFO.phone}
        </a>
        <a href={`mailto:${CONTACT_INFO.email}`} className="flex min-w-0 items-start break-all hover:text-primary">
          <Mail size={16} className="mr-3 shrink-0"/>
          {CONTACT_INFO.email}
        </a>
        <a href={CONTACT_INFO.mapUrl} target="_blank" rel="noreferrer" className="flex min-w-0 items-start hover:text-primary">
          <MapPin size={16} className="mr-3 shrink-0"/>
          {CONTACT_INFO.fullAddress}
        </a>
      </div>

      <h3 className="mb-5 inline-block border-b-2 border-primary pb-2 font-heading text-[16px] font-bold text-dark">Opening Hours</h3>
      <div className="flex flex-col gap-2.5 font-body text-[12px]">
        {CONTACT_INFO.hours.map((hours) => (
          <div key={hours.days} className="flex flex-wrap items-center gap-3">
            <span className="w-[85px] font-bold text-dark">{hours.days}</span>
            <span className="text-muted">{hours.time}</span>
          </div>
        ))}
      </div>
    </aside>
  )
}
