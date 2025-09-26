export { default as TextEditor } from './components/TextEditor';
export { default as Toolbar } from './components/Toolbar';
export { default as FormatButton } from './components/FormatButton';
export { default as ButtonGroup } from './components/ButtonGroup';

export { useEditor } from './hooks/useEditor';
export { useCommands } from './hooks/useCommands';
export { useSelection } from './hooks/useSelection';

export { execCommand, formatBlock, createLink } from './utils/commands';
export { sanitizeHTML } from './utils/sanitize';
export { classNames, getSelectionText } from './utils/helpers';

export { DEFAULT_TOOLBAR_ITEMS } from './constants/toolbarItems';

export type { 
  TextEditorProps, 
  ToolbarItem, 
  FormatType,
  Command,
  CommandResult 
} from './types/editor.types';

import { injectStyles } from './injectStyles';

if (typeof document !== 'undefined') {
  injectStyles();
}