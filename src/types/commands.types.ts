export interface Command {
  name: string;
  value?: string;
  requiresValue?: boolean;
  description?: string;
}

export interface CommandResult {
  success: boolean;
  error?: string;
  data?: any;
}

export interface CommandHistoryItem {
  command: Command;
  timestamp: number;
  previousContent: string;
  previousSelection: SelectionState | null;
}

export interface SelectionState {
  startContainer: Node;
  startOffset: number;
  endContainer: Node;
  endOffset: number;
}

export interface ExecCommandOptions {
  saveToHistory?: boolean;
  focusEditor?: boolean;
  restoreSelection?: boolean;
}

// Document.execCommand compatible commands
export type DocumentCommand = 
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strikethrough'
  | 'createLink'
  | 'unlink'
  | 'insertOrderedList'
  | 'insertUnorderedList'
  | 'insertHTML'
  | 'insertText'
  | 'formatBlock'
  | 'removeFormat'
  | 'undo'
  | 'redo'
  | 'cut'
  | 'copy'
  | 'paste'
  | 'delete'
  | 'selectAll'
  | 'justifyLeft'
  | 'justifyCenter'
  | 'justifyRight'
  | 'justifyFull'
  | 'superscript'
  | 'subscript';