
export default function Pagination({ page, pages, onPageChange }) {
    if (pages <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-2 mt-8">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-100 disabled:opacity-50"
            >
                Prev
            </button>
            <span className="text-gray-600 text-sm">
                Page {page} of {pages}
            </span>
            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === pages}
                className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-100 disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
}
