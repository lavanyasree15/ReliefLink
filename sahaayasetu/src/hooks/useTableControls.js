import { useMemo, useState } from 'react';

export function useTableControls(items = [], { defaultSortKey = '', defaultSortDir = 'asc', pageSize = 8, searchKeys = [] } = {}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState(defaultSortKey);
  const [sortDir, setSortDir] = useState(defaultSortDir);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilters({});
    setPage(1);
  };

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      for (const [fKey, fVal] of Object.entries(filters)) {
        if (fVal && fVal !== 'All' && item[fKey] !== fVal) {
          return false;
        }
      }
      if (!q) return true;
      const keysToCheck = searchKeys.length ? searchKeys : Object.keys(item);
      return keysToCheck.some((k) => {
        const value = item[k];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(q);
      });
    });
  }, [items, searchQuery, filters, searchKeys]);

  const sortedItems = useMemo(() => {
    if (!sortKey) return filteredItems;
    return [...filteredItems].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDir === 'asc' ? valA - valB : valB - valA;
      }
      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();
      if (strA < strB) return sortDir === 'asc' ? -1 : 1;
      if (strA > strB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredItems, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedItems.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedItems.slice(start, start + pageSize);
  }, [sortedItems, safePage, pageSize]);

  return {
    searchQuery,
    setSearchQuery: (v) => {
      setSearchQuery(v);
      setPage(1);
    },
    filters,
    updateFilter,
    resetFilters,
    sortKey,
    sortDir,
    handleSort,
    page: safePage,
    setPage,
    totalPages,
    totalFiltered: sortedItems.length,
    filteredItems: sortedItems,
    paginatedItems,
  };
}
