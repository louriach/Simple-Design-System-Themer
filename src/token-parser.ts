export interface DesignToken {
  name: string;
  category: string;
  subcategory?: string;
  collection?: string; // New field for variable collections
  value: string;
  type: 'color' | 'size' | 'typography' | 'effect';
  isPrimitive: boolean;
  description?: string;
}

export interface TokenCategory {
  name: string;
  tokens: DesignToken[];
  subcategories?: Record<string, DesignToken[]>;
  collections?: Record<string, DesignToken[]>; // New field for collections
}

export interface ParsedTokens {
  colors: TokenCategory;
  typography: TokenCategory;
  sizes: TokenCategory;
  effects: TokenCategory;
}

/**
 * Parses the SDS theme.css file to extract all design tokens
 */
export function parseDesignTokens(cssContent: string): ParsedTokens {
  const tokens: DesignToken[] = [];
  
  // Extract CSS custom properties using regex
  const cssVarRegex = /--([^:]+):\s*([^;]+);/g;
  let match;
  
  while ((match = cssVarRegex.exec(cssContent)) !== null) {
    const [, name, value] = match;
    const cleanName = name.trim();
    const cleanValue = value.trim();
    
    // Skip if not an sds token
    if (!cleanName.startsWith('sds-')) continue;
    
    const token = categorizeToken(cleanName, cleanValue);
    if (token) {
      tokens.push(token);
    }
  }
  
  return groupTokensByCategory(tokens);
}

function categorizeToken(name: string, value: string): DesignToken | null {
  const parts = name.split('-');
  
  if (parts.length < 2) return null;
  
  const [, category] = parts;
  
  let type: DesignToken['type'];
  let tokenCategory: string;
  let subcategory: string | undefined;
  let collection: string | undefined;
  
  // Determine token type, category, and collection
  if (category === 'color') {
    type = 'color';
    tokenCategory = 'color';
    subcategory = parts[2];
    
    // Determine color collection
    if (parts.length >= 4 && !value.includes('var(--')) {
      // Primitive colors (e.g., sds-color-brand-100)
      collection = 'Primitives';
    } else if (subcategory === 'background') {
      collection = 'Background';
    } else if (subcategory === 'border') {
      collection = 'Border';
    } else if (subcategory === 'text') {
      collection = 'Text';
    } else if (subcategory === 'icon') {
      collection = 'Icon';
    } else {
      collection = 'Primitives';
    }
  } else if (category === 'size') {
    type = 'size';
    tokenCategory = 'size';
    subcategory = parts[2];
    
    // Determine size collection
    if (subcategory === 'radius') {
      collection = 'Radius';
    } else if (subcategory === 'space') {
      collection = 'Space';
    } else if (subcategory === 'stroke') {
      collection = 'Stroke';
    } else if (subcategory === 'depth') {
      collection = 'Depth';
    } else if (subcategory === 'blur') {
      collection = 'Blur';
    } else {
      collection = 'Other';
    }
  } else if (category === 'typography') {
    type = 'typography';
    tokenCategory = 'typography';
    subcategory = parts[2];
    
    // Determine typography collection
    if (subcategory === 'family') {
      collection = 'Font Families';
    } else if (subcategory === 'scale') {
      collection = 'Font Scales';
    } else if (subcategory === 'weight') {
      collection = 'Font Weights';
    } else if (parts[2] === 'body') {
      collection = 'Body';
    } else if (parts[2] === 'heading') {
      collection = 'Heading';
    } else if (parts[2] === 'title') {
      collection = 'Title';
    } else if (parts[2] === 'subtitle') {
      collection = 'Subtitle';
    } else if (parts[2] === 'subheading') {
      collection = 'Subheading';
    } else if (parts[2] === 'code') {
      collection = 'Code';
    } else {
      collection = 'Other';
    }
  } else if (category === 'font') {
    type = 'typography';
    tokenCategory = 'typography';
    subcategory = 'composite';
    collection = 'Composite Fonts';
  } else if (category === 'effects') {
    type = 'effect';
    tokenCategory = 'effects';
    subcategory = parts[2];
    
    // Determine effects collection
    if (parts[3] === 'drop' && parts[4] === 'shadow') {
      collection = 'Drop Shadows';
    } else if (parts[3] === 'inner' && parts[4] === 'shadow') {
      collection = 'Inner Shadows';
    } else if (parts[3] === 'backdrop' || parts[3] === 'filter') {
      collection = 'Filters';
    } else {
      collection = 'Other';
    }
  } else {
    return null;
  }
  
  // Check if it's a primitive token (doesn't reference other variables)
  const isPrimitive = !value.includes('var(--');
  
  return {
    name,
    category: tokenCategory,
    subcategory,
    collection,
    value,
    type,
    isPrimitive,
    description: generateDescription(name, subcategory)
  };
}

function generateDescription(name: string, subcategory?: string): string {
  const parts = name.split('-');
  const humanName = parts.slice(1).join(' ').replace(/([a-z])([A-Z])/g, '$1 $2');
  
  if (subcategory) {
    return `${subcategory} ${humanName}`;
  }
  
  return humanName;
}

function groupTokensByCategory(tokens: DesignToken[]): ParsedTokens {
  const result: ParsedTokens = {
    colors: { name: 'Colors', tokens: [] },
    typography: { name: 'Typography', tokens: [] },
    sizes: { name: 'Sizes', tokens: [] },
    effects: { name: 'Effects', tokens: [] }
  };
  
  for (const token of tokens) {
    switch (token.type) {
      case 'color':
        result.colors.tokens.push(token);
        break;
      case 'typography':
        result.typography.tokens.push(token);
        break;
      case 'size':
        result.sizes.tokens.push(token);
        break;
      case 'effect':
        result.effects.tokens.push(token);
        break;
    }
  }
  
  // Group tokens by subcategory and collection within each category
  for (const category of Object.values(result)) {
    category.subcategories = {};
    category.collections = {};
    
    for (const token of category.tokens) {
      // Group by subcategory
      if (token.subcategory) {
        if (!category.subcategories[token.subcategory]) {
          category.subcategories[token.subcategory] = [];
        }
        category.subcategories[token.subcategory].push(token);
      }
      
      // Group by collection
      if (token.collection) {
        if (!category.collections[token.collection]) {
          category.collections[token.collection] = [];
        }
        category.collections[token.collection].push(token);
      }
    }
  }
  
  return result;
}

/**
 * Generates new CSS with updated token values
 */
export function generateUpdatedCSS(
  originalCSS: string, 
  tokenUpdates: Record<string, string>
): string {
  let updatedCSS = originalCSS;
  
  for (const [tokenName, newValue] of Object.entries(tokenUpdates)) {
    const regex = new RegExp(`(--${tokenName}:\\s*)[^;]+`, 'g');
    updatedCSS = updatedCSS.replace(regex, `$1${newValue}`);
  }
  
  return updatedCSS;
}

/**
 * Extracts color palette information for color picker components
 */
export function extractColorPalette(tokens: DesignToken[]): Record<string, string[]> {
  const palette: Record<string, string[]> = {};
  
  const colorTokens = tokens.filter(t => t.type === 'color' && t.isPrimitive);
  
  for (const token of colorTokens) {
    const parts = token.name.split('-');
    if (parts.length >= 3) {
      const colorName = parts[2]; // brand, gray, red, etc.
      if (!palette[colorName]) {
        palette[colorName] = [];
      }
      
      // Extract hex values only
      if (token.value.startsWith('#')) {
        palette[colorName].push(token.value);
      }
    }
  }
  
  return palette;
} 