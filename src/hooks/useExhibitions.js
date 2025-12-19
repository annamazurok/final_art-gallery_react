import { useState, useEffect, useCallback, useMemo } from 'react';
import { exhibitionsApi } from '../api/exhibitions';
import { ITEMS_PER_PAGE } from '../utils/constants.js';

export const useExhibitions = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limitPerPage, setLimitPerPage] = useState(ITEMS_PER_PAGE.EXHIBITIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchExhibitions = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await exhibitionsApi.getAll();
        setExhibitions(data);
      } catch (err) {
        setError(err.message || 'Помилка завантаження виставок');
        console.error('Error fetching exhibitions:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchExhibitions();
  }, []);

  const filteredExhibitions = useMemo(() => {
    let result = [...exhibitions];

    if (searchTerm) {
      result = result.filter(e =>
        e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.theme.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      result = result.filter(e => e.status === parseInt(filterStatus));
    }

    return result;
  }, [exhibitions, searchTerm, filterStatus]);

  const totalPages = Math.ceil(filteredExhibitions.length / limitPerPage);
  const paginatedExhibitions = useMemo(() => {
    const start = (currentPage - 1) * limitPerPage;
    return filteredExhibitions.slice(start, start + limitPerPage);
  }, [filteredExhibitions, currentPage, limitPerPage]);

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

  const createExhibition = useCallback(async (data) => {
    try {
      setError(null);
      const newExhibition = await exhibitionsApi.create(data);
      setExhibitions(prevExhibitions => [newExhibition, ...prevExhibitions]);
      return newExhibition;
    } catch (err) {
      const errorMessage = err.message || 'Помилка створення виставки';
      setError(errorMessage);
      console.error('Error creating exhibition:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updateExhibition = useCallback(async (id, data) => {
    try {
      setError(null);
      const updated = await exhibitionsApi.update({ id, ...data });
      setExhibitions(prevExhibitions => 
        prevExhibitions.map(e => e.id === id ? updated : e)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення виставки';
      setError(errorMessage);
      console.error('Error updating exhibition:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updateExhibitionStatus = useCallback(async (id, status) => {
    try {
      setError(null);
      const updated = await exhibitionsApi.updateStatus({ id, status });
      setExhibitions(prevExhibitions => 
        prevExhibitions.map(e => e.id === id ? updated : e)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення статусу виставки';
      setError(errorMessage);
      console.error('Error updating exhibition status:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const deleteExhibition = useCallback(async (id) => {
    try {
      setError(null);
      await exhibitionsApi.delete(id);
      setExhibitions(prevExhibitions => 
        prevExhibitions.filter(e => e.id !== id)
      );
    } catch (err) {
      const errorMessage = err.message || 'Помилка видалення виставки';
      setError(errorMessage);
      console.error('Error deleting exhibition:', err);
      throw new Error(errorMessage);
    }
  }, []);

  return {
    exhibitions: paginatedExhibitions,
    allExhibitions: exhibitions,
    isLoading,
    error,
    currentPage,
    totalPages,
    limitPerPage,
    searchTerm,
    filterStatus,
    setSearchTerm,
    setFilterStatus,
    goToNextPage,
    goToPrevPage,
    setLimit,
    createExhibition,
    updateExhibition,
    updateExhibitionStatus,
    deleteExhibition
  };
};