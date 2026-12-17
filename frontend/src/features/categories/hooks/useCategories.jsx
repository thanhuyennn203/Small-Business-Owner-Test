import { useState, useEffect, useCallback } from 'react';
import categoryService from '../../../services/categoryService';
import { DEFAULT_PAGE, DEFAULT_LIMIT } from '../../../constants/pagination';

export default function useCategories() {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);

  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({
    page: DEFAULT_PAGE,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false; // bỏ qua kết quả của request cũ

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await categoryService.getAll({ page, limit });
        if (ignore) return;
        setItems(result.items);
        setMeta(result.meta);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchData();
    return () => {
      ignore = true;
    };
  }, [page, limit, reloadKey]);

  const changePage = useCallback((newPage, newLimit) => {
    setPage(newPage);
    setLimit(newLimit);
  }, []);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  return { items, meta, loading, error, changePage, refetch };
}