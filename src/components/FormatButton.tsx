import React from 'react';
import { ToolbarItem } from '../types/editor.types';
import { classNames } from '../utils/helpers';

interface FormatButtonProps {
  item: ToolbarItem;
  onCommand: (command: string, value?: string) => void;
  isActive?: boolean;
  disabled?: boolean;
}

const FormatButton: React.FC<FormatButtonProps> = ({ 
  item, 
  onCommand, 
  isActive = false, 
  disabled = false 
}) => {
  const handleClick = () => {
    onCommand(item.command, item.value);
  };

  return (
    <button
      type="button"
      className={classNames(
        'format-button',
        `format-${item.type}`,
        isActive && 'format-button--active',
        disabled && 'format-button--disabled'
      )}
      onClick={handleClick}
      disabled={disabled}
      title={item.label}
      aria-label={item.label}
    >
      {item.icon || item.label}
    </button>
  );
};

export default FormatButton;