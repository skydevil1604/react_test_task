import {
  useState,
  useRef,
  useId,
  useEffect,
  useCallback,
} from 'react';
import { useDropdownManager } from '../DropdownManager';
import { DropdownProps } from './Dropdown.types';
import { DropdownTrigger } from './DropdownTrigger';
import { DropdownPanel } from './DropdownPanel';
import './Dropdown.css';

export function Dropdown<T>({
  items,
  value,
  onChange,
  defaultValue,
  onSearch,
  searchDebounceMs = 300,
  renderItem,
  renderValue,
  getItemKey,
  placeholder = 'Select...',
  emptyMessage = 'No items found',
  loadingMessage = 'Loading...',
  searchPlaceholder = 'Search...',
  className = '',
}: DropdownProps<T>) {
  const dropdownId = useId();

  const { currentOpenId, openDropdown, closeDropdown } = useDropdownManager();
  const isOpen = currentOpenId === dropdownId;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<T | null>(
    defaultValue ?? null
  );
  const currentValue = isControlled ? value : internalValue;

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState<T[]>(items ?? []);
  const [isSearching, setIsSearching] = useState(false);

  const abortController = useRef<AbortController | null>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filterItems = useCallback((query: string, itemsToFilter: T[]) => {
    if (!query.trim()) {
      return itemsToFilter;
    }

    const lowerQuery = query.toLowerCase();
    return itemsToFilter.filter((item) => {
      const stringValue = String(item).toLowerCase();
      return stringValue.includes(lowerQuery);
    });
  }, []);

  const searchAsync = useCallback(
    async (query: string) => {
      if (!onSearch) return;

      abortController.current?.abort();

      const controller = new AbortController();
      abortController.current = controller;

      try {
        setIsSearching(true);

        const results = await onSearch(query);

        if (!controller.signal.aborted) {
          setFilteredItems(results);
        }
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Search error:', error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    },
    [onSearch]
  );

  const onSearchChange = useCallback(
    (query: string) => {
      setSearchQuery(query);

      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      if (onSearch) {
        debounceTimer.current = setTimeout(() => {
          searchAsync(query);
        }, searchDebounceMs);
      } else if (items) {
        const filtered = filterItems(query, items);
        setFilteredItems(filtered);
      }
    },
    [onSearch, items, searchDebounceMs, searchAsync, filterItems]
  );

  useEffect(() => {
    if (items && !onSearch) {
      const filtered = filterItems(searchQuery, items);
      setFilteredItems(filtered);
    }
  }, [items, onSearch, searchQuery, filterItems]);

  useEffect(() => {
    if (isOpen && onSearch && searchQuery === '') {
      searchAsync('');
    }
  }, [isOpen, onSearch, searchQuery, searchAsync]);

  useEffect(() => {
    return () => {
      abortController.current?.abort();
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const toggleDropdown = useCallback(() => {
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown(dropdownId);
    }
  }, [isOpen, closeDropdown, openDropdown, dropdownId]);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const clickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mousedown', clickOutside);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', clickOutside);
    };
  }, [isOpen, closeDropdown]);

  const selectItem = useCallback(
    (item: T) => {
      if (!isControlled) {
        setInternalValue(item);
      }

      onChange?.(item);
      closeDropdown();
      setSearchQuery('');
    },
    [isControlled, onChange, closeDropdown]
  );

  const clearValue = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();

      if (!isControlled) {
        setInternalValue(null);
      }

      onChange?.(null);
    },
    [isControlled, onChange]
  );

  return (
    <div
      ref={containerRef}
      className={`dropdown ${className}`}
      data-dropdown-id={dropdownId}
    >
      <DropdownTrigger
        value={currentValue}
        isOpen={isOpen}
        onClick={toggleDropdown}
        onClear={clearValue}
        placeholder={placeholder}
        renderValue={renderValue}
      />

      {isOpen && (
        <DropdownPanel
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          items={filteredItems}
          isSearching={isSearching}
          onSelectItem={selectItem}
          selectedValue={currentValue}
          renderItem={renderItem}
          getItemKey={getItemKey}
          emptyMessage={emptyMessage}
          loadingMessage={loadingMessage}
          searchPlaceholder={searchPlaceholder}
        />
      )}
    </div>
  );
}
