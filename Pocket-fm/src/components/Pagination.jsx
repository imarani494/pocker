import React from "react";
import "./Pagination.css";

export default function Pagination({
  page,
  totalPages,
  onPage,
  filteredCount
}) {
  if (totalPages <= 1) return null;

  const pages = getPageRange(page, totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <div className="pagination-info">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
        <span className="pagination-count">({filteredCount} results)</span>
      </div>

      <div className="pagination-controls">
        <button
          className="page-btn nav-btn"
          onClick={() => onPage(1)}
          disabled={page === 1}
          aria-label="First page"
          title="First page"
        >
          «
        </button>
        <button
          className="page-btn nav-btn"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
        >
          ‹
        </button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="page-ellipsis">
              …
            </span>
          ) : (
            <button
              key={p}
              className={`page-btn ${p === page ? "active" : ""}`}
              onClick={() => onPage(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}

        <button
          className="page-btn nav-btn"
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
        >
          ›
        </button>
        <button
          className="page-btn nav-btn"
          onClick={() => onPage(totalPages)}
          disabled={page === totalPages}
          aria-label="Last page"
          title="Last page"
        >
          »
        </button>
      </div>
    </nav>
  );
}

function getPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [];
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, "...", total);
  } else if (current >= total - 3) {
    pages.push(1, "...", total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push(1, "...", current - 1, current, current + 1, "...", total);
  }
  return pages;
}
