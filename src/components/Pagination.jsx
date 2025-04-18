import React from 'react';
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import '../styles/pagination.css'


const Pagination = ({ currentPage, totalPages, paginate, totalItems, MaxRows }) => {

    const debut = (currentPage - 1) * MaxRows + 1;
    const fin = Math.min(currentPage * MaxRows, totalItems);
    return (
        <div className="pagination">
            <div className="showing-items">
                Showing <span className="items-count">{debut}-{fin}</span> of <span className="total-items">{totalItems}</span>
            </div>


            <div className="btn_pagination">
                <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>
                    <FaChevronLeft />
                </button>
                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index + 1}
                        onClick={() => paginate(index + 1)}
                        className={currentPage === index + 1 ? "active" : ""}
                    >
                        {index + 1}
                    </button>
                ))}
                <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages}>
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
};

export default Pagination;
