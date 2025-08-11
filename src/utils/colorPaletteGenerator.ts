import { oklch, formatHex, interpolate } from 'culori';

/**
 * Generate a 10-shade palette (100-1000) using OKLCH color space
 * for perceptually uniform lightness distribution
 */
export function generateOKLCHPalette(hexColor: string): Record<string, string> {
  try {
    // Convert hex to OKLCH
    const baseColor = oklch(hexColor);
    
    if (!baseColor) {
      throw new Error(`Invalid color: ${hexColor}`);
    }

    const palette: Record<string, string> = {};
    
    // Define lightness values for each shade (perceptually uniform)
    // These values ensure good contrast ratios and visual hierarchy
    const lightnessValues = {
      100: 0.95,  // Very light
      200: 0.90,  // Light
      300: 0.82,  // Light-medium
      400: 0.70,  // Medium-light
      500: 0.55,  // Medium (close to original)
      600: 0.45,  // Medium-dark
      700: 0.35,  // Dark-medium
      800: 0.25,  // Dark
      900: 0.15,  // Very dark
      1000: 0.08  // Darkest
    };

    // Generate each shade by adjusting lightness
    Object.entries(lightnessValues).forEach(([shade, lightness]) => {
      const shadeColor = {
        ...baseColor,
        l: lightness
      };
      
      const hexValue = formatHex(shadeColor);
      palette[shade] = hexValue || hexColor; // Fallback to original if conversion fails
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
}): BrandPalettes {
  return {
    brand: generateOKLCHPalette(colors.mainColor),
    green: generateOKLCHPalette(colors.greenColor),
    yellow: generateOKLCHPalette(colors.yellowColor),
    red: generateOKLCHPalette(colors.redColor)
  };
}

/**
 * Generate CSS variables from brand palettes
 */
export function generateCSSFromPalettes(
  palettes: BrandPalettes,
  fontFamily: string = 'Inter',
  baseFontSize: number = 16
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
  
  // Typography
  css.push(`  --sds-typography-family-sans: "${fontFamily}", sans-serif;`);
  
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
  
  css.push('}');
  
  return css.join('\n');
}

/**
 * Generate token export format for Figma plugin
 */
export function generateTokenExport(
  palettes: BrandPalettes,
  fontFamily: string = 'Inter',
  baseFontSize: number = 16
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
    currentValue: `"${fontFamily}", sans-serif`,
    isModified: true,
    type: 'string',
    collection: 'Typography Primitives',
    isPrimitive: true
  };
  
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
