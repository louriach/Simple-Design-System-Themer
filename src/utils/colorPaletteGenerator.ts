import { oklch, formatHex, interpolate, wcagContrast } from 'culori';

/**
 * Complete SDS color palette reference with pre-calculated OKLCH values
 * This serves as the canonical source for all SDS color data
 */
const SDS_COLOR_REFERENCE = {
  brand: {
    100: { hex: '#f5f5f5', l: 0.961, c: 0.002, h: 126.874 },
    200: { hex: '#e6e6e6', l: 0.912, c: 0.002, h: 126.874 },
    300: { hex: '#d9d9d9', l: 0.866, c: 0.002, h: 126.874 },
    400: { hex: '#b3b3b3', l: 0.732, c: 0.002, h: 126.874 },
    500: { hex: '#757575', l: 0.516, c: 0.002, h: 126.874 },
    600: { hex: '#444444', l: 0.303, c: 0.002, h: 126.874 },
    700: { hex: '#383838', l: 0.258, c: 0.002, h: 126.874 },
    800: { hex: '#2c2c2c', l: 0.208, c: 0.002, h: 126.874 },
    900: { hex: '#1e1e1e', l: 0.148, c: 0.002, h: 126.874 },
    1000: { hex: '#111111', l: 0.098, c: 0.002, h: 126.874 }
  },
  green: {
    100: { hex: '#ebffee', l: 0.981, c: 0.038, h: 142.356 },
    200: { hex: '#cff7d3', l: 0.926, c: 0.082, h: 142.356 },
    300: { hex: '#aff4c6', l: 0.890, c: 0.124, h: 142.356 },
    400: { hex: '#85e0a3', l: 0.826, c: 0.148, h: 142.356 },
    500: { hex: '#14ae5c', l: 0.660, c: 0.193, h: 142.356 },
    600: { hex: '#009951', l: 0.582, c: 0.193, h: 142.356 },
    700: { hex: '#008043', l: 0.494, c: 0.193, h: 142.356 },
    800: { hex: '#02542d', l: 0.321, c: 0.126, h: 142.356 },
    900: { hex: '#024023', l: 0.245, c: 0.095, h: 142.356 },
    1000: { hex: '#062d1b', l: 0.171, c: 0.063, h: 142.356 }
  },
  yellow: {
    100: { hex: '#fffbeb', l: 0.981, c: 0.037, h: 89.874 },
    200: { hex: '#fff1c2', l: 0.938, c: 0.095, h: 89.874 },
    300: { hex: '#ffe8a3', l: 0.901, c: 0.134, h: 89.874 },
    400: { hex: '#e8b931', l: 0.762, c: 0.139, h: 89.874 },
    500: { hex: '#e5a000', l: 0.702, c: 0.148, h: 89.874 },
    600: { hex: '#bf6a02', l: 0.547, c: 0.134, h: 89.874 },
    700: { hex: '#975102', l: 0.430, c: 0.108, h: 89.874 },
    800: { hex: '#682d03', l: 0.284, c: 0.074, h: 89.874 },
    900: { hex: '#522504', l: 0.236, c: 0.058, h: 89.874 },
    1000: { hex: '#401b01', l: 0.171, c: 0.042, h: 89.874 }
  },
  red: {
    100: { hex: '#fee9e7', l: 0.950, c: 0.042, h: 27.842 },
    200: { hex: '#fdd3d0', l: 0.884, c: 0.076, h: 27.842 },
    300: { hex: '#fcb3ad', l: 0.796, c: 0.115, h: 27.842 },
    400: { hex: '#f4776a', l: 0.668, c: 0.161, h: 27.842 },
    500: { hex: '#ec221f', l: 0.604, c: 0.230, h: 27.842 },
    600: { hex: '#c00f0c', l: 0.482, c: 0.230, h: 27.842 },
    700: { hex: '#900b09', l: 0.359, c: 0.193, h: 27.842 },
    800: { hex: '#690807', l: 0.266, c: 0.142, h: 27.842 },
    900: { hex: '#4d0b0a', l: 0.205, c: 0.106, h: 27.842 },
    1000: { hex: '#300603', l: 0.142, c: 0.069, h: 27.842 }
  },
  gray: {
    100: { hex: '#f8f9fa', l: 0.974, c: 0.004, h: 247.439 },
    200: { hex: '#e9ecef', l: 0.930, c: 0.005, h: 247.439 },
    300: { hex: '#dee2e6', l: 0.896, c: 0.005, h: 247.439 },
    400: { hex: '#ced4da', l: 0.847, c: 0.006, h: 247.439 },
    500: { hex: '#adb5bd', l: 0.742, c: 0.007, h: 247.439 },
    600: { hex: '#6c757d', l: 0.503, c: 0.008, h: 247.439 },
    700: { hex: '#495057', l: 0.349, c: 0.009, h: 247.439 },
    800: { hex: '#343a40', l: 0.265, c: 0.009, h: 247.439 },
    900: { hex: '#212529', l: 0.180, c: 0.009, h: 247.439 },
    1000: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 }
  },
  white: {
    100: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    200: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    300: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    400: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    500: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    600: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    700: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    800: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    900: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 },
    1000: { hex: '#ffffff', l: 1.000, c: 0.000, h: 0.000 }
  },
  black: {
    100: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    200: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    300: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    400: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    500: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    600: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    700: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    800: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    900: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 },
    1000: { hex: '#000000', l: 0.000, c: 0.000, h: 0.000 }
  }
} as const;

/**
 * Get OKLCH lightness and chroma values from the SDS color reference
 */
function extractSDSColorValues(paletteType: keyof typeof SDS_COLOR_REFERENCE = 'red'): Record<string, { l: number; c: number }> {
  const selectedPalette = SDS_COLOR_REFERENCE[paletteType];
  
  const colorValues: Record<string, { l: number; c: number }> = {};
  
  // Extract lightness and chroma from pre-calculated values
  Object.entries(selectedPalette).forEach(([shade, colorData]) => {
    colorValues[shade] = { l: colorData.l, c: colorData.c };
  });
  
  console.log(`Using ${paletteType} palette lightness progression:`, colorValues);
  return colorValues;
}

/**
 * Export the complete SDS color reference for external use
 */
export function getSDSColorReference() {
  return SDS_COLOR_REFERENCE;
}

/**
 * Get specific palette data from the SDS color reference
 */
export function getSDSPalette(paletteType: keyof typeof SDS_COLOR_REFERENCE) {
  return SDS_COLOR_REFERENCE[paletteType];
}

/**
 * Automatically determine the best SDS palette type for a given color
 * by finding the closest semantic palette based on hue similarity
 */
function findBestPaletteType(hexColor: string): keyof typeof SDS_COLOR_REFERENCE {
  try {
    const userColor = oklch(hexColor);
    if (!userColor || userColor.h === undefined) {
      return 'brand'; // Fallback to brand for achromatic colors
    }
    
    const userHue = userColor.h;
    
    // Define hue ranges for each semantic palette
    const paletteHueRanges = {
      red: { min: 0, max: 60, name: 'red' }, // Red to orange
      yellow: { min: 60, max: 150, name: 'yellow' }, // Orange to yellow-green
      green: { min: 150, max: 210, name: 'green' }, // Yellow-green to cyan
      brand: { min: 210, max: 300, name: 'brand' }, // Cyan to purple (use neutral brand)
      red2: { min: 300, max: 360, name: 'red' } // Purple to red (wraps around)
    };
    
    // Find the best matching palette based on hue
    for (const [, range] of Object.entries(paletteHueRanges)) {
      if (userHue >= range.min && userHue < range.max) {
        return range.name as keyof typeof SDS_COLOR_REFERENCE;
      }
    }
    
    // Fallback to brand for any edge cases
    return 'brand';
    
  } catch (error) {
    console.warn(`Failed to determine palette type for ${hexColor}, using brand`);
    return 'brand';
  }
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
  accessibilityLevel?: 'AA' | 'AAA',
  paletteType: keyof typeof SDS_COLOR_REFERENCE = 'red'
): Record<string, string> {
  try {
    // Convert hex to OKLCH
    const baseColor = oklch(hexColor);
    
    if (!baseColor) {
      throw new Error(`Invalid color: ${hexColor}`);
    }

    const palette: Record<string, string> = {};
    
    // Use actual SDS lightness and chroma progression for consistent results
    const sdsColorValues = extractSDSColorValues(paletteType);
    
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

/**
 * Generate a brand-harmonized semantic palette that matches the brand color's chroma
 * while maintaining the semantic color's natural hue
 */
function generateBrandHarmonizedPalette(
  brandColor: string, 
  semanticType: 'green' | 'yellow' | 'red',
  accessibilityLevel?: 'AA' | 'AAA'
): Record<string, string> {
  try {
    // Get the brand color's chroma to match
    const brandOklch = oklch(brandColor);
    if (!brandOklch) {
      throw new Error(`Invalid brand color: ${brandColor}`);
    }
    
    const brandChroma = brandOklch.c || 0;
    
    // Get the semantic color's natural hue from SDS reference
    const semanticReference = SDS_COLOR_REFERENCE[semanticType];
    const semanticHue = semanticReference['500'].h; // Use 500 shade as hue reference
    
    // Create harmonized color with brand's chroma + semantic's hue
    const harmonizedColor = {
      mode: 'oklch' as const,
      l: brandOklch.l, // Use brand's lightness as starting point
      c: brandChroma,  // Match brand's chroma intensity
      h: semanticHue   // Use semantic's natural hue
    };
    
    const harmonizedHex = formatHex(harmonizedColor);
    if (!harmonizedHex) {
      throw new Error(`Failed to generate harmonized color for ${semanticType}`);
    }
    
    // Generate palette using the harmonized color and semantic's lightness progression
    return generateOKLCHPalette(harmonizedHex, accessibilityLevel, semanticType);
    
  } catch (error) {
    console.warn(`Failed to generate brand-harmonized ${semanticType} palette:`, error);
    // Fallback to default semantic color
    const fallbackColor = SDS_COLOR_REFERENCE[semanticType]['500'].hex;
    return generateOKLCHPalette(fallbackColor, accessibilityLevel, semanticType);
  }
}

export function generateAllBrandPalettes(colors: {
  mainColor: string;
  greenColor: string;
  yellowColor: string;
  redColor: string;
}, accessibilityLevel?: 'AA' | 'AAA', harmonizeWithBrand: boolean = false): BrandPalettes & { 
  semantics?: Record<string, Record<string, string>> 
} {
  let palettes;
  
  if (harmonizeWithBrand) {
    // Generate brand-harmonized semantic colors
    palettes = {
      brand: generateOKLCHPalette(colors.mainColor, accessibilityLevel, 'brand'),
      green: generateBrandHarmonizedPalette(colors.mainColor, 'green', accessibilityLevel),
      yellow: generateBrandHarmonizedPalette(colors.mainColor, 'yellow', accessibilityLevel),
      red: generateBrandHarmonizedPalette(colors.mainColor, 'red', accessibilityLevel)
    };
  } else {
    // Generate independent semantic colors (original behavior)
    palettes = {
      brand: generateOKLCHPalette(colors.mainColor, accessibilityLevel, 'brand'),
      green: generateOKLCHPalette(colors.greenColor, accessibilityLevel, 'green'),
      yellow: generateOKLCHPalette(colors.yellowColor, accessibilityLevel, 'yellow'),
      red: generateOKLCHPalette(colors.redColor, accessibilityLevel, 'red')
    };
  }
  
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
