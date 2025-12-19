import { useState } from 'react';
import { usePaintings } from '../../hooks/usePaintings';
import { useArtists } from '../../hooks/useArtists';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import Pagination from '../../components/common/Pagination';
import SearchBar from '../../components/common/SearchBar';
import PaintingCard from './PaintingCard';
import PaintingModal from './PaintingModal';

const PaintingsPage = () => {
  const {
    paintings,
    isLoading,
    error,
    currentPage,
    totalPages,
    searchTerm,
    filterStatus,
    sortBy,
    sortOrder,
    setSearchTerm,
    setFilterStatus,
    setSortBy,
    setSortOrder,
    goToNextPage,
    goToPrevPage,
    createPainting,
    updatePainting,
    deletePainting
  } = usePaintings();

  const { allArtists } = useArtists();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPainting, setEditingPainting] = useState(null);

  const handleEdit = (painting) => {
    setEditingPainting(painting);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      if (editingPainting) {
        await updatePainting(editingPainting.id, formData);
      } else {
        await createPainting(formData);
      }
      setIsModalOpen(false);
      setEditingPainting(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this painting?')) {
      try {
        await deletePainting(id);
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Paintings</h1>
        <button
          onClick={() => { setEditingPainting(null); setIsModalOpen(true); }}
          className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Painting</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by title or technique..."
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Statuses</option>
            <option value="0">Available</option>
            <option value="1">Sold</option>
            <option value="2">On Exhibition</option>
          </select>
          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="title">Title</option>
              <option value="year">Year</option>
              <option value="price">Price</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paintings.map((painting) => {
          const artist = allArtists.find(a => a.id === painting.artistId);
          return (
            <PaintingCard
              key={painting.id}
              painting={painting}
              artist={artist}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          );
        })}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          goToNextPage={goToNextPage}
          goToPrevPage={goToPrevPage}
        />
      )}

      {isModalOpen && (
        <PaintingModal
          painting={editingPainting}
          artists={allArtists}
          onClose={() => { setIsModalOpen(false); setEditingPainting(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default PaintingsPage;