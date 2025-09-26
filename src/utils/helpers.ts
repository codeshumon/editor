export const classNames = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const getSelectionText = (): string => {
  if (typeof window === 'undefined') return '';
  return window.getSelection()?.toString() || '';
};

export const isSelectionEmpty = (): boolean => {
  if (typeof window === 'undefined') return true;
  const selection = window.getSelection();
  return !selection || selection.toString().length === 0;
};