import { ReactNode } from 'react';

/**
 * Main Dropdown component props
 * Supports both controlled and uncontrolled usage
 */
export interface DropdownProps<T> {
  // ==================== Data & Selection ====================

  /**
   * Array of items to display in dropdown (optional if using async search)
   * Used for synchronous filtering when onSearch is not provided
   */
  items?: T[];

  /**
   * Controlled value - current selected item
   * If provided, component works in controlled mode
   */
  value?: T | null;

  /**
   * Callback fired when selection changes
   */
  onChange?: (value: T | null) => void;

  /**
   * Default value for uncontrolled mode
   * Only used when value prop is not provided
   */
  defaultValue?: T | null;

  // ==================== Search ====================

  /**
   * Custom search function (async)
   * If provided, overrides default synchronous filtering
   * AbortController is handled internally
   *
   * @param query - current search query string
   * @returns Promise resolving to filtered items
   */
  onSearch?: (query: string) => Promise<T[]>;

  /**
   * Debounce delay in milliseconds for search input
   * @default 300
   */
  searchDebounceMs?: number;

  // ==================== Rendering ====================

  /**
   * Custom renderer for each item in the dropdown list
   * If not provided, uses item.toString() as fallback
   *
   * @param item - the item to render
   * @returns React element to display
   */
  renderItem?: (item: T) => ReactNode;

  /**
   * Custom renderer for selected value in the trigger button
   * If not provided, uses item.toString() or placeholder
   *
   * @param value - currently selected value (can be null)
   * @returns React element to display
   */
  renderValue?: (value: T | null) => ReactNode;

  /**
   * Function to extract unique key from each item (required)
   * Used for React key prop and comparing items
   *
   * @param item - the item to extract key from
   * @returns unique string identifier
   */
  getItemKey: (item: T) => string;

  // ==================== Display Text ====================

  /**
   * Placeholder text shown when no value is selected
   * @default "Select..."
   */
  placeholder?: string;

  /**
   * Text shown when search returns no results
   * @default "No items found"
   */
  emptyMessage?: string;

  /**
   * Text shown during async search loading
   * @default "Loading..."
   */
  loadingMessage?: string;

  /**
   * Placeholder for search input field
   * @default "Search..."
   */
  searchPlaceholder?: string;

  // ==================== Styling ====================

  /**
   * Additional CSS class for the dropdown container
   */
  className?: string;
}

/**
 * Internal props for DropdownTrigger component
 */
export interface DropdownTriggerProps<T> {
  value: T | null;
  isOpen: boolean;
  onClick: () => void;
  onClear: (event: React.MouseEvent) => void;
  placeholder: string;
  renderValue?: (value: T | null) => ReactNode;
}

/**
 * Internal props for DropdownPanel component
 */
export interface DropdownPanelProps<T> {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  items: T[];
  isSearching: boolean;
  onSelectItem: (item: T) => void;
  selectedValue: T | null;
  renderItem?: (item: T) => ReactNode;
  getItemKey: (item: T) => string;
  emptyMessage: string;
  loadingMessage: string;
  searchPlaceholder: string;
}
