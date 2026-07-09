import { useState, useCallback } from 'react';
import { optimizeShopping } from '../services/shoppingApi';

export const useShoppingOptimizer = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  const optimize = useCallback(async (budget, items) => {
    if (!budget || items.length === 0) {
      setError('Please enter a budget and at least one item.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await optimizeShopping(Number(budget), items);
      setResult(response.data);
      setIsFallback(!response.success);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setIsFallback(false);
  }, []);

  return { loading, result, error, isFallback, optimize, reset };
};

export const useShoppingItems = () => {
  const [items, setItems] = useState([
    { id: 1, name: '', quantity: 1 }
  ]);

  const addItem = useCallback(() => {
    setItems(prev => [...prev, { id: Date.now(), name: '', quantity: 1 }]);
  }, []);

  const removeItem = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateItem = useCallback((id, field, value) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  }, []);

  const clearItems = useCallback(() => {
    setItems([{ id: 1, name: '', quantity: 1 }]);
  }, []);

  const validItems = items.filter(item => item.name.trim());

  return { items, addItem, removeItem, updateItem, clearItems, validItems };
};
