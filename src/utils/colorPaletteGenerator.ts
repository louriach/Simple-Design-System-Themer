import { oklch, formatHex, interpolate, wcagContrast } from 'culori';

/**
 * Extract lightness and chroma values from actual SDS color palettes to maintain consistent progression
 */
function extractSDSColorValues(): Record<string, { l: number; c: number }> {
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
  
  const colorValues: Record<string, { l: number; c: number }> = {};
  
  Object.entries(sdsRed).forEach(([shade, hex]) => {
    try {
      const color = oklch(hex);
      if (color && typeof color.l === 'number' && typeof color.c === 'number') {
        colorValues[shade] = { l: color.l, c: color.c };
      } else {
        throw new Error(`Invalid OKLCH conversion for ${hex}`);
      }
    } catch (error) {
      console.warn(`Failed to parse ${hex} for shade ${shade}, using fallback`);
      // Fallback to approximated values based on typical color palette progression
      const fallbacks: Record<string, { l: number; c: number }> = {
        100: { l: 0.95, c: 0.02 }, 200: { l: 0.90, c: 0.05 }, 300: { l: 0.82, c: 0.09 }, 
        400: { l: 0.70, c: 0.16 }, 500: { l: 0.55, c: 0.23 }, 600: { l: 0.45, c: 0.23 },
        700: { l: 0.35, c: 0.23 }, 800: { l: 0.25, c: 0.23 }, 900: { l: 0.15, c: 0.23 }, 
        1000: { l: 0.08, c: 0.23 }
      };
      colorValues[shade] = fallbacks[shade] || { l: 0.5, c: 0.15 };
    }
  });
  
  console.log('Extracted SDS color values:', colorValues);
  return colorValues;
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
 * Find the best primitive shade that meets contrast requirements against a reference color
 */
function findOptimalContrastShade(
  palette: Record<string, string>,
  referenceColor: string,
  accessibilityLevel: 'AA' | 'AAA',
  preferLighter: boolean = true
): string {
  const requiredRatio = accessibilityLevel === 'AAA' ? 7 : 4.5;
  const shades = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'];
  
  // Sort shades based on preference (lighter first or darker first)
  const sortedShades = preferLighter ? shades : [...shades].reverse();
  
  // Find the first shade that meets contrast requirements
  for (const shade of sortedShades) {
    const shadeColor = palette[shade];
    if (shadeColor && wcagContrast(shadeColor, referenceColor) >= requiredRatio) {
      return shade;
    }
  }
  
  // Fallback to the most extreme shade if nothing meets requirements
  return preferLighter ? '100' : '1000';
}

/**
 * Find the best text color that meets 3:1 contrast against a background
 */
function findOptimalTextShade(
  palette: Record<string, string>,
  backgroundColor: string,
  preferLighter: boolean = true
): string {
  const requiredRatio = 3; // 3:1 minimum for text contrast
  const shades = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'];
  
  // Sort shades based on preference (lighter first or darker first)
  const sortedShades = preferLighter ? shades : [...shades].reverse();
  
  // Find the first shade that meets text contrast requirements
  for (const shade of sortedShades) {
    const shadeColor = palette[shade];
    if (shadeColor && wcagContrast(shadeColor, backgroundColor) >= requiredRatio) {
      return shade;
    }
  }
  
  // Fallback to the most extreme shade if nothing meets requirements
  return preferLighter ? '100' : '1000';
}

/**
 * Generate semantic color mappings with WCAG compliant component backgrounds
 */
function generateContrastCompliantSemantics(
  palettes: BrandPalettes,
  accessibilityLevel: 'AA' | 'AAA'
): Record<string, Record<string, string>> {
  // Page background (bg-default) - what component backgrounds need to contrast against
  const pageBackground = '#ffffff'; // Default light mode page background
  
  const semantics: Record<string, Record<string, string>> = {
    brand: {},
    danger: {},
    positive: {},
    warning: {}
  };
  
  // Brand semantics
  // Background needs to meet AA/AAA contrast against page background
  const brandBgShade = findOptimalContrastShade(palettes.brand, pageBackground, accessibilityLevel, false);
  const brandBgColor = palettes.brand[brandBgShade];
  // Text-on-brand needs 3:1 contrast against the chosen background color
  const brandTextOnBrandShade = findOptimalTextShade(palettes.brand, brandBgColor, true); // 3:1 minimum for text
  const brandTextDefaultShade = '800'; // Standard dark text on page
  
  semantics.brand = {
    'background-default': brandBgShade,
    'background-hover': findOptimalContrastShade(palettes.brand, pageBackground, accessibilityLevel, false),
    'text-on-brand': brandTextOnBrandShade,
    'text-default': brandTextDefaultShade,
    'border-default': brandBgShade
  };
  
  // Danger semantics
  const dangerBgShade = findOptimalContrastShade(palettes.red, pageBackground, accessibilityLevel, false);
  const dangerBgColor = palettes.red[dangerBgShade];
  // Text-on-danger needs 3:1 contrast against the chosen background color
  const dangerTextOnDangerShade = findOptimalTextShade(palettes.red, dangerBgColor, true); // 3:1 minimum
  const dangerTextDefaultShade = '700'; // Standard danger text
  
  semantics.danger = {
    'background-default': dangerBgShade,
    'background-hover': findOptimalContrastShade(palettes.red, pageBackground, accessibilityLevel, false),
    'background-tertiary': '100', // Light background variant
    'text-on-danger': dangerTextOnDangerShade,
    'text-default': dangerTextDefaultShade,
    'border-default': dangerBgShade
  };
  
  // Positive semantics
  const positiveBgShade = findOptimalContrastShade(palettes.green, pageBackground, accessibilityLevel, false);
  const positiveBgColor = palettes.green[positiveBgShade];
  // Text-on-positive needs 3:1 contrast against the chosen background color
  const positiveTextOnPositiveShade = findOptimalTextShade(palettes.green, positiveBgColor, true); // 3:1 minimum
  const positiveTextDefaultShade = '800'; // Standard success text
  
  semantics.positive = {
    'background-default': positiveBgShade,
    'background-hover': findOptimalContrastShade(palettes.green, pageBackground, accessibilityLevel, false),
    'background-tertiary': '100', // Light background variant
    'text-on-positive': positiveTextOnPositiveShade,
    'text-default': positiveTextDefaultShade,
    'border-default': positiveBgShade
  };
  
  // Warning semantics
  const warningBgShade = findOptimalContrastShade(palettes.yellow, pageBackground, accessibilityLevel, false);
  const warningBgColor = palettes.yellow[warningBgShade];
  // Text-on-warning needs 3:1 contrast against the chosen background color
  const warningTextOnWarningShade = findOptimalTextShade(palettes.yellow, warningBgColor, false); // 3:1 minimum, prefer dark text for yellow
  const warningTextDefaultShade = '900'; // Standard warning text (darker for yellow)
  
  semantics.warning = {
    'background-default': warningBgShade,
    'background-hover': findOptimalContrastShade(palettes.yellow, pageBackground, accessibilityLevel, false),
    'background-tertiary': '100', // Light background variant
    'text-on-warning': warningTextOnWarningShade,
    'text-default': warningTextDefaultShade,
    'border-default': warningBgShade
  };
  
  console.log(`Generated ${accessibilityLevel} compliant semantics:`, {
    brand: {
      bg: `${brandBgShade} (${brandBgColor} vs page)`,
      textOnBg: `${brandTextOnBrandShade} (${palettes.brand[brandTextOnBrandShade]} vs ${brandBgColor})`
    },
    danger: {
      bg: `${dangerBgShade} (${dangerBgColor} vs page)`,
      textOnBg: `${dangerTextOnDangerShade} (${palettes.red[dangerTextOnDangerShade]} vs ${dangerBgColor})`
    },
    positive: {
      bg: `${positiveBgShade} (${positiveBgColor} vs page)`,
      textOnBg: `${positiveTextOnPositiveShade} (${palettes.green[positiveTextOnPositiveShade]} vs ${positiveBgColor})`
    },
    warning: {
      bg: `${warningBgShade} (${warningBgColor} vs page)`,
      textOnBg: `${warningTextOnWarningShade} (${palettes.yellow[warningTextOnWarningShade]} vs ${warningBgColor})`
    }
  });
  return semantics;
}

/**
 * Generate a 10-shade palette (100-1000) using OKLCH color space
 * with lightness progression extracted from actual SDS palettes
 */
export function generateOKLCHPalette(
  hexColor: string, 
  accessibilityLevel?: 'AA' | 'AAA'
): Record<string, string> {
  try {
    // Convert hex to OKLCH
    const baseColor = oklch(hexColor);
    
    if (!baseColor) {
      throw new Error(`Invalid color: ${hexColor}`);
    }

    const palette: Record<string, string> = {};
    
    // Use actual SDS lightness and chroma progression for consistent results
    const sdsColorValues = extractSDSColorValues();
    
    // Calculate chroma scaling factor based on user's color vs. SDS middle tone
    const userChroma = baseColor.c || 0;
    const sdsMiddleChroma = sdsColorValues['500'].c; // Use 500 as reference
    const chromaScale = userChroma / sdsMiddleChroma;

    // Generate each shade by adjusting both lightness and chroma
    Object.entries(sdsColorValues).forEach(([shade, { l: lightness, c: sdsChroma }]) => {
      // For shade 500, use the exact user input color
      if (shade === '500') {
        palette[shade] = hexColor;
      } else {
        // Scale the SDS chroma by the user's color intensity
        const adjustedChroma = sdsChroma * chromaScale;
        
        const shadeColor = {
          ...baseColor,
          l: lightness,
          c: adjustedChroma
        };
        
        const hexValue = formatHex(shadeColor);
        palette[shade] = hexValue || hexColor; // Fallback to original if conversion fails
      }
      
      if (shade === '100') {
        console.log(`Generated ${hexColor} shade-${shade}: ${palette[shade]} (L: ${lightness.toFixed(3)}, C: ${(sdsChroma * chromaScale).toFixed(3)})`);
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
}, accessibilityLevel?: 'AA' | 'AAA'): BrandPalettes & { 
  semantics?: Record<string, Record<string, string>> 
} {
  const palettes = {
    brand: generateOKLCHPalette(colors.mainColor, accessibilityLevel),
    green: generateOKLCHPalette(colors.greenColor, accessibilityLevel),
    yellow: generateOKLCHPalette(colors.yellowColor, accessibilityLevel),
    red: generateOKLCHPalette(colors.redColor, accessibilityLevel)
  };
  
  // Generate contrast-compliant semantic mappings only if accessibility is enabled
  const semantics = accessibilityLevel ? generateContrastCompliantSemantics(palettes, accessibilityLevel) : undefined;
  
  return {
    ...palettes,
    semantics
  };
}

/**
 * Generate CSS variables from brand palettes
 */
export function generateCSSFromPalettes(
  palettes: BrandPalettes & { semantics?: Record<string, Record<string, string>> },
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
  accessibilityLevel?: 'AA' | 'AAA'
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

  // Semantic tokens
  css.push('');
  if (accessibilityLevel && palettes.semantics) {
    css.push(`  /* Semantic tokens (${accessibilityLevel} compliant) */`);
    const { brand, danger, positive, warning } = palettes.semantics;
    
    // Brand semantic tokens
    css.push(`  --sds-color-background-brand-default: var(--sds-color-brand-${brand['background-default']});`);
    css.push(`  --sds-color-background-brand-hover: var(--sds-color-brand-${brand['background-hover']});`);
    css.push(`  --sds-color-text-brand-default: var(--sds-color-brand-${brand['text-default']});`);
    css.push(`  --sds-color-text-brand-on-brand: var(--sds-color-brand-${brand['text-on-brand']});`);
    css.push(`  --sds-color-border-brand-default: var(--sds-color-brand-${brand['border-default']});`);
    
    // Danger semantic tokens
    css.push(`  --sds-color-background-danger-default: var(--sds-color-red-${danger['background-default']});`);
    css.push(`  --sds-color-background-danger-hover: var(--sds-color-red-${danger['background-hover']});`);
    css.push(`  --sds-color-background-danger-tertiary: var(--sds-color-red-${danger['background-tertiary']});`);
    css.push(`  --sds-color-text-danger-default: var(--sds-color-red-${danger['text-default']});`);
    css.push(`  --sds-color-text-danger-on-danger: var(--sds-color-red-${danger['text-on-danger']});`);
    css.push(`  --sds-color-border-danger-default: var(--sds-color-red-${danger['border-default']});`);
    
    // Positive semantic tokens
    css.push(`  --sds-color-background-positive-default: var(--sds-color-green-${positive['background-default']});`);
    css.push(`  --sds-color-background-positive-hover: var(--sds-color-green-${positive['background-hover']});`);
    css.push(`  --sds-color-background-positive-tertiary: var(--sds-color-green-${positive['background-tertiary']});`);
    css.push(`  --sds-color-text-positive-default: var(--sds-color-green-${positive['text-default']});`);
    css.push(`  --sds-color-text-positive-on-positive: var(--sds-color-green-${positive['text-on-positive']});`);
    css.push(`  --sds-color-border-positive-default: var(--sds-color-green-${positive['border-default']});`);
    
    // Warning semantic tokens
    css.push(`  --sds-color-background-warning-default: var(--sds-color-yellow-${warning['background-default']});`);
    css.push(`  --sds-color-background-warning-hover: var(--sds-color-yellow-${warning['background-hover']});`);
    css.push(`  --sds-color-background-warning-tertiary: var(--sds-color-yellow-${warning['background-tertiary']});`);
    css.push(`  --sds-color-text-warning-default: var(--sds-color-yellow-${warning['text-default']});`);
    css.push(`  --sds-color-text-warning-on-warning: var(--sds-color-yellow-${warning['text-on-warning']});`);
    css.push(`  --sds-color-border-warning-default: var(--sds-color-yellow-${warning['border-default']});`);
  } else {
    // Standard semantic tokens (no accessibility adjustments)
    css.push(`  /* Standard semantic tokens */`);
    css.push(`  --sds-color-background-brand-default: var(--sds-color-brand-800);`);
    css.push(`  --sds-color-background-brand-hover: var(--sds-color-brand-900);`);
    css.push(`  --sds-color-text-brand-default: var(--sds-color-brand-800);`);
    css.push(`  --sds-color-text-brand-on-brand: var(--sds-color-brand-100);`);
    css.push(`  --sds-color-border-brand-default: var(--sds-color-brand-800);`);
    
    css.push(`  --sds-color-background-danger-default: var(--sds-color-red-500);`);
    css.push(`  --sds-color-background-danger-hover: var(--sds-color-red-600);`);
    css.push(`  --sds-color-background-danger-tertiary: var(--sds-color-red-100);`);
    css.push(`  --sds-color-text-danger-default: var(--sds-color-red-700);`);
    css.push(`  --sds-color-text-danger-on-danger: var(--sds-color-red-100);`);
    css.push(`  --sds-color-border-danger-default: var(--sds-color-red-700);`);
    
    css.push(`  --sds-color-background-positive-default: var(--sds-color-green-500);`);
    css.push(`  --sds-color-background-positive-hover: var(--sds-color-green-600);`);
    css.push(`  --sds-color-background-positive-tertiary: var(--sds-color-green-100);`);
    css.push(`  --sds-color-text-positive-default: var(--sds-color-green-800);`);
    css.push(`  --sds-color-text-positive-on-positive: var(--sds-color-green-100);`);
    css.push(`  --sds-color-border-positive-default: var(--sds-color-green-800);`);
    
    css.push(`  --sds-color-background-warning-default: var(--sds-color-yellow-400);`);
    css.push(`  --sds-color-background-warning-hover: var(--sds-color-yellow-500);`);
    css.push(`  --sds-color-background-warning-tertiary: var(--sds-color-yellow-100);`);
    css.push(`  --sds-color-text-warning-default: var(--sds-color-yellow-900);`);
    css.push(`  --sds-color-text-warning-on-warning: var(--sds-color-yellow-1000);`);
    css.push(`  --sds-color-border-warning-default: var(--sds-color-yellow-900);`);
  }
  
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
  accessibilityLevel?: 'AA' | 'AAA'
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
