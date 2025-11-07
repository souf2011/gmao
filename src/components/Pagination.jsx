import React from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import '../styles/pagination.css';

const Pagination = ({ currentPage, totalPages, paginate, totalItems, maxRows }) => {
    if (totalPages === 0 || totalItems === 0) return null;

    const debut = (currentPage - 1) * maxRows + 1;
    const fin = Math.min(currentPage * maxRows, totalItems);

    // Ensure page stays within valid bounds
    const goToPage = (page) => {
        const validPage = Math.max(1, Math.min(page, totalPages));
        paginate(validPage);
    };

    // Sliding window of pages for large totalPages
    const pageNumbers = [];
    const delta = 2; // number of pages to show before and after current
    let start = Math.max(1, currentPage - delta);
    let end = Math.min(totalPages, currentPage + delta);

    for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="pagination">
            <div className="showing-items">
                Affichage <span className="items-count">{debut}-{fin}</span> sur <span className="total-items">{totalItems}</span>
            </div>

            <div className="btn_pagination">
                <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
                    <FaChevronLeft />
                </button>

                {start > 1 && (
                    <>
                        <button onClick={() => goToPage(1)}>1</button>
                        {start > 2 && <span className="dots">...</span>}
                    </>
                )}

                {pageNumbers.map((num) => (
                    <button
                        key={num}
                        onClick={() => goToPage(num)}
                        className={currentPage === num ? "active" : ""}
                    >
                        {num}
                    </button>
                ))}

                {end < totalPages && (
                    <>
                        {end < totalPages - 1 && <span className="dots">...</span>}
                        <button onClick={() => goToPage(totalPages)}>{totalPages}</button>
                    </>
                )}

                <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
};

export default Pagination;
