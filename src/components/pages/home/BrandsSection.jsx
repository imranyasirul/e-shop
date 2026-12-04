const brands = ['SAMSUNG', 'OpenAI', 'amazon', 'Tencent 腾讯', 'Spotify']

export default function BrandsSection() {
  return (
    <div className="mx-auto max-w-[1320px] px-4">
      <div className="flex items-center justify-between py-8">
        {brands.map((brand) => (
          <span key={brand} className={`font-heading text-[18px] font-bold text-dark ${brand === 'Tencent 腾讯' ? 'italic' : ''}`}>
            {brand}
          </span>
        ))}
      </div>
    </div>
  )
}
