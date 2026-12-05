import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { categoryOptions, extraBrands, priceBounds } from '../../Data/CategoryData.js'
import { useShop } from '../../context/ShopContext.jsx'
import ShopGrid from '../../components/pages/shop/ShopGrid.jsx'
import ShopSidebar from '../../components/pages/shop/ShopSidebar.jsx'

const sortOptions = ['Price Low-to-High', 'Price High-to-Low', 'Newest', 'Top Rated']
const popularityOptions = ['Popularity', 'Newest', 'Top Rated']
const maxRangePrice = priceBounds.max
const totalResults = 160
const pageSize = 16
const totalPages = totalResults / pageSize

export default function ShopIndex() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { products, searchQuery, setSearchQuery } = useShop()
  const [openSections, setOpenSections] = useState({ categories: true, brands: true, price: true })
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState(['Mobile & Accessories'])
  const [categoriesTouched, setCategoriesTouched] = useState(false)
  const [selectedBrands, setSelectedBrands] = useState(['Lenovo'])
  const [brandsTouched, setBrandsTouched] = useState(false)
  const [moreBrandsOpen, setMoreBrandsOpen] = useState(false)
  const [minPrice, setMinPrice] = useState(100)
  const [maxPrice, setMaxPrice] = useState(5000)
  const [priceTouched, setPriceTouched] = useState(false)
  const [isListView, setIsListView] = useState(false)
  const [sortBy, setSortBy] = useState('Popularity')
  const [priceSort, setPriceSort] = useState('Price Low-to-High')
  const [activeSort, setActiveSort] = useState('Popularity')
  const [openDropdown, setOpenDropdown] = useState('')
  const [currentPage, setCurrentPage] = useState(3)

  const routeFilter = params.get('filter')
  const routeCategory = params.get('category')
  const search = params.get('search') || searchQuery
  const catalogProducts = products
    .filter((product) => product.catalogOrder)
    .sort((first, second) => first.catalogOrder - second.catalogOrder)

  const toggleSection = (section) => setOpenSections((current) => ({ ...current, [section]: !current[section] }))
  const toggleValue = (currentValues, value, setValues) => {
    setValues(currentValues.includes(value) ? currentValues.filter((item) => item !== value) : [...currentValues, value])
  }
  const selectCategory = (category) => {
    setCategoriesTouched(true)
    toggleValue(selectedCategories, category, setSelectedCategories)
    setCurrentPage(3)
  }
  const selectBrand = (brand) => {
    setBrandsTouched(true)
    toggleValue(selectedBrands, brand, setSelectedBrands)
    setCurrentPage(3)
  }
  const updateMinPrice = (value) => {
    setMinPrice(Math.max(0, Math.min(Number(value) || 0, maxPrice)))
    setPriceTouched(true)
    setCurrentPage(3)
  }
  const updateMaxPrice = (value) => {
    setMaxPrice(Math.min(maxRangePrice, Math.max(Number(value) || 0, minPrice)))
    setPriceTouched(true)
    setCurrentPage(3)
  }
  const resetFilters = () => {
    setSelectedCategories(['Mobile & Accessories'])
    setCategoriesTouched(false)
    setSelectedBrands(['Lenovo'])
    setBrandsTouched(false)
    setMinPrice(100)
    setMaxPrice(5000)
    setPriceTouched(false)
    setSearchQuery('')
    setCurrentPage(3)
    navigate('/products', { replace: true })
  }
  const setSort = (value, dropdown) => {
    setActiveSort(value)
    if (dropdown === 'popularity') setSortBy(value)
    if (dropdown === 'price') setPriceSort(value)
    setOpenDropdown('')
  }

  const filteredProducts = catalogProducts.filter((product) => {
    if (routeFilter === 'bestseller' && !product.isBestSeller) return false
    if (routeFilter === 'new' && !product.isNewArrival) return false
    if (routeFilter === 'sale' && !product.isLimitedSale) return false
    if (routeCategory && product.category.toLowerCase() !== routeCategory.toLowerCase()) return false
    if (categoriesTouched && selectedCategories.length) {
      const selectedValues = categoryOptions
        .filter((option) => selectedCategories.includes(option.label))
        .flatMap((option) => option.categories)
      if (!selectedValues.includes(product.category)) return false
    }
    if (brandsTouched && selectedBrands.length && !selectedBrands.includes(product.brand)) return false
    if (priceTouched && (product.price < minPrice || product.price > maxPrice)) return false
    if (search && !`${product.title ?? product.name} ${product.category} ${product.brand}`.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const sortedProducts = [...filteredProducts]
  if (activeSort === 'Price Low-to-High') sortedProducts.sort((first, second) => first.price - second.price)
  if (activeSort === 'Price High-to-Low') sortedProducts.sort((first, second) => second.price - first.price)
  if (activeSort === 'Newest') sortedProducts.sort((first, second) => second.catalogOrder - first.catalogOrder)
  if (activeSort === 'Top Rated') sortedProducts.sort((first, second) => second.rating - first.rating || second.reviews - first.reviews)

  const minPosition = (minPrice / maxRangePrice) * 100
  const rangeWidth = ((maxPrice - minPrice) / maxRangePrice) * 100
  const rotation = sortedProducts.length ? ((currentPage - 3) % sortedProducts.length + sortedProducts.length) % sortedProducts.length : 0
  const displayedProducts = [...sortedProducts.slice(rotation), ...sortedProducts.slice(0, rotation)]
  const resultStart = sortedProducts.length ? (currentPage - 1) * pageSize + 1 : 0
  const resultEnd = sortedProducts.length ? Math.min(currentPage * pageSize, totalResults) : 0
  const extraBrandOptions = extraBrands.map((name) => ({
    name,
    count: catalogProducts.filter((product) => product.brand === name).length,
  }))

  return (
    <main className="bg-white pt-16 pb-20">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-8 px-4 min-[1025px]:grid-cols-[280px_minmax(0,1fr)]">
        <button type="button" aria-expanded={filtersOpen} aria-controls="shop-filters" onClick={() => setFiltersOpen((open) => !open)} className="flex w-full items-center justify-between rounded-[8px] border border-line-strong px-4 py-3 font-body text-[14px] font-semibold text-dark min-[1025px]:hidden">
          Filter Products
          <span aria-hidden="true">{filtersOpen ? '−' : '+'}</span>
        </button>
        <ShopSidebar
          mobileOpen={filtersOpen}
          openSections={openSections}
          toggleSection={toggleSection}
          selectedCategories={selectedCategories}
          selectCategory={selectCategory}
          selectedBrands={selectedBrands}
          selectBrand={selectBrand}
          moreBrandsOpen={moreBrandsOpen}
          setMoreBrandsOpen={setMoreBrandsOpen}
          extraBrandOptions={extraBrandOptions}
          minPrice={minPrice}
          maxPrice={maxPrice}
          minPosition={minPosition}
          rangeWidth={rangeWidth}
          maxRangePrice={maxRangePrice}
          updateMinPrice={updateMinPrice}
          updateMaxPrice={updateMaxPrice}
          resetFilters={resetFilters}/>
        <ShopGrid
          products={displayedProducts}
          resultStart={resultStart}
          resultEnd={resultEnd}
          totalResults={totalResults}
          sortBy={sortBy}
          priceSort={priceSort}
          popularityOptions={popularityOptions}
          sortOptions={sortOptions}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          setSort={setSort}
          isListView={isListView}
          setIsListView={setIsListView}
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}/>
      </div>
    </main>
  )
}
