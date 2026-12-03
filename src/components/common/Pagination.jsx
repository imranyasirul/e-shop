import { ChevronLeft, ChevronRight } from 'lucide-react'

function getPages(currentPage, totalPages) {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1)
  if (currentPage <= 3) return [1, 2, 3, 'gap-right', totalPages]
  if (currentPage >= totalPages - 2) return [1, 'gap-left', totalPages - 2, totalPages - 1, totalPages]
  return [1, 'gap-left', currentPage - 1, currentPage, currentPage + 1, 'gap-right', totalPages]
}

export default function Pagination({ currentPage, totalPages = 10, onPageChange, className = '' }) {
  const pages = getPages(currentPage, totalPages)

  return (
    <nav aria-label="Pagination" className={`flex items-center justify-center gap-3 font-body text-[13px] font-semibold ${className}`}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-dark transition hover:text-primary disabled:cursor-not-allowed disabled:text-subtle"
      >
        <ChevronLeft size={18}/>
      </button>
      {pages.map((page, index) => typeof page === 'number' ? (
        <button
          key={page}
          type="button"
          aria-current={currentPage === page ? 'page' : undefined}
          onClick={() => onPageChange(page)}
          className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-[6px] px-2 transition ${currentPage === page ? 'bg-primary text-white' : 'text-dark hover:text-primary'}`}
        >
          {page}
        </button>
      ) : (
        <span key={`${page}-${index}`} aria-hidden="true" className="px-1 text-muted">...</span>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage>= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-dark transition hover:text-primary disabled:cursor-not-allowed disabled:text-subtle"
      >
        <ChevronRight size={18}/>
      </button>
    </nav>
  )
}
