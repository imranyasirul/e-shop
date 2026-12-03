import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '../../Data/ThemeConfig.js'
import { footerLinkGroups } from '../../Data/NavData.js'
import Container from '../common/Container.jsx'
import SocialLinks from '../common/SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="bg-white">
      <Container>
        <div className="flex justify-between gap-6 pb-10">
          <div className="flex w-[270px] flex-col items-start">
            <Link to="/" className="mb-8 font-heading text-[20px] font-bold text-dark">
              e-shop<span className="text-primary">.</span>
            </Link>
            <div className="flex flex-col gap-2 font-body text-[11px] text-muted">
              <a href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-2"><Phone size={12}/>{CONTACT_INFO.phone}</a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2"><Mail size={12}/>{CONTACT_INFO.email}</a>
              <span className="flex items-center gap-2"><MapPin size={12}/>{CONTACT_INFO.fullAddress}</span>
            </div>
          </div>
          {footerLinkGroups.map((group) => (
            <div key={group.title} className="flex w-[180px] flex-col items-start gap-2">
              <h3 className="mb-1 font-body text-[12px] font-bold text-dark">{group.title}</h3>
              {group.links.map(([label, to]) => (
                <Link key={label} to={to} className="font-body text-[11px] text-muted hover:text-primary">{label}</Link>
              ))}
            </div>
          ))}
          <div className="flex w-[190px] flex-col items-start">
            <h3 className="mb-3 font-body text-[12px] font-bold text-dark">Payments</h3>
            <div className="mb-7 flex items-center gap-2 font-body text-[11px] font-bold">
              <span className="italic text-brand-blue-strong">VISA</span>
              <span className="flex">
                <span className="h-3 w-3 rounded-full bg-payment-red"/>
                <span className="-ml-1 h-3 w-3 rounded-full bg-payment-orange/90"/>
              </span>
              <span className="text-dark">●Pay</span>
              <span className="italic text-payment-blue">PayPal</span>
            </div>
            <h3 className="mb-3 font-body text-[12px] font-bold text-dark">Follow Us</h3>
            <SocialLinks
              platforms={['Twitter', 'Instagram', 'Facebook']}
              size={12}
              color="muted"
              showLabels
              className="flex flex-col items-start gap-2 font-body text-[11px]"
              itemClassName="hover:text-primary"/>
          </div>
        </div>

        <div className="flex justify-between border-t border-line py-3 font-body text-[10px] text-subtle">
          <span>Copyright © 2023 E-Shop. All Rights Reserved.</span>
          <div className="flex gap-2">
            <Link to="/contact">Privacy Policy</Link>
            <span>|</span>
            <Link to="/contact">Terms &amp; Condition</Link>
            <span>|</span>
            <Link to="/">Sitemap</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
