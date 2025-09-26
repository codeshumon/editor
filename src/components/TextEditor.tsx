import React, { useEffect, useState, useCallback } from 'react';
import { useEditor } from '../hooks/useEditor';
import Toolbar from './Toolbar';
import { classNames } from '../utils/helpers';
import '../styles/TextEditor.css';
import { TextEditorProps } from '../types/editor.types';

const TextEditor: React.FC<TextEditorProps> = ({
  initialContent = '',
  onContentChange,
  toolbarItems,
  theme = 'default',
  className,
  placeholder = 'Start typing...',
  readOnly = false,
  showToolbar = true,
  style,
  minHeight = 200,
  maxHeight,
  autoFocus = false,
  sanitize,
}) => {
  const {
    content,
    editorRef,
    execCommand,
    handleInput,
    handleFocus,
    handleBlur,
    updateContent,
    undo,
    redo,
    canUndo,
    canRedo,
    formatState,
  } = useEditor({
    initialContent,
    onContentChange,
    autoFocus,
    sanitize,
  });

  const [isEmpty, setIsEmpty] = useState(!initialContent);
  const [isInitialized, setIsInitialized] = useState(false);

  const checkEmptyState = useCallback(() => {
    if (editorRef.current) {
      const textContent = editorRef.current.textContent?.trim();
      const isActuallyEmpty = !textContent || textContent === '';
      setIsEmpty(isActuallyEmpty);
    }
  }, [editorRef]);

  const handleEditorInput = (e: React.FormEvent<HTMLDivElement>) => {
    handleInput();
    checkEmptyState();
  };

  const handleEditorFocus = () => {
    handleFocus();
    
    if (!isInitialized && isEmpty && editorRef.current) {
      setTimeout(() => {
        moveCursorToEnd();
      }, 10);
    }
  };

  const handleEditorBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    handleBlur();
    checkEmptyState();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    
    document.execCommand('insertText', false, text);
    
    handleInput();
    checkEmptyState();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      document.execCommand('insertText', false, '    ');
    }
    
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((e.key === 'y') || (e.key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    }
  };

  const moveCursorToEnd = useCallback(() => {
    if (!editorRef.current) return;
    
    const editor = editorRef.current;
    const selection = window.getSelection();
    
    if (selection) {
      const range = document.createRange();
      
      range.selectNodeContents(editor);
      range.collapse(false);
      
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }, [editorRef]);

  useEffect(() => {
    if (editorRef.current && !isInitialized) {
      if (initialContent) {
        editorRef.current.innerHTML = initialContent;
        updateContent(initialContent);
      }
      checkEmptyState();
      setIsInitialized(true);
      
      if (autoFocus) {
        setTimeout(() => {
          if (editorRef.current) {
            editorRef.current.focus();
            if (isEmpty) {
              moveCursorToEnd();
            }
          }
        }, 100);
      }
    }
  }, [initialContent, autoFocus, isInitialized, moveCursorToEnd, updateContent, checkEmptyState, isEmpty]);

  useEffect(() => {
    checkEmptyState();
  }, [content, checkEmptyState]);

  const editorStyle: React.CSSProperties = {
    minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
    maxHeight: maxHeight ? (typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight) : undefined,
    ...style,
  };

  return (
    <div 
      className={classNames(
        'text-editor',
        `text-editor--${theme}`,
        readOnly && 'text-editor--readonly',
        isEmpty && 'text-editor--empty',
        className
      )}
      style={editorStyle}
    >
      {showToolbar && !readOnly && (
        <Toolbar 
          onCommand={execCommand}
          items={toolbarItems}
          formatState={formatState}
          canUndo={canUndo}
          canRedo={canRedo}
        />
      )}
      
      <div className="text-editor__wrapper">
        <div
          ref={editorRef}
          className="text-editor__content"
          contentEditable={!readOnly}
          onInput={handleEditorInput}
          onFocus={handleEditorFocus}
          onBlur={handleEditorBlur}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          role="textbox"
          aria-multiline="true"
          aria-label="Text editor"
          aria-placeholder={placeholder}
          suppressContentEditableWarning
        />
        
        {isEmpty && (
          <div 
            className="text-editor__placeholder"
            aria-hidden="true"
            onClick={() => {
              if (editorRef.current && !readOnly) {
                editorRef.current.focus();
                moveCursorToEnd();
              }
            }}
          >
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextEditor;