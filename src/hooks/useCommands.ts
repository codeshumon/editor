import { useCallback } from 'react';
import { CommandResult } from '../types/commands.types';
import { execCommand, formatBlock } from '../utils/commands';

export const useCommands = () => {
  const executeCommand = useCallback((command: string, value?: string): CommandResult => {
    if (typeof document === 'undefined') {
      return { success: false, error: 'Document not available' };
    }

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      return { success: false, error: 'No text selected' };
    }

    try {
      if (command === 'formatBlock' && value) {
        return formatBlock(value);
      }
      return execCommand(command, value);
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Command execution failed' 
      };
    }
  }, []);

  return { executeCommand };
};