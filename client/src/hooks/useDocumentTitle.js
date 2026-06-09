import { useEffect } from 'react';
import { setDocumentTitle } from '../utils/documentTitle';

export function useDocumentTitle(page, selectedCategory, isAuthenticated) {
  useEffect(() => {
    setDocumentTitle(page, selectedCategory, isAuthenticated);
  }, [page, selectedCategory, isAuthenticated]);
}
