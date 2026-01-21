import { useState, ReactNode } from 'react';
import { DropdownManagerContext } from './context';

interface DropdownManagerProps {
  children: ReactNode;
}

export function DropdownManager({ children }: DropdownManagerProps) {
  const [currentOpenId, setCurrentOpenId] = useState<string | null>(null);

  const openDropdown = (id: string) => {
    setCurrentOpenId(id);
  };

  const closeDropdown = () => {
    setCurrentOpenId(null);
  };

  return (
    <DropdownManagerContext.Provider
      value={{ currentOpenId, openDropdown, closeDropdown }}
    >
      {children}
    </DropdownManagerContext.Provider>
  );
}
