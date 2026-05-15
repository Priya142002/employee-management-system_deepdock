/**
 * Async Action Hook
 * Handles async operations with loading and error states
 */
import { useState, useCallback } from 'react';

export const useAsync = (asyncFunction, immediate = true) => {
  const [state, setState] = useState({
    loading: immediate,
    error: null,
    data: null,
  });

  const execute = useCallback(async (...args) => {
    setState({ loading: true, error: null, data: null });
    try {
      const response = await asyncFunction(...args);
      setState({ loading: false, error: null, data: response.data });
      return response;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      setState({ loading: false, error: errorMessage, data: null });
      throw error;
    }
  }, [asyncFunction]);

  return { ...state, execute };
};
