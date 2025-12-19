import { useState, useEffect, useCallback, useMemo } from 'react';
import { paintingsApi } from '../api/paintings';
import { ITEMS_PER_PAGE } from '../utils/constants.js';

export const usePaintings = () => {
  const [paintings, setPaintings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limitPerPage, setLimitPerPage] = useState(ITEMS_PER_PAGE.PAINTINGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    const fetchPaintings = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await paintingsApi.getAll();
        setPaintings(data);
      } catch (err) {
        setError(err.message || 'Помилка завантаження картин');
        console.error('Error fetching paintings:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPaintings();
  }, []);

  const filteredPaintings = useMemo(() => {
    let result = [...paintings];

    if (searchTerm) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.medium.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      result = result.filter(p => p.status === parseInt(filterStatus));
    }

    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [paintings, searchTerm, filterStatus, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredPaintings.length / limitPerPage);
  const paginatedPaintings = useMemo(() => {
    const start = (currentPage - 1) * limitPerPage;
    return filteredPaintings.slice(start, start + limitPerPage);
  }, [filteredPaintings, currentPage, limitPerPage]);

  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  }, [currentPage, totalPages]);

  const goToPrevPage = useCallback(() => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }, [currentPage]);

  const setLimit = useCallback((limit) => {
    setLimitPerPage(limit);
    setCurrentPage(1);
  }, []);

  const createPainting = useCallback(async (data) => {
    try {
      setError(null);
      const newPainting = await paintingsApi.create(data);
      setPaintings(prevPaintings => [newPainting, ...prevPaintings]);
      return newPainting;
    } catch (err) {
      const errorMessage = err.message || 'Помилка створення картини';
      setError(errorMessage);
      console.error('Error creating painting:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updatePainting = useCallback(async (id, data) => {
    try {
      setError(null);
      const updated = await paintingsApi.update({ id, ...data });
      setPaintings(prevPaintings => 
        prevPaintings.map(p => p.id === id ? updated : p)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення картини';
      setError(errorMessage);
      console.error('Error updating painting:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updatePaintingStatus = useCallback(async (id, status) => {
    try {
      setError(null);
      const updated = await paintingsApi.updateStatus({ id, status });
      setPaintings(prevPaintings => 
        prevPaintings.map(p => p.id === id ? updated : p)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення статусу';
      setError(errorMessage);
      console.error('Error updating painting status:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updatePaintingPrice = useCallback(async (id, price) => {
    try {
      setError(null);
      const updated = await paintingsApi.updatePrice({ id, price });
      setPaintings(prevPaintings => 
        prevPaintings.map(p => p.id === id ? updated : p)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення ціни';
      setError(errorMessage);
      console.error('Error updating painting price:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const deletePainting = useCallback(async (id) => {
    try {
      setError(null);
      await paintingsApi.delete(id);
      setPaintings(prevPaintings => prevPaintings.filter(p => p.id !== id));
    } catch (err) {
      const errorMessage = err.message || 'Помилка видалення картини';
      setError(errorMessage);
      console.error('Error deleting painting:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const getPaintingsByArtist = useCallback(async (artistId) => {
    try {
      setError(null);
      const data = await paintingsApi.getByArtist(artistId);
      return data;
    } catch (err) {
      const errorMessage = err.message || 'Помилка завантаження картин художника';
      setError(errorMessage);
      console.error('Error fetching paintings by artist:', err);
      throw new Error(errorMessage);
    }
  }, []);

  return {
    paintings: paginatedPaintings,
    allPaintings: paintings,
    isLoading,
    error,
    currentPage,
    totalPages,
    limitPerPage,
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
    setLimit,
    createPainting,
    updatePainting,
    updatePaintingStatus,
    updatePaintingPrice,
    deletePainting,
    getPaintingsByArtist
  };
};
