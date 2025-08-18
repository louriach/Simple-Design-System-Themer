import { oklch, formatHex, interpolate, wcagContrast } from 'culori';

/**
 * Extract lightness values from actual SDS color palettes to maintain consistent progression
 */
function extractSDSLightnessValues(): Record<string, number> {
  // Actual SDS red palette values for analysis
  const sdsRed = {
    100: '#fee9e7',
    200: '#fdd3d0', 
    300: '#fcb3ad',
    400: '#f4776a',
    500: '#ec221f',
    600: '#c00f0c',
    700: '#900b09',
    800: '#690807',
    900: '#4d0b0a',
    1000: '#300603'
  };
  
  const lightnessValues: Record<string, number> = {};
  
  Object.entries(sdsRed).forEach(([shade, hex]) => {
    try {
      const color = oklch(hex);
      if (color && typeof color.l === 'number') {
        lightnessValues[shade] = color.l;
      } else {
        throw new Error(`Invalid OKLCH conversion for ${hex}`);
      }
    } catch (error) {
      console.warn(`Failed to parse ${hex} for shade ${shade}, using fallback`);
      // Fallback to approximated values
      const fallbacks: Record<string, number> = {
        100: 0.95, 200: 0.90, 300: 0.82, 400: 0.70, 500: 0.55,
        600: 0.45, 700: 0.35, 800: 0.25, 900: 0.15, 1000: 0.08
      };
      lightnessValues[shade] = fallbacks[shade] || 0.5;
    }
  });
  
  console.log('Extracted SDS lightness values:', lightnessValues);
  return lightnessValues;
}

/**
 * Check if a color combination meets accessibility contrast requirements
 */
function meetsContrastRequirements(
  foreground: string, 
  background: string, 
  level: 'AA' | 'AAA'
): boolean {
  const contrastRatio = wcagContrast(foreground, background);
  const requiredRatio = level === 'AAA' ? 7 : 4.5;
  return contrastRatio >= requiredRatio;
}

/**
 * Adjust color lightness to meet contrast requirements
 */
function adjustForContrast(
  baseColor: any, 
  referenceColor: string, 
  level: 'AA' | 'AAA',
  shouldBeLighter: boolean = true
): string {
  const requiredRatio = level === 'AAA' ? 7 : 4.5;
  let adjustedColor = { ...baseColor };
  
  // Try adjusting lightness in steps
  const step = shouldBeLighter ? 0.05 : -0.05;
  const maxIterations = 20;
  
  for (let i = 0; i < maxIterations; i++) {
    const testHex = formatHex(adjustedColor);
    if (testHex && wcagContrast(testHex, referenceColor) >= requiredRatio) {
      return testHex;
    }
    
    adjustedColor.l = Math.max(0, Math.min(1, adjustedColor.l + step));
  }
  
  return formatHex(adjustedColor) || formatHex(baseColor) || '#000000';
}

/**
 * Generate a 10-shade palette (100-1000) using OKLCH color space
 * with lightness progression extracted from actual SDS palettes
 */
export function generateOKLCHPalette(
  hexColor: string, 
  accessibilityLevel: 'AA' | 'AAA' = 'AA'
): Record<string, string> {
  try {
    // Convert hex to OKLCH
    const baseColor = oklch(hexColor);
    
    if (!baseColor) {
      throw new Error(`Invalid color: ${hexColor}`);
    }

    const palette: Record<string, string> = {};
    
    // Use actual SDS lightness progression for consistent results
    const lightnessValues = extractSDSLightnessValues();

    // Generate each shade by adjusting lightness
    Object.entries(lightnessValues).forEach(([shade, lightness]) => {
      const shadeColor = {
        ...baseColor,
        l: lightness
      };
      
      const hexValue = formatHex(shadeColor);
      palette[shade] = hexValue || hexColor; // Fallback to original if conversion fails
      
      if (shade === '100') {
        console.log(`Generated ${hexColor} shade-${shade}: ${hexValue} (lightness: ${lightness.toFixed(3)})`);
      }
    });

    return palette;
    
  } catch (error) {
    console.warn(`Failed to generate OKLCH palette for ${hexColor}:`, error);
    
    // Fallback: Generate a simple HSL-based palette
    return generateFallbackPalette(hexColor);
  }
}

/**
 * Fallback palette generator using simple HSL adjustments
 */
function generateFallbackPalette(hexColor: string): Record<string, string> {
  // Simple lightness adjustments as fallback
  const lightnessAdjustments = {
    100: 40,   // Much lighter
    200: 30,   // Lighter
    300: 20,   // Light
    400: 10,   // Slightly light
    500: 0,    // Original
    600: -10,  // Slightly dark
    700: -20,  // Dark
    800: -30,  // Darker
    900: -40,  // Much darker
    1000: -50  // Darkest
  };

  const palette: Record<string, string> = {};
  
  Object.entries(lightnessAdjustments).forEach(([shade, adjustment]) => {
    // Simple approximation - this is just a fallback
    palette[shade] = hexColor; // In a real fallback, you'd do HSL adjustments
  });

  return palette;
}

/**
 * Generate palettes for all brand colors
 */
export interface BrandPalettes {
  brand: Record<string, string>;
  green: Record<string, string>;
  yellow: Record<string, string>;
  red: Record<string, string>;
}

export function generateAllBrandPalettes(colors: {
  mainColor: string;
  greenColor: string;
  yellowColor: string;
  redColor: string;
}, accessibilityLevel: 'AA' | 'AAA' = 'AA'): BrandPalettes {
  return {
    brand: generateOKLCHPalette(colors.mainColor, accessibilityLevel),
    green: generateOKLCHPalette(colors.greenColor, accessibilityLevel),
    yellow: generateOKLCHPalette(colors.yellowColor, accessibilityLevel),
    red: generateOKLCHPalette(colors.redColor, accessibilityLevel)
  };
}

/**
 * Generate CSS variables from brand palettes
 */
export function generateCSSFromPalettes(
  palettes: BrandPalettes,
  fontFamilySans: string = 'Inter',
  fontFamilySerif: string = 'Georgia',
  fontFamilyMono: string = 'Monaco',
  typographyMappings: Record<string, 'sans' | 'serif' | 'mono'> = {
    'sds-typography-body-font-family': 'sans',
    'sds-typography-heading-font-family': 'sans',
    'sds-typography-subheading-font-family': 'sans',
    'sds-typography-subtitle-font-family': 'serif',
    'sds-typography-title-page-font-family': 'serif',
    'sds-typography-title-hero-font-family': 'serif',
    'sds-typography-code-font-family': 'mono'
  },
  baseFontSize: number = 16,
  accessibilityLevel: 'AA' | 'AAA' = 'AA'
): string {
  const css = [':root {'];
  
  // Color primitives
  Object.entries(palettes.brand).forEach(([shade, color]) => {
    css.push(`  --sds-color-brand-${shade}: ${color};`);
  });
  
  Object.entries(palettes.green).forEach(([shade, color]) => {
    css.push(`  --sds-color-green-${shade}: ${color};`);
  });
  
  Object.entries(palettes.yellow).forEach(([shade, color]) => {
    css.push(`  --sds-color-yellow-${shade}: ${color};`);
  });
  
  Object.entries(palettes.red).forEach(([shade, color]) => {
    css.push(`  --sds-color-red-${shade}: ${color};`);
  });
  
  // Typography primitives
  css.push('');
  css.push('  /* Typography primitives */');
  css.push(`  --sds-typography-family-sans: "${fontFamilySans}", sans-serif;`);
  css.push(`  --sds-typography-family-serif: "${fontFamilySerif}", serif;`);
  css.push(`  --sds-typography-family-mono: "${fontFamilyMono}", monospace;`);
  
  // Font size scale based on baseFontSize
  const scale = baseFontSize / 16; // Relative to default 16px
  css.push(`  --sds-typography-scale-01: ${0.75 * scale}rem;`);
  css.push(`  --sds-typography-scale-02: ${0.875 * scale}rem;`);
  css.push(`  --sds-typography-scale-03: ${1 * scale}rem;`);
  css.push(`  --sds-typography-scale-04: ${1.25 * scale}rem;`);
  css.push(`  --sds-typography-scale-05: ${1.5 * scale}rem;`);
  css.push(`  --sds-typography-scale-06: ${2 * scale}rem;`);
  css.push(`  --sds-typography-scale-07: ${2.5 * scale}rem;`);
  css.push(`  --sds-typography-scale-08: ${3 * scale}rem;`);
  css.push(`  --sds-typography-scale-09: ${4 * scale}rem;`);
  css.push(`  --sds-typography-scale-10: ${4.5 * scale}rem;`);

  // Typography semantic tokens that reference the mapped families
  css.push('');
  css.push('  /* Typography semantic tokens */');
  Object.entries(typographyMappings).forEach(([styleToken, fontCategory]) => {
    css.push(`  --${styleToken}: var(--sds-typography-family-${fontCategory});`);
  });

  // Font shorthand tokens (used by components) - now use semantic family tokens
  css.push('');
  css.push('  /* Font shorthand tokens */');
  css.push(`  --sds-font-body-base: normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);`);
  css.push(`  --sds-font-body-strong: normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);`);
  css.push(`  --sds-font-heading: normal var(--sds-typography-heading-font-weight) var(--sds-typography-heading-size-base) var(--sds-typography-heading-font-family);`);
  css.push(`  --sds-font-subheading: normal var(--sds-typography-subheading-font-weight) var(--sds-typography-subheading-size-medium) var(--sds-typography-subheading-font-family);`);
  css.push(`  --sds-font-title-page: normal var(--sds-typography-title-page-font-weight) var(--sds-typography-title-page-size-base) var(--sds-typography-title-page-font-family);`);
  css.push(`  --sds-font-body-code: normal var(--sds-typography-code-font-weight) var(--sds-typography-code-size-base) var(--sds-typography-code-font-family);`);

  // Semantic tokens that reference the primitives
  css.push('');
  css.push('  /* Brand semantic tokens */');
  css.push(`  --sds-color-background-brand-default: var(--sds-color-brand-800);`);
  css.push(`  --sds-color-background-brand-secondary: var(--sds-color-brand-700);`);
  css.push(`  --sds-color-background-brand-tertiary: var(--sds-color-brand-100);`);
  css.push(`  --sds-color-background-brand-default-hover: var(--sds-color-brand-900);`);
  css.push(`  --sds-color-background-brand-secondary-hover: var(--sds-color-brand-800);`);
  
  css.push(`  --sds-color-text-brand-default: var(--sds-color-brand-800);`);
  css.push(`  --sds-color-text-brand-secondary: var(--sds-color-brand-700);`);
  css.push(`  --sds-color-text-brand-on-brand: var(--sds-color-brand-100);`);
  
  css.push(`  --sds-color-border-brand-default: var(--sds-color-brand-800);`);
  css.push(`  --sds-color-border-brand-secondary: var(--sds-color-brand-700);`);
  css.push(`  --sds-color-border-brand-default-hover: var(--sds-color-brand-900);`);
  
  css.push(`  --sds-color-icon-brand-default: var(--sds-color-brand-800);`);
  css.push(`  --sds-color-icon-brand-secondary: var(--sds-color-brand-700);`);
  css.push(`  --sds-color-icon-brand-on-brand: var(--sds-color-brand-100);`);

  // Positive/Success semantic tokens
  css.push('');
  css.push('  /* Positive/Success semantic tokens */');
  css.push(`  --sds-color-background-positive-default: var(--sds-color-green-600);`);
  css.push(`  --sds-color-text-positive-default: var(--sds-color-green-700);`);
  css.push(`  --sds-color-border-positive-default: var(--sds-color-green-600);`);
  
  // Warning semantic tokens
  css.push('');
  css.push('  /* Warning semantic tokens */');
  css.push(`  --sds-color-background-warning-default: var(--sds-color-yellow-500);`);
  css.push(`  --sds-color-text-warning-default: var(--sds-color-yellow-800);`);
  css.push(`  --sds-color-border-warning-default: var(--sds-color-yellow-600);`);
  
  // Danger semantic tokens
  css.push('');
  css.push('  /* Danger semantic tokens - complete set for Button and Notification components */');
  css.push(`  --sds-color-background-danger-default: var(--sds-color-red-600);`);
  css.push(`  --sds-color-background-danger-hover: var(--sds-color-red-700);`);
  css.push(`  --sds-color-background-danger-tertiary: var(--sds-color-red-100);`);
  css.push(`  --sds-color-background-danger-tertiary-hover: var(--sds-color-red-200);`);
  css.push(`  --sds-color-text-danger-default: var(--sds-color-red-700);`);
  css.push(`  --sds-color-text-danger-on-danger: var(--sds-color-red-100);`);
  css.push(`  --sds-color-text-danger-on-danger-tertiary: var(--sds-color-red-800);`);
  css.push(`  --sds-color-border-danger-default: var(--sds-color-red-600);`);
  css.push(`  --sds-color-border-danger-secondary: var(--sds-color-red-500);`);
  css.push(`  --sds-color-icon-danger-on-danger-tertiary: var(--sds-color-red-700);`);
  
  css.push('}');
  
  return css.join('\n');
}

/**
 * Generate token export format for Figma plugin
 */
export function generateTokenExport(
  palettes: BrandPalettes,
  fontFamilySans: string = 'Inter',
  fontFamilySerif: string = 'Georgia',
  fontFamilyMono: string = 'Monaco',
  typographyMappings: Record<string, 'sans' | 'serif' | 'mono'> = {
    'sds-typography-body-font-family': 'sans',
    'sds-typography-heading-font-family': 'sans',
    'sds-typography-subheading-font-family': 'sans',
    'sds-typography-subtitle-font-family': 'serif',
    'sds-typography-title-page-font-family': 'serif',
    'sds-typography-title-hero-font-family': 'serif',
    'sds-typography-code-font-family': 'mono'
  },
  baseFontSize: number = 16,
  accessibilityLevel: 'AA' | 'AAA' = 'AA'
): any {
  const tokens: any = {};
  
  // Add color primitive tokens
  Object.entries(palettes.brand).forEach(([shade, color]) => {
    tokens[`sds-color-brand-${shade}`] = {
      originalValue: '', // Will be filled from existing tokens
      currentValue: color,
      isModified: true,
      type: 'color',
      collection: 'Color Primitives',
      isPrimitive: true
    };
  });
  
  // Add other color palettes...
  Object.entries(palettes.green).forEach(([shade, color]) => {
    tokens[`sds-color-green-${shade}`] = {
      originalValue: '',
      currentValue: color,
      isModified: true,
      type: 'color',
      collection: 'Color Primitives',
      isPrimitive: true
    };
  });
  
  Object.entries(palettes.yellow).forEach(([shade, color]) => {
    tokens[`sds-color-yellow-${shade}`] = {
      originalValue: '',
      currentValue: color,
      isModified: true,
      type: 'color',
      collection: 'Color Primitives',
      isPrimitive: true
    };
  });
  
  Object.entries(palettes.red).forEach(([shade, color]) => {
    tokens[`sds-color-red-${shade}`] = {
      originalValue: '',
      currentValue: color,
      isModified: true,
      type: 'color',
      collection: 'Color Primitives',
      isPrimitive: true
    };
  });
  
  // Add typography tokens
  tokens['sds-typography-family-sans'] = {
    originalValue: 'Inter',
    currentValue: `"${fontFamilySans}", sans-serif`,
    isModified: true,
    type: 'string',
    collection: 'Typography Primitives',
    isPrimitive: true
  };
  
  tokens['sds-typography-family-serif'] = {
    originalValue: 'noto serif',
    currentValue: `"${fontFamilySerif}", serif`,
    isModified: true,
    type: 'string',
    collection: 'Typography Primitives',
    isPrimitive: true
  };
  
  tokens['sds-typography-family-mono'] = {
    originalValue: 'roboto mono',
    currentValue: `"${fontFamilyMono}", monospace`,
    isModified: true,
    type: 'string',
    collection: 'Typography Primitives',
    isPrimitive: true
  };

  // Add typography semantic tokens that reference the mapped families
  const typographySemantics: Record<string, string> = {};
  Object.entries(typographyMappings).forEach(([styleToken, fontCategory]) => {
    typographySemantics[styleToken] = `var(--sds-typography-family-${fontCategory})`;
  });
  
  // Add font shorthand tokens  
  const fontShorthands = {
    'sds-font-body-base': 'normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family)',
    'sds-font-body-strong': 'normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family)',
    'sds-font-heading': 'normal var(--sds-typography-heading-font-weight) var(--sds-typography-heading-size-base) var(--sds-typography-heading-font-family)',
    'sds-font-subheading': 'normal var(--sds-typography-subheading-font-weight) var(--sds-typography-subheading-size-medium) var(--sds-typography-subheading-font-family)',
    'sds-font-title-page': 'normal var(--sds-typography-title-page-font-weight) var(--sds-typography-title-page-size-base) var(--sds-typography-title-page-font-family)',
    'sds-font-body-code': 'normal var(--sds-typography-code-font-weight) var(--sds-typography-code-size-base) var(--sds-typography-code-font-family)'
  };
  
  // Combine all typography semantics
  const allTypographySemantics = { ...typographySemantics, ...fontShorthands };

  // Add typography semantic tokens to the export
  Object.entries(allTypographySemantics).forEach(([tokenName, aliasValue]) => {
    tokens[tokenName] = {
      originalValue: '',
      currentValue: aliasValue,
      isModified: true,
      type: 'string',
      collection: 'Typography Semantics',
      isPrimitive: false,
      isAlias: true
    };
  });
  
  // Add font scale tokens
  const scale = baseFontSize / 16;
  const fontScales = [0.75, 0.875, 1, 1.25, 1.5, 2, 2.5, 3, 4, 4.5];
  fontScales.forEach((multiplier, index) => {
    const scaleNumber = index < 9 ? `0${index + 1}` : `${index + 1}`;
    tokens[`sds-typography-scale-${scaleNumber}`] = {
      originalValue: `${multiplier}rem`,
      currentValue: `${multiplier * scale}rem`,
      isModified: true,
      type: 'size',
      collection: 'Typography Primitives',
      isPrimitive: true
    };
  });

  // Add semantic tokens that reference the brand primitives
  // These are the downstream effects that should update when brand colors change
  const semanticTokens = {
    // Background semantic tokens
    'sds-color-background-brand-default': `var(--sds-color-brand-800)`,
    'sds-color-background-brand-secondary': `var(--sds-color-brand-700)`,
    'sds-color-background-brand-tertiary': `var(--sds-color-brand-100)`,
    'sds-color-background-brand-default-hover': `var(--sds-color-brand-900)`,
    'sds-color-background-brand-secondary-hover': `var(--sds-color-brand-800)`,
    
    // Text semantic tokens  
    'sds-color-text-brand-default': `var(--sds-color-brand-800)`,
    'sds-color-text-brand-secondary': `var(--sds-color-brand-700)`,
    'sds-color-text-brand-on-brand': `var(--sds-color-brand-100)`,
    
    // Border semantic tokens
    'sds-color-border-brand-default': `var(--sds-color-brand-800)`,
    'sds-color-border-brand-secondary': `var(--sds-color-brand-700)`,
    'sds-color-border-brand-default-hover': `var(--sds-color-brand-900)`,
    
    // Icon semantic tokens
    'sds-color-icon-brand-default': `var(--sds-color-brand-800)`,
    'sds-color-icon-brand-secondary': `var(--sds-color-brand-700)`,
    'sds-color-icon-brand-on-brand': `var(--sds-color-brand-100)`,

    // Similar patterns for other colors (green, yellow, red)
    'sds-color-background-positive-default': `var(--sds-color-green-600)`,
    'sds-color-text-positive-default': `var(--sds-color-green-700)`,
    'sds-color-border-positive-default': `var(--sds-color-green-600)`,
    
    'sds-color-background-warning-default': `var(--sds-color-yellow-500)`,
    'sds-color-text-warning-default': `var(--sds-color-yellow-800)`,
    'sds-color-border-warning-default': `var(--sds-color-yellow-600)`,
    
    // Danger tokens - complete set for Button and Notification components
    'sds-color-background-danger-default': `var(--sds-color-red-600)`,
    'sds-color-background-danger-hover': `var(--sds-color-red-700)`,
    'sds-color-background-danger-tertiary': `var(--sds-color-red-100)`,
    'sds-color-background-danger-tertiary-hover': `var(--sds-color-red-200)`,
    'sds-color-text-danger-default': `var(--sds-color-red-700)`,
    'sds-color-text-danger-on-danger': `var(--sds-color-red-100)`,
    'sds-color-text-danger-on-danger-tertiary': `var(--sds-color-red-800)`,
    'sds-color-border-danger-default': `var(--sds-color-red-600)`,
    'sds-color-border-danger-secondary': `var(--sds-color-red-500)`,
    'sds-color-icon-danger-on-danger-tertiary': `var(--sds-color-red-700)`
  };

  // Add semantic tokens to the export
  Object.entries(semanticTokens).forEach(([tokenName, aliasValue]) => {
    tokens[tokenName] = {
      originalValue: '', // Will be filled from existing tokens
      currentValue: aliasValue,
      isModified: true,
      type: 'color',
      collection: 'Color Semantics',
      isPrimitive: false,
      isAlias: true
    };
  });
  
  return {
    metadata: {
      exportType: 'figma-plugin',
      version: '1.0',
      source: 'Simple Design System Quick Generator',
      exportedAt: new Date().toISOString(),
      totalTokens: Object.keys(tokens).length,
      modifiedTokens: Object.keys(tokens).length,
      exportedTokens: Object.keys(tokens).length
    },
    tokens
  };
}
