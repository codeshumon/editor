import React from 'react';

export type FormatType = 
  | 'paragraph' 
  | 'heading1' 
  | 'heading2' 
  | 'heading3' 
  | 'heading4'
  | 'heading5'
  | 'heading6'
  | 'bold' 
  | 'italic' 
  | 'underline'
  | 'strikethrough'
  | 'unorderedList'
  | 'orderedList'
  | 'link'
  | 'blockquote'
  | 'code'
  | 'superscript'
  | 'subscript'
  | 'alignLeft'
  | 'alignCenter'
  | 'alignRight'
  | 'alignJustify'
  | 'undo'
  | 'redo'
  | 'insertImage';

export interface ToolbarItem {
  type: FormatType;
  label: string;
  icon?: React.ReactNode;
  command: string;
  value?: string;
  className?: string;
  disabled?: boolean;
}

export interface TextEditorProps {
  /** Initial HTML content for the editor */
  initialContent?: string;
  /** Callback function when content changes */
  onContentChange?: (content: string) => void;
  /** Custom toolbar items configuration */
  toolbarItems?: ToolbarItem[];
  /** Editor theme */
  theme?: 'default' | 'dark' | 'minimal';
  /** Additional CSS class name */
  className?: string;
  /** Placeholder text when editor is empty */
  placeholder?: string;
  /** Whether the editor is read-only */
  readOnly?: boolean;
  /** Whether to show the toolbar */
  showToolbar?: boolean;
  /** Custom CSS styles */
  style?: React.CSSProperties;
  /** Minimum height of the editor */
  minHeight?: number | string;
  /** Maximum height of the editor */
  maxHeight?: number | string;
  /** Whether to auto-focus the editor on mount */
  autoFocus?: boolean;
  /** Custom sanitization function */
  sanitize?: (html: string) => string;
}

export interface UseEditorProps {
  initialContent?: string;
  onContentChange?: (content: string) => void;
  sanitize?: (html: string) => string;
  autoFocus?: boolean;
}

export interface UseEditorReturn {
  content: string;
  editorRef: React.RefObject<HTMLDivElement>;
  hasFocus: boolean;
  execCommand: (command: string, value?: string) => CommandResult;
  insertText: (text: string) => CommandResult;
  handleInput: () => void;
  handleFocus: () => void;
  handleBlur: () => void;
  updateContent: (content: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  formatState: FormatState;
}

export interface CommandResult {
  success: boolean;
  error?: string;
}

export interface SelectionState {
  range: Range | null;
  container: Node | null;
  offset: number;
}

export interface FormatState {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  currentBlock: string;
  listType: 'none' | 'ul' | 'ol';
  alignment: 'left' | 'center' | 'right' | 'justify';
}

export interface ToolbarProps {
  onCommand: (command: string, value?: string) => void;
  items?: ToolbarItem[];
  className?: string;
  formatState?: FormatState;
  canUndo?: boolean;
  canRedo?: boolean;
}

export interface FormatButtonProps {
  item: ToolbarItem;
  onCommand: (command: string, value?: string) => void;
  isActive?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  ariaLabel?: string;
}

export type EditorEventHandler = (event: React.FormEvent<HTMLDivElement>) => void;
export type EditorKeyboardEventHandler = (event: React.KeyboardEvent<HTMLDivElement>) => void;
export type EditorClipboardEventHandler = (event: React.ClipboardEvent<HTMLDivElement>) => void;

// Add the missing Command interface
export interface Command {
  name: string;
  value?: string;
  requiresValue?: boolean;
  description?: string;
}