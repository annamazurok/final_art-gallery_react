import { useState } from 'react';
import { useArtists } from '../../hooks/useArtists';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import Pagination from '../../components/common/Pagination';
import SearchBar from '../../components/common/SearchBar';
import ArtistCard from './ArtistCard';
import ArtistModal from './ArtistModal';

const ArtistsPage = () => {
  const {
    artists,
    isLoading,
    error,
    currentPage,
    totalPages,
    searchTerm,
    sortBy,
    sortOrder,
    setSearchTerm,
    setSortBy,
    setSortOrder,
    goToNextPage,
    goToPrevPage,
    createArtist,
    updateArtist,
    deleteArtist
  } = useArtists();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArtist, setEditingArtist] = useState(null);

  const handleEdit = (artist) => {
    setEditingArtist(artist);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      if (editingArtist) {
        await updateArtist(editingArtist.id, formData);
      } else {
        await createArtist(formData);
      }
      setIsModalOpen(false);
      setEditingArtist(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цього художника?')) {
      try {
        await deleteArtist(id);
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
        <h1 className="text-3xl font-bold text-gray-800">Artists</h1>
        <button
          onClick={() => { setEditingArtist(null); setIsModalOpen(true); }}
          className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Artist</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by name or nationality..."
            />
          </div>
          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="name">Name</option>
              <option value="nationality">Nationality</option>
              <option value="birthDate">Birth Date</option>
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

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nationality</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Birth Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {artists.map((artist) => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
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
        <ArtistModal
          artist={editingArtist}
          onClose={() => { setIsModalOpen(false); setEditingArtist(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default ArtistsPage;