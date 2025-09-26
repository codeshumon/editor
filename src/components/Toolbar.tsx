import React from 'react';
import { ToolbarItem, FormatState } from '../types/editor.types';
import { DEFAULT_TOOLBAR_ITEMS } from '../constants/toolbarItems';
import FormatButton from './FormatButton';
import ButtonGroup from './ButtonGroup';
import '../styles/Toolbar.css';

interface ToolbarProps {
  onCommand: (command: string, value?: string) => void;
  items?: ToolbarItem[];
  className?: string;
  formatState?: FormatState;
  canUndo?: boolean;
  canRedo?: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  onCommand, 
  items = DEFAULT_TOOLBAR_ITEMS,
  className,
  formatState,
  canUndo = false,
  canRedo = false,
}) => {
  const formatGroups: Record<string, ToolbarItem[]> = {
    history: items.filter(item => 
      ['undo', 'redo'].includes(item.type)
    ),
    blocks: items.filter(item => 
      ['paragraph', 'heading1', 'heading2', 'heading3', 'heading4', 'heading5', 'heading6', 'blockquote', 'code'].includes(item.type)
    ),
    styles: items.filter(item => 
      ['bold', 'italic', 'underline', 'strikethrough', 'superscript', 'subscript'].includes(item.type)
    ),
    lists: items.filter(item => 
      ['unorderedList', 'orderedList'].includes(item.type)
    ),
    alignment: items.filter(item => 
      ['alignLeft', 'alignCenter', 'alignRight', 'alignJustify'].includes(item.type)
    ),
    media: items.filter(item => 
      ['link', 'insertImage'].includes(item.type)
    ),
  };

  const getIsActive = (item: ToolbarItem): boolean => {
    if (!formatState) return false;

    switch (item.type) {
      case 'bold': return formatState.bold;
      case 'italic': return formatState.italic;
      case 'underline': return formatState.underline;
      case 'strikethrough': return formatState.strikethrough;
      case 'paragraph': return formatState.currentBlock === 'p';
      case 'heading1': return formatState.currentBlock === 'h1';
      case 'heading2': return formatState.currentBlock === 'h2';
      case 'heading3': return formatState.currentBlock === 'h3';
      case 'heading4': return formatState.currentBlock === 'h4';
      case 'heading5': return formatState.currentBlock === 'h5';
      case 'heading6': return formatState.currentBlock === 'h6';
      case 'blockquote': return formatState.currentBlock === 'blockquote';
      case 'code': return formatState.currentBlock === 'pre';
      case 'unorderedList': return formatState.listType === 'ul';
      case 'orderedList': return formatState.listType === 'ol';
      case 'alignLeft': return formatState.alignment === 'left';
      case 'alignCenter': return formatState.alignment === 'center';
      case 'alignRight': return formatState.alignment === 'right';
      case 'alignJustify': return formatState.alignment === 'justify';
      default: return false;
    }
  };

  const getIsDisabled = (item: ToolbarItem): boolean => {
    switch (item.type) {
      case 'undo': return !canUndo;
      case 'redo': return !canRedo;
      default: return false;
    }
  };

  return (
    <div className={`toolbar ${className || ''}`} role="toolbar" aria-label="Text formatting">
      {formatGroups.history.length > 0 && (
        <ButtonGroup title="History">
          {formatGroups.history.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
      
      {formatGroups.blocks.length > 0 && (
        <ButtonGroup title="Text blocks">
          {formatGroups.blocks.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
      
      {formatGroups.styles.length > 0 && (
        <ButtonGroup title="Text styles">
          {formatGroups.styles.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
      
      {formatGroups.lists.length > 0 && (
        <ButtonGroup title="Lists">
          {formatGroups.lists.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
      
      {formatGroups.alignment.length > 0 && (
        <ButtonGroup title="Alignment">
          {formatGroups.alignment.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
      
      {formatGroups.media.length > 0 && (
        <ButtonGroup title="Media">
          {formatGroups.media.map(item => (
            <FormatButton
              key={item.type}
              item={item}
              onCommand={onCommand}
              isActive={getIsActive(item)}
              disabled={getIsDisabled(item)}
            />
          ))}
        </ButtonGroup>
      )}
    </div>
  );
};

export default Toolbar;