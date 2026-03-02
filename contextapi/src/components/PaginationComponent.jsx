import React, { useState } from 'react';

const items = Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`);
const itemsPerPage = 10;
const PaginationComponent = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const currentItems = items.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    return (
        <div>
            <ul>
                {currentItems.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
            <div>
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
                    Previous
                </button>
                <span> Page {currentPage} of {totalPages} </span>
                <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
};
export default PaginationComponent;