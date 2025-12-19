import { useState } from 'react';
import { useExhibitions } from '../../hooks/useExhibitions';
import { usePaintings } from '../../hooks/usePaintings';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import Pagination from '../../components/common/Pagination';
import ExhibitionCard from './ExhibitionCard';
import ExhibitionModal from './ExhibitionModal';
import ExhibitionFilters from './components/ExhibitionFilters.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

const ExhibitionsPage = () => {
  const {
    exhibitions,
    isLoading,
    error,
    currentPage,
    totalPages,
    searchTerm,
    filterStatus,
    setSearchTerm,
    setFilterStatus,
    goToNextPage,
    goToPrevPage,
    createExhibition,
    updateExhibition,
    deleteExhibition
  } = useExhibitions();

  const { allPaintings } = usePaintings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExhibition, setEditingExhibition] = useState(null);

  const handleEdit = (exhibition) => {
    setEditingExhibition(exhibition);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    try {
      if (editingExhibition) {
        await updateExhibition(editingExhibition.id, formData);
      } else {
        await createExhibition(formData);
      }
      setIsModalOpen(false);
      setEditingExhibition(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this exhibition?')) {
      try {
        await deleteExhibition(id);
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
        <h1 className="text-3xl font-bold text-gray-800">Exhibitions</h1>
        <button
          onClick={() => { setEditingExhibition(null); setIsModalOpen(true); }}
          className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Exhibition</span>
        </button>
      </div>

      <ExhibitionFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {exhibitions.length === 0 ? (
        <EmptyState
          title="No exhibitions found"
          description="Try changing the filter parameters or add a new exhibition"
          action={
            <button
              onClick={() => { setEditingExhibition(null); setIsModalOpen(true); }}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Add first exhibition
            </button>
          }
        />
      ) : (
        <>
          <div className="space-y-6">
            {exhibitions.map((exhibition) => (
              <ExhibitionCard
                key={exhibition.id}
                exhibition={exhibition}
                paintings={allPaintings}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              goToNextPage={goToNextPage}
              goToPrevPage={goToPrevPage}
            />
          )}
        </>
      )}

      {isModalOpen && (
        <ExhibitionModal
          exhibition={editingExhibition}
          paintings={allPaintings}
          onClose={() => { setIsModalOpen(false); setEditingExhibition(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default ExhibitionsPage;