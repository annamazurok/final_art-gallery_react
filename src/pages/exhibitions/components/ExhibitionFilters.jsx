import React from 'react';
import SearchBar from '../../../components/common/SearchBar';

const ExhibitionFilters = ({ 
  searchTerm, 
  setSearchTerm,
  filterStatus,
  setFilterStatus
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by title, theme or location..."
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="all">All Statuses</option>
          <option value="0">Planned</option>
          <option value="1">Active</option>
          <option value="2">Completed</option>
        </select>
      </div>

      <div className="mt-4 pt-4 border-t">
        <p className="text-sm text-gray-600 mb-2">Exhibition Status:</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              filterStatus === 'all'
                ? 'bg-purple-100 text-purple-700 font-medium'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Exhibitions
          </button>
          <button
            onClick={() => setFilterStatus('0')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              filterStatus === '0'
                ? 'bg-yellow-100 text-yellow-700 font-medium'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Planned
          </button>
          <button
            onClick={() => setFilterStatus('1')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              filterStatus === '1'
                ? 'bg-green-100 text-green-700 font-medium'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilterStatus('2')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              filterStatus === '2'
                ? 'bg-gray-200 text-gray-700 font-medium'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ExhibitionFilters);