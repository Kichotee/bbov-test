import { useState, useCallback } from 'react';

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setIsSearching(true);
    
    // Update the input value immediately
    setSearchQuery(value);
    
    // Reset searching state after a delay
    setTimeout(() => {
      setIsSearching(false);
    }, 300);
  }, []);

  return {
    searchQuery,
    isSearching,
    handleSearch
  };
};