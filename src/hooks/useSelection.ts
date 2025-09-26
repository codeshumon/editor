import { useCallback, useRef } from 'react';

export const useSelection = () => {
  const selectionRef = useRef<Range | null>(null);

  const saveSelection = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      selectionRef.current = selection.getRangeAt(0).cloneRange();
    }
  }, []);

  const restoreSelection = useCallback(() => {
    if (typeof window === 'undefined' || !selectionRef.current) return;
    
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(selectionRef.current);
    }
  }, []);

  const clearSelection = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
    }
    selectionRef.current = null;
  }, []);

  return {
    saveSelection,
    restoreSelection,
    clearSelection,
  };
};