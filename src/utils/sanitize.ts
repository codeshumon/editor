export const sanitizeHTML = (html: string): string => {
  if (typeof document === 'undefined') {
    return html;
  }

  const div = document.createElement('div');
  div.innerHTML = html;
  
  const allowedTags = [
    'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'em', 'u', 's',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'br', 'a'
  ];
  
  // Use type assertion or more specific typing
  const allowedAttributes: Record<string, string[]> = {
    a: ['href', 'title', 'target'],
    '*': ['class', 'style']
  };
  
  const walk = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as Element;
      const tagName = element.tagName.toLowerCase();
      
      // Use type assertion for the index access
      const tagAttrs = allowedAttributes[tagName] as string[] | undefined;
      const globalAttrs = allowedAttributes['*'] as string[] | undefined;
      
      if (!allowedTags.includes(tagName)) {
        element.outerHTML = element.innerHTML;
        return;
      }
      
      const attributes = Array.from(element.attributes);
      for (const attr of attributes) {
        const isAllowed = tagAttrs?.includes(attr.name) || globalAttrs?.includes(attr.name);
        if (!isAllowed) {
          element.removeAttribute(attr.name);
        }
      }
      
      if (tagName === 'a') {
        const href = element.getAttribute('href');
        if (href && !href.startsWith('http://') && !href.startsWith('https://')) {
          element.removeAttribute('href');
        }
      }
    }
    
    for (const child of Array.from(node.childNodes)) {
      walk(child);
    }
  };
  
  walk(div);
  return div.innerHTML;
};