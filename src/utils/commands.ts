import { CommandResult } from '../types/commands.types';

export const execCommand = (command: string, value?: string): CommandResult => {
  try {
    document.execCommand(command, false, value);
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};

export const formatBlock = (tagName: string): CommandResult => {
  return execCommand('formatBlock', `<${tagName}>`);
};

export const createLink = (url: string): CommandResult => {
  return execCommand('createLink', url);
};

export const insertHTML = (html: string): CommandResult => {
  return execCommand('insertHTML', html);
};