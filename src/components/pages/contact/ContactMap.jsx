import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { CONTACT_INFO } from '../../../Data/ThemeConfig.js'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'
import SectionWrapper from '../../common/SectionWrapper.jsx'

export default function ContactMap() {
  const [zoomLevel, setZoomLevel] = useState(1)
  const zoomIn = () => setZoomLevel((current) => Math.min(1.5, Number((current + 0.1).toFixed(1))))
  const zoomOut = () => setZoomLevel((current) => Math.max(0.7, Number((current - 0.1).toFixed(1))))

  return (
    <SectionWrapper className="bg-white" padding="pt-10 pb-8">
        <PlaceholderBox ariaHidden={false} role="region" aria-label="Interactive map to the E-Shop headquarter" className="relative h-[340px] w-full overflow-hidden rounded-[16px] sm:h-[420px] lg:h-[460px]">
          <section className="absolute top-4 left-4 z-10 flex w-[calc(100%-32px)] items-center justify-between gap-3 rounded-[12px] bg-white p-4 shadow-md sm:top-6 sm:left-6 sm:w-[355px] sm:gap-4 sm:p-5">
            <div className="flex min-w-0 w-[calc(100%-80px)] flex-col items-start sm:w-[calc(100%-116px)]">
              <h2 className="mb-1.5 font-heading text-[15px] font-bold text-dark">E-Shop Headquarter</h2>
              <p className="mb-3 font-body text-[12px] leading-[1.5] text-muted">{CONTACT_INFO.headquartersAddress}</p>
              <a href={CONTACT_INFO.headquartersMapUrl} target="_blank" rel="noreferrer" className="font-body text-[11px] font-medium text-primary hover:underline">
                View on Google Maps
              </a>
            </div>
            <PlaceholderBox className="h-[72px] w-[68px] shrink-0 rounded-[8px] sm:h-[96px] sm:w-[100px]"/>
          </section>

          <div
            aria-label={`Map zoom level ${Math.round(zoomLevel * 100)} percent`}
            className="absolute top-[56%] left-[58%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300"
            style={{ transform: `scale(${zoomLevel})` }}>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 animate-pulse">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/30">
                <div className="h-3.5 w-3.5 rounded-full bg-primary"/>
              </div>
            </div>
          </div>

          <div className="absolute right-6 bottom-6 z-10 flex w-[46px] flex-col divide-y divide-line overflow-hidden rounded-[8px] bg-white shadow-md">
            <button type="button" aria-label="Zoom in map" disabled={zoomLevel>= 1.5} onClick={zoomIn} className="flex h-[46px] cursor-pointer items-center justify-center text-dark transition hover:text-primary disabled:cursor-not-allowed disabled:text-subtle">
              <Plus size={18}/>
            </button>
            <button type="button" aria-label="Zoom out map" disabled={zoomLevel <= 0.7} onClick={zoomOut} className="flex h-[46px] cursor-pointer items-center justify-center text-dark transition hover:text-primary disabled:cursor-not-allowed disabled:text-subtle">
              <Minus size={18}/>
            </button>
          </div>
        </PlaceholderBox>
    </SectionWrapper>
  )
}
