import { useContext } from 'react';
import { DropdownManagerContext } from './context';

export function useDropdownManager() {
  const context = useContext(DropdownManagerContext);

  if (context === undefined) {
    throw new Error('useDropdownManager must be used within a DropdownManager');
  }

  return context;
}
