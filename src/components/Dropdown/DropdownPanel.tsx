import { useEffect, useRef } from 'react';
import { DropdownPanelProps } from './Dropdown.types';

export function DropdownPanel<T>({
  searchQuery,
  onSearchChange,
  items,
  isSearching,
  onSelectItem,
  selectedValue,
  renderItem,
  getItemKey,
  emptyMessage,
  loadingMessage,
  searchPlaceholder,
}: DropdownPanelProps<T>) {
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchInput.current?.focus();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const updateSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const clickItem = (event: React.MouseEvent<HTMLLIElement>, item: T) => {
    event.preventDefault();
    onSelectItem(item);
  };

  const displayItem = (item: T) => {
    if (renderItem) {
      return renderItem(item);
    }
    return String(item);
  };

  const isSelected = (item: T): boolean => {
    if (selectedValue === null) {
      return false;
    }
    return getItemKey(item) === getItemKey(selectedValue);
  };

  return (
    <div className="dropdown-panel">
      <div className="dropdown-panel__search-container">
        <input
          ref={searchInput}
          type="text"
          className="dropdown-panel__search"
          value={searchQuery}
          onChange={updateSearch}
          placeholder={searchPlaceholder}
        />
      </div>

      <div className="dropdown-panel__content">
        {isSearching ? (
          <div className="dropdown-panel__loading">{loadingMessage}</div>
        ) : items.length === 0 ? (
          <div className="dropdown-panel__empty">{emptyMessage}</div>
        ) : (
          <ul className="dropdown-panel__list" role="listbox">
            {items.map((item) => {
              const key = getItemKey(item);
              const itemSelected = isSelected(item);

              return (
                <li
                  key={key}
                  role="option"
                  aria-selected={itemSelected}
                  className={`dropdown-panel__item ${
                    itemSelected ? 'dropdown-panel__item--selected' : ''
                  }`}
                  onMouseDown={(event) => clickItem(event, item)}
                >
                  {displayItem(item)}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
