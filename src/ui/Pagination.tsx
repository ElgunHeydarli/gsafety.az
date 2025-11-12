import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
}) => {
    const getPaginationNumbers = () => {
        const paginationNumbers = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                paginationNumbers.push(i);
            }
        } else {
            if (currentPage <= 3) {
                paginationNumbers.push(1, 2, 3, "...", totalPages);
            } else if (currentPage >= totalPages - 2) {
                paginationNumbers.push(
                    1,
                    "...",
                    totalPages - 2,
                    totalPages - 1,
                    totalPages
                );
            } else {
                paginationNumbers.push(
                    1,
                    "...",
                    currentPage - 1,
                    currentPage,
                    currentPage + 1,
                    "...",
                    totalPages
                );
            }
        }
        return paginationNumbers;
    };

    const handlePageClick = (page: number) => {
        if (page !== currentPage && page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    return (
        <div className="pagination-container">
            <span className="page-title">Page</span>
            <div className="pagination">
                <div
                    className={`prevbtn ${currentPage === 1 ? "deactive" : ""}`}
                    onClick={() => handlePageClick(currentPage - 1)}
                >
                    <FaChevronLeft className="left" />
                </div>

                <div className="pagination-numbers">
                    {getPaginationNumbers().map((number, index) => (
                        <div
                            key={index}
                            className={`item-number ${number === currentPage ? "active-number" : ""
                                }`}
                            onClick={() =>
                                typeof number === "number" && handlePageClick(number)
                            }
                        >
                            <p>{number}</p>
                        </div>
                    ))}
                </div>

                <div
                    className={`nextbtn ${currentPage === totalPages ? "deactive" : ""}`}
                    onClick={() => handlePageClick(currentPage + 1)}
                >
                    <FaChevronRight className="right" />
                </div>
            </div>
        </div>
    );
};

export default Pagination;
