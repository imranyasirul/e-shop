import { ChevronDown, LayoutGrid, List } from 'lucide-react'
import Pagination from '../../common/Pagination.jsx'
import ProductCard from '../../common/ProductCard.jsx'

function SortDropdown({ label, options, open, onToggle, onSelect }) {
  return (
    <div className="relative">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex items-center gap-2 whitespace-nowrap font-body text-[13px] font-semibold text-primary">
        {label}<ChevronDown size={14}  className="text-dark"/>
      </button>
      {open && (
        <div className="absolute right-0 top-7 z-30 min-w-[170px] rounded-[8px] border border-line bg-white py-1 shadow-lg">
          {options.map((option) => (
            <button key={option} type="button" onClick={() => onSelect(option)} className="w-full px-3 py-2 text-left font-body text-[12px] text-dark hover:bg-surface">{option}</button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ShopGrid({
  products,
  resultStart,
  resultEnd,
  totalResults,
  sortBy,
  priceSort,
  popularityOptions,
  sortOptions,
  openDropdown,
  setOpenDropdown,
  setSort,
  isListView,
  setIsListView,
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <section className="w-full min-w-0">
      <h1 className="mb-3 font-heading text-[32px] font-bold text-dark">Products</h1>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4 pb-2">
        <p className="font-body text-[13px] text-muted">Showing {resultStart} - {resultEnd} of {totalResults} results.</p>
        <div className="flex flex-wrap items-center gap-3 text-[13px] sm:gap-4">
          <span className="font-body text-muted">Sort by</span>
          <SortDropdown label={sortBy} options={popularityOptions} open={openDropdown === 'popularity'} onToggle={() => setOpenDropdown((current) => current === 'popularity' ? '' : 'popularity')} onSelect={(value) => setSort(value, 'popularity')} />
          <span className="hidden h-4 w-[1px] bg-line sm:block"/>
          <SortDropdown label={priceSort} options={sortOptions} open={openDropdown === 'price'} onToggle={() => setOpenDropdown((current) => current === 'price' ? '' : 'price')} onSelect={(value) => setSort(value, 'price')} />
          <span className="hidden h-4 w-[1px] bg-line sm:block"/>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => setIsListView(false)} aria-label="Grid view" aria-pressed={!isListView} className={isListView ? 'text-subtle' : 'text-primary'}><LayoutGrid size={18}/></button>
            <button type="button" onClick={() => setIsListView(true)} aria-label="List view" aria-pressed={isListView} className={isListView ? 'text-primary' : 'text-subtle'}><List size={18}/></button>
          </div>
        </div>
      </div>
      {products.length === 0 ? (
        <div className="rounded-[12px] bg-off-white p-10 text-center font-body text-[14px] text-muted">No products match your filters.</div>
      ) : (
        <div className={isListView ? 'flex min-w-0 flex-col gap-5' : 'grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'}>
          {products.map((product) => <ProductCard key={product.id} product={product} imageHeight="h-[195px]" horizontal={isListView}/>)}
        </div>
      )}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} className="mt-14 mb-16"/>
    </section>
  )
}
