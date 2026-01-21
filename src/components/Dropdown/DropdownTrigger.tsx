import { DropdownTriggerProps } from './Dropdown.types';

export function DropdownTrigger<T>({
  value,
  isOpen,
  onClick,
  onClear,
  placeholder,
  renderValue,
}: DropdownTriggerProps<T>) {
  const displayValue = () => {
    if (value !== null) {
      if (renderValue) {
        return renderValue(value);
      }
      return String(value);
    }

    return placeholder;
  };

  const hasValue = value !== null;

  return (
    <button
      type="button"
      className={`dropdown-trigger ${isOpen ? 'dropdown-trigger--open' : ''}`}
      onClick={onClick}
      aria-expanded={isOpen}
      aria-haspopup="listbox"
    >
      <span
        className={`dropdown-trigger__value ${
          !hasValue ? 'dropdown-trigger__value--placeholder' : ''
        }`}
      >
        {displayValue()}
      </span>
      <span className="dropdown-trigger__controls">
        {hasValue && (
          <span
            className="dropdown-trigger__clear"
            onClick={onClear}
            aria-label="Clear selection"
            role="button"
          >
            ✕
          </span>
        )}
        <span className="dropdown-trigger__icon" aria-hidden="true">
          {isOpen ? '▲' : '▼'}
        </span>
      </span>
    </button>
  );
}
