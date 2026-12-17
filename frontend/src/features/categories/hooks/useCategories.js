import { useCallback, useEffect, useState } from 'react';
import { getCategories } from '../../../services/categoryService';
import { DEFAULT_LIMIT, DEFAULT_PAGE } from '../../../constants/pagination';

export function useCategories() {
  const [query, setQuery] = useState({ page: DEFAULT_PAGE, limit: DEFAULT_LIMIT });
  const [state, setState] = useState({
    items: [],
    meta: { page: DEFAULT_PAGE, limit: DEFAULT_LIMIT, total: 0, totalPages: 1 },
    loading: true,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    getCategories(query)
      .then(({ items, meta }) => {
        if (!ignore) setState({ items, meta, loading: false, error: null });
      })
      .catch((error) => {
        if (!ignore) setState((prev) => ({ ...prev, items: [], loading: false, error }));
      });

    return () => {
      ignore = true;
    };
  }, [query, reloadKey]);

  const changePage = useCallback((page, limit) => {
    setState((prev) => ({ ...prev, loading: true }));
    setQuery({ page, limit });
  }, []);

  const refetch = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setReloadKey((key) => key + 1);
  }, []);

  return { ...state, changePage, refetch };
}
