import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { brandOptions, categoryOptions } from '../../../Data/CategoryData.js'

function FilterCheckbox({ checked, label, onChange, count }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 font-body text-[13px]">
      <span className="flex min-w-0 items-center gap-2.5">
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only"/>
        <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] ${checked ? 'bg-primary text-white' : 'border border-subtle bg-white'}`}>
          {checked && <Check size={11} strokeWidth={3}/>}
        </span>
        <span className={checked ? 'font-semibold text-dark' : 'text-muted'}>{label}</span>
      </span>
      {count !== undefined && <span className="shrink-0 text-[12px] text-muted">( {count} )</span>}
    </label>
  )
}

function FilterHeading({ title, open, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={open} className="mb-5 flex w-full items-center justify-between">
      <span className="font-heading text-[16px] font-bold text-dark">{title}</span>
      {open ? <ChevronUp size={16}  className="text-dark"/> : <ChevronDown size={16}  className="text-dark"/>}
    </button>
  )
}

export default function ShopSidebar({
  mobileOpen,
  openSections,
  toggleSection,
  selectedCategories,
  selectCategory,
  selectedBrands,
  selectBrand,
  moreBrandsOpen,
  setMoreBrandsOpen,
  extraBrandOptions,
  minPrice,
  maxPrice,
  minPosition,
  rangeWidth,
  maxRangePrice,
  updateMinPrice,
  updateMaxPrice,
  resetFilters,
}) {
  return (
    <aside id="shop-filters" className={`${mobileOpen ? 'block' : 'hidden'} w-full shrink-0 rounded-[16px] bg-off-white p-6 sm:p-8 min-[1025px]:block min-[1025px]:w-[280px]`}>
      <section className="mb-7 border-b border-line pb-7">
        <FilterHeading title="Categories" open={openSections.categories} onClick={() => toggleSection('categories')} />
        {openSections.categories && (
          <div className="flex flex-col gap-3.5">
            {categoryOptions.map(({ label }) => (
              <FilterCheckbox key={label} label={label} checked={selectedCategories.includes(label)} onChange={() => selectCategory(label)} />
            ))}
          </div>
        )}
      </section>

      <section className="mb-7 border-b border-line pb-7">
        <FilterHeading title="Brands" open={openSections.brands} onClick={() => toggleSection('brands')} />
        {openSections.brands && (
          <>
            <div className="flex flex-col gap-3.5">
              {brandOptions.map(({ name, count }) => (
                <FilterCheckbox key={name} label={name} count={count} checked={selectedBrands.includes(name)} onChange={() => selectBrand(name)} />
              ))}
              {moreBrandsOpen && extraBrandOptions.map(({ name, count }) => (
                <FilterCheckbox key={name} label={name} count={count} checked={selectedBrands.includes(name)} onChange={() => selectBrand(name)} />
              ))}
            </div>
            <button type="button" onClick={() => setMoreBrandsOpen((current) => !current)} className="mt-5 inline-block cursor-pointer font-body text-[12px] font-bold text-dark underline">
              {moreBrandsOpen ? 'Fewer Brands' : 'More Brands'}
            </button>
          </>
        )}
      </section>

      <section className="border-b border-line pb-7">
        <FilterHeading title="Price" open={openSections.price} onClick={() => toggleSection('price')} />
        {openSections.price && (
          <>
            <div className="mb-6 flex items-center justify-between gap-3">
              <label className="flex h-[48px] w-[104px] items-center justify-center gap-1 rounded-[8px] border border-line-strong">
                <span className="font-body text-[13px] text-dark">$</span>
                <input type="text" inputMode="numeric" aria-label="Minimum price" value={minPrice.toLocaleString('en-US')} onChange={(event) => updateMinPrice(event.target.value.replace(/,/g, ''))} className="w-[55px] bg-transparent font-body text-[13px] text-dark outline-none" />
              </label>
              <label className="flex h-[48px] w-[104px] items-center justify-center gap-1 rounded-[8px] border border-line-strong">
                <span className="font-body text-[13px] text-dark">$</span>
                <input type="text" inputMode="numeric" aria-label="Maximum price" value={maxPrice.toLocaleString('en-US')} onChange={(event) => updateMaxPrice(event.target.value.replace(/,/g, ''))} className="w-[55px] bg-transparent font-body text-[13px] text-dark outline-none" />
              </label>
            </div>
            <div className="relative flex h-5 w-full items-center">
              <div className="h-[3px] w-full rounded-full bg-line"/>
              <div className="absolute h-[3px] rounded-full bg-primary" style={{ left: `${minPosition}%`, width: `${rangeWidth}%` }}/>
              <input type="range" aria-label="Minimum price slider" min="0" max={maxRangePrice} value={minPrice} onChange={(event) => updateMinPrice(event.target.value)} className="pointer-events-none absolute inset-0 z-10 h-6 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow" />
              <input type="range" aria-label="Maximum price slider" min="0" max={maxRangePrice} value={maxPrice} onChange={(event) => updateMaxPrice(event.target.value)} className="pointer-events-none absolute inset-0 z-20 h-6 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow" />
            </div>
          </>
        )}
      </section>

      <button type="button" onClick={resetFilters} className="mt-5 cursor-pointer font-body text-[12px] text-muted underline hover:text-primary">Reset Filters</button>
    </aside>
  )
}
