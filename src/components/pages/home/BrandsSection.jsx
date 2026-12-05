const brands = ['SAMSUNG', 'OpenAI', 'amazon', 'Tencent 腾讯', 'Spotify']

export default function BrandsSection() {
  return (
    <div className="mx-auto max-w-[1320px] px-4">
      <div className="grid grid-cols-2 items-center gap-6 py-8 text-center sm:grid-cols-3 lg:grid-cols-5">
        {brands.map((brand) => (
          <span key={brand} className={`font-heading text-[18px] font-bold text-dark ${brand === 'Tencent 腾讯' ? 'italic' : ''}`}>
            {brand}
          </span>
        ))}
      </div>
    </div>
  )
}
