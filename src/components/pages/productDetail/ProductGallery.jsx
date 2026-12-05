import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import PlaceholderBox from '../../common/PlaceholderBox.jsx'

export default function ProductGallery({ product, productTitle }) {
  const [activeThumb, setActiveThumb] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <>
      <div className="w-full min-w-0 min-[1300px]:w-[660px] min-[1300px]:shrink-0">
        <PlaceholderBox ariaHidden={false} className="relative mb-5 flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[16px] sm:h-[400px] min-[1300px]:h-[460px]">
          {product.image && <img src={product.image} alt={productTitle} className="h-full w-full object-contain"/>}
          <button type="button" onClick={() => setLightboxOpen(true)} aria-label="Expand product image" className="absolute top-5 right-5 text-dark transition-colors hover:text-primary">
            <Maximize2 size={20}/>
          </button>
        </PlaceholderBox>
        <div className="flex items-center gap-4">
          {[0, 1, 2].map((thumb) => (
            <PlaceholderBox key={thumb} as="button" ariaHidden={false} type="button" onClick={() => setActiveThumb(thumb)} aria-label={`Select product image ${thumb + 1}`} aria-pressed={activeThumb === thumb} className={`flex h-[76px] w-[76px] cursor-pointer items-center justify-center overflow-hidden rounded-[8px] transition ${activeThumb === thumb ? 'border-2 border-primary' : 'border border-subtle'}`}>
              {product.image && <img src={product.image} alt="" className="h-full w-full object-cover"/>}
            </PlaceholderBox>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div role="presentation" onClick={() => setLightboxOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-dark/80 p-8">
          <button type="button" onClick={() => setLightboxOpen(false)} aria-label="Close image preview" className="absolute top-6 right-6 text-white hover:text-primary">
            <X size={28}/>
          </button>
          <PlaceholderBox ariaHidden={false} onClick={(event) => event.stopPropagation()} className="relative flex h-[80vh] w-[min(1000px,90vw)] items-center justify-center overflow-hidden rounded-[16px]">
            {product.image && <img src={product.image} alt={productTitle} className="h-full w-full object-contain"/>}
          </PlaceholderBox>
        </div>
      )}
    </>
  )
}
