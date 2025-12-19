import React from 'react';

const Pagination = ({ currentPage, totalPages, goToNextPage, goToPrevPage }) => {
  return (
    <div className="flex items-center justify-center space-x-2 mt-6">
      <button
        onClick={goToPrevPage}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Назад
      </button>
      <span className="px-4 py-2 bg-white border rounded-lg">
        Сторінка {currentPage} з {totalPages}
      </span>
      <button
        onClick={goToNextPage}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Вперед
      </button>
    </div>
  );
};

export default React.memo(Pagination);