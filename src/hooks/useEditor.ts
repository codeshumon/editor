import { useState, useRef, useCallback, useEffect } from 'react';
import { UseEditorProps, UseEditorReturn, CommandResult, FormatState } from '../types/editor.types';
import { useCommands } from './useCommands';
import { useSelection } from './useSelection';
import { sanitizeHTML } from '../utils/sanitize';

export const useEditor = ({ 
  initialContent = '', 
  onContentChange, 
  sanitize = sanitizeHTML,
  autoFocus = false 
}: UseEditorProps = {}): UseEditorReturn => {
  const [content, setContent] = useState<string>(initialContent);
  const [hasFocus, setHasFocus] = useState<boolean>(false);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);
  const [formatState, setFormatState] = useState<FormatState>({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    currentBlock: 'p',
    listType: 'none',
    alignment: 'left'
  });
  
  const editorRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<{ content: string; timestamp: number }[]>([]);
  const historyIndexRef = useRef<number>(-1);
  const isInitializedRef = useRef<boolean>(false);
  
  const { executeCommand } = useCommands();
  const { saveSelection, restoreSelection } = useSelection();

  const updateContent = useCallback((newContent: string) => {
    const sanitizedContent = sanitize(newContent);
    setContent(sanitizedContent);
    onContentChange?.(sanitizedContent);
    
    const timestamp = Date.now();
    
    // Only add to history if content actually changed
    if (historyIndexRef.current === -1 || 
        historyRef.current[historyIndexRef.current]?.content !== sanitizedContent) {
      
      if (historyIndexRef.current < historyRef.current.length - 1) {
        historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
      }
      
      historyRef.current.push({ content: sanitizedContent, timestamp });
      
      // Limit history size to prevent memory issues
      if (historyRef.current.length > 100) {
        historyRef.current = historyRef.current.slice(-100);
      }
      
      historyIndexRef.current = historyRef.current.length - 1;
    }
    
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
  }, [sanitize, onContentChange]);

  const updateFormatState = useCallback(() => {
    if (typeof document === 'undefined' || !editorRef.current) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const isBold = document.queryCommandState('bold');
    const isItalic = document.queryCommandState('italic');
    const isUnderline = document.queryCommandState('underline');
    const isStrikethrough = document.queryCommandState('strikeThrough');

    setFormatState(prev => ({
      ...prev,
      bold: isBold,
      italic: isItalic,
      underline: isUnderline,
      strikethrough: isStrikethrough
    }));
  }, []);

  const handleInput = useCallback(() => {
    if (!editorRef.current) return;
    
    // Only update content if it actually changed
    const currentHTML = editorRef.current.innerHTML;
    if (currentHTML !== content) {
      updateContent(currentHTML);
    }
    updateFormatState();
  }, [updateContent, updateFormatState, content]);

  const handleFocus = useCallback(() => {
    setHasFocus(true);
    updateFormatState();
  }, [updateFormatState]);

  const handleBlur = useCallback(() => {
    setHasFocus(false);
    handleInput();
  }, [handleInput]);

  const execCommand = useCallback((command: string, value?: string): CommandResult => {
    if (!editorRef.current) {
      return { success: false, error: 'Editor not available' };
    }

    saveSelection();
    const result = executeCommand(command, value);
    
    if (result.success) {
      // Use setTimeout to ensure the command has been executed
      setTimeout(() => {
        restoreSelection();
        handleInput();
        updateFormatState();
      }, 0);
    }
    
    return result;
  }, [executeCommand, saveSelection, restoreSelection, handleInput, updateFormatState]);

  const insertText = useCallback((text: string): CommandResult => {
    if (!editorRef.current) {
      return { success: false, error: 'Editor not available' };
    }

    saveSelection();
    const result = executeCommand('insertText', text);
    
    if (result.success) {
      setTimeout(() => {
        restoreSelection();
        handleInput();
      }, 0);
    }
    
    return result;
  }, [executeCommand, saveSelection, restoreSelection, handleInput]);

  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      const previousContent = historyRef.current[historyIndexRef.current].content;
      setContent(previousContent);
      onContentChange?.(previousContent);
      setCanUndo(historyIndexRef.current > 0);
      setCanRedo(true);
      
      // Don't reset innerHTML here - let the React update handle it
      // This preserves the cursor position
      updateFormatState();
    }
  }, [onContentChange, updateFormatState]);

  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      const nextContent = historyRef.current[historyIndexRef.current].content;
      setContent(nextContent);
      onContentChange?.(nextContent);
      setCanUndo(true);
      setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
      
      // Don't reset innerHTML here - let the React update handle it
      updateFormatState();
    }
  }, [onContentChange, updateFormatState]);

  // Initialize only once
  useEffect(() => {
    if (editorRef.current && !isInitializedRef.current) {
      if (initialContent) {
        editorRef.current.innerHTML = sanitize(initialContent);
        updateContent(initialContent);
      }
      isInitializedRef.current = true;
      
      if (autoFocus && editorRef.current) {
        setTimeout(() => {
          editorRef.current?.focus();
        }, 100);
      }
    }
  }, [initialContent, sanitize, updateContent, autoFocus]);

  // Sync content with editor when content state changes (for undo/redo)
  useEffect(() => {
    if (editorRef.current && isInitializedRef.current) {
      // Only update if content is different from current editor content
      if (editorRef.current.innerHTML !== content) {
        // Save selection before updating content
        saveSelection();
        editorRef.current.innerHTML = content;
        
        // Restore selection after content update
        setTimeout(() => {
          restoreSelection();
        }, 0);
      }
    }
  }, [content, saveSelection, restoreSelection]);

  useEffect(() => {
    const handleSelectionChange = () => {
      if (hasFocus) {
        updateFormatState();
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, [hasFocus, updateFormatState]);

  return {
    content,
    editorRef,
    hasFocus,
    execCommand,
    insertText,
    handleInput,
    handleFocus,
    handleBlur,
    updateContent,
    undo,
    redo,
    canUndo,
    canRedo,
    formatState,
  };
};