import { ToolbarItem } from "../types/editor.types";

export const DEFAULT_TOOLBAR_ITEMS: ToolbarItem[] = [
  // Block formatting
  { type: 'paragraph', label: 'Paragraph', command: 'formatBlock', value: 'p' },
  { type: 'heading1', label: 'Heading 1', command: 'formatBlock', value: 'h1' },
  { type: 'heading2', label: 'Heading 2', command: 'formatBlock', value: 'h2' },
  { type: 'heading3', label: 'Heading 3', command: 'formatBlock', value: 'h3' },
  { type: 'heading4', label: 'Heading 4', command: 'formatBlock', value: 'h4' },
  { type: 'heading5', label: 'Heading 5', command: 'formatBlock', value: 'h5' },
  { type: 'heading6', label: 'Heading 6', command: 'formatBlock', value: 'h6' },
  { type: 'blockquote', label: 'Quote', command: 'formatBlock', value: 'blockquote' },
  { type: 'code', label: 'Code Block', command: 'formatBlock', value: 'pre' },

  // Text styles
  { type: 'bold', label: 'Bold', command: 'bold' },
  { type: 'italic', label: 'Italic', command: 'italic' },
  { type: 'underline', label: 'Underline', command: 'underline' },
  { type: 'strikethrough', label: 'Strikethrough', command: 'strikeThrough' },

  // Lists
  { type: 'unorderedList', label: 'Bullet List', command: 'insertUnorderedList' },
  { type: 'orderedList', label: 'Numbered List', command: 'insertOrderedList' },

  // Alignment
  { type: 'alignLeft', label: 'Align Left', command: 'justifyLeft' },
  { type: 'alignCenter', label: 'Align Center', command: 'justifyCenter' },
  { type: 'alignRight', label: 'Align Right', command: 'justifyRight' },
  { type: 'alignJustify', label: 'Justify', command: 'justifyFull' },

  // Special formatting
  { type: 'superscript', label: 'Superscript', command: 'superscript' },
  { type: 'subscript', label: 'Subscript', command: 'subscript' },
];

export const MINIMAL_TOOLBAR_ITEMS: ToolbarItem[] = [
  { type: 'bold', label: 'Bold', command: 'bold' },
  { type: 'italic', label: 'Italic', command: 'italic' },
  { type: 'underline', label: 'Underline', command: 'underline' },
  { type: 'unorderedList', label: 'Bullet List', command: 'insertUnorderedList' },
  { type: 'orderedList', label: 'Numbered List', command: 'insertOrderedList' },
];

export const FULL_TOOLBAR_ITEMS: ToolbarItem[] = [
  ...DEFAULT_TOOLBAR_ITEMS,
  // Additional items for full toolbar
];

export const TOOLBAR_PRESETS = {
  default: DEFAULT_TOOLBAR_ITEMS,
  minimal: MINIMAL_TOOLBAR_ITEMS,
  full: FULL_TOOLBAR_ITEMS,
} as const;