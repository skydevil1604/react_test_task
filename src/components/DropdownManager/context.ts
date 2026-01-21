import { createContext } from 'react';

export interface DropdownManagerContextValue {
  currentOpenId: string | null;
  openDropdown: (id: string) => void;
  closeDropdown: () => void;
}

export const DropdownManagerContext = createContext<
  DropdownManagerContextValue | undefined
>(undefined);
