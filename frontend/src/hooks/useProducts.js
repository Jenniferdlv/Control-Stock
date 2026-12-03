import { useCallback, useEffect, useState } from 'react';
import { getLowStockProducts, getProducts } from '../services/api.js';

export default function useProducts(view) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    setError('');

    const loadProducts = view === 'low-stock' ? getLowStockProducts : getProducts;
    loadProducts()
      .then((result) => {
        if (active) {
          setProducts(result);
          setStatus('success');
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
          setStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, [view, reloadKey]);

  return { products, status, error, reload };
}
