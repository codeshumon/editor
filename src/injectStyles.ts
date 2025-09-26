export const injectStyles = (): void => {
  if (typeof document === 'undefined') return;
  
  // Check if styles are already injected
  if (document.getElementById('rich-text-editor-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'rich-text-editor-styles';
  style.textContent = `
    /* Basic editor styles will be injected here */
    .text-editor {
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .text-editor__content {
      min-height: 200px;
      padding: 16px;
      outline: none;
    }
    
    .text-editor__content:focus {
      border-color: #007acc;
    }
    
    .toolbar {
      display: flex;
      gap: 8px;
      padding: 8px;
      border-bottom: 1px solid #ddd;
      background: #f5f5f5;
    }
  `;
  
  document.head.appendChild(style);
};