import { useState, useEffect, useCallback, useMemo } from 'react';
import { artistsApi } from '../api/artists';
import { ITEMS_PER_PAGE } from '../utils/constants.js';

export const useArtists = () => {
  const [artists, setArtists] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limitPerPage, setLimitPerPage] = useState(ITEMS_PER_PAGE.ARTISTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Fetch artists from API
  useEffect(() => {
    const fetchArtists = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await artistsApi.getAll();
        setArtists(data);
      } catch (err) {
        setError(err.message || 'Помилка завантаження художників');
        console.error('Error fetching artists:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArtists();
  }, []);

  const filteredArtists = useMemo(() => {
    let result = [...artists];

    if (searchTerm) {
      result = result.filter(artist =>
        artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artist.nationality.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (sortBy === 'birthDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [artists, searchTerm, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredArtists.length / limitPerPage);
  const paginatedArtists = useMemo(() => {
    const start = (currentPage - 1) * limitPerPage;
    return filteredArtists.slice(start, start + limitPerPage);
  }, [filteredArtists, currentPage, limitPerPage]);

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

  const createArtist = useCallback(async (data) => {
    try {
      setError(null);
      const newArtist = await artistsApi.create(data);
      setArtists(prevArtists => [newArtist, ...prevArtists]);
      return newArtist;
    } catch (err) {
      const errorMessage = err.message || 'Помилка створення художника';
      setError(errorMessage);
      console.error('Error creating artist:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const updateArtist = useCallback(async (id, data) => {
    try {
      setError(null);
      const updated = await artistsApi.update({ id, ...data });
      setArtists(prevArtists =>
        prevArtists.map(a => a.id === id ? updated : a)
      );
      return updated;
    } catch (err) {
      const errorMessage = err.message || 'Помилка оновлення художника';
      setError(errorMessage);
      console.error('Error updating artist:', err);
      throw new Error(errorMessage);
    }
  }, []);

  const deleteArtist = useCallback(async (id) => {
    try {
      setError(null);
      await artistsApi.delete(id);
      setArtists(prevArtists => prevArtists.filter(a => a.id !== id));
    } catch (err) {
      const errorMessage = err.message || 'Помилка видалення художника';
      setError(errorMessage);
      console.error('Error deleting artist:', err);
      throw new Error(errorMessage);
    }
  }, []);

  return {
    artists: paginatedArtists,
    allArtists: artists,
    isLoading,
    error,
    currentPage,
    totalPages,
    limitPerPage,
    searchTerm,
    sortBy,
    sortOrder,
    setSearchTerm,
    setSortBy,
    setSortOrder,
    goToNextPage,
    goToPrevPage,
    setLimit,
    createArtist,
    updateArtist,
    deleteArtist
  };
};
