import React, { useState } from 'react';
import {
  Button,
  ButtonDanger,
  Text,
  TextHeading,
  TextSubheading,
  TextStrong,
  Notification,
  Tag,
  InputField,
  TextareaField,
  SwitchField,
  SwitchGroup,
  CheckboxField,
  CheckboxGroup,
  RadioField,
  RadioGroup,
  SelectField,
  SelectItem,
  Fieldset,
  Legend
} from '../../figma-sds/src/ui/primitives';

import {
  Flex,
  Section
} from '../../figma-sds/src/ui/layout';

import {
  IconInfo,
  IconAlertCircle,
  IconStar
} from '../../figma-sds/src/ui/icons';

import { generateAllBrandPalettes, generateCSSFromPalettes, generateTokenExport, generateOKLCHPalette, type BrandPalettes } from '../utils/colorPaletteGenerator';

// Helper function to find which shade matches the user's exact input color
const findExactShade = (targetColor: string, palette: Record<string, string>): string => {
  if (!palette || Object.keys(palette).length === 0) return '500'; // Default fallback
  
  // Look for exact match first
  for (const [shade, color] of Object.entries(palette)) {
    if (color.toLowerCase() === targetColor.toLowerCase()) {
      return shade;
    }
  }
  
  // If no exact match found, the user's color should be one of the generated shades
  // This is most commonly shade 500 (the middle tone) in design systems
  return '500';
};

// Helper function to get the next darker shade in the ramp
const getNextDarkerShade = (currentShade: string): string => {
  const shadeOrder = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'];
  const currentIndex = shadeOrder.indexOf(currentShade);
  
  // If not found in the array, default to a safe hover shade
  if (currentIndex === -1) {
    return '600'; // Safe default hover shade
  }
  
  // If already at the darkest (1000), stay at 1000
  if (currentIndex === shadeOrder.length - 1) {
    return currentShade;
  }
  
  // Return the next darker shade
  return shadeOrder[currentIndex + 1];
};

// Helper function to calculate color contrast (simple RGB-based approximation)
const calculateContrast = (color1: string, color2: string): number => {
  const getLuminance = (hex: string): number => {
    const rgb = hex.replace('#', '');
    const r = parseInt(rgb.slice(0, 2), 16) / 255;
    const g = parseInt(rgb.slice(2, 4), 16) / 255;
    const b = parseInt(rgb.slice(4, 6), 16) / 255;
    
    // Convert to linear RGB
    const toLinear = (c: number) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    const rLin = toLinear(r);
    const gLin = toLinear(g);
    const bLin = toLinear(b);
    
    // Calculate relative luminance
    return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
  };
  
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
};

// Helper function to find the best text color shade for contrast
const findOptimalTextShade = (
  _backgroundShade: string, 
  backgroundColor: string, 
  palette: Record<string, string>,
  preferLight: boolean = true
): string => {
  const shadeOrder = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'];
  const testOrder = preferLight ? shadeOrder : [...shadeOrder].reverse();
  
  // First try to find a shade that meets 4.5:1 contrast ratio (WCAG AA)
  for (const shade of testOrder) {
    const textColor = palette[shade];
    if (textColor && calculateContrast(backgroundColor, textColor) >= 4.5) {
      return shade;
    }
  }
  
  // If no shade meets 4.5:1, fall back to 3:1 contrast ratio (minimum readable)
  for (const shade of testOrder) {
    const textColor = palette[shade];
    if (textColor && calculateContrast(backgroundColor, textColor) >= 3.0) {
      return shade;
    }
  }
  
  // Final fallback to extreme ends if nothing meets any contrast requirement
  return preferLight ? '100' : '1000';
};

interface BrandInputs {
  mainColor: string;
  greenColor: string;
  yellowColor: string;
  redColor: string;
  fontFamilySans: string;
  fontFamilySerif: string;
  fontFamilyMono: string;
  baseFontSize: number;
  accessibilityLevel: 'AA' | 'AAA';
  enableAccessibilityAdjustments: boolean;
  harmonizeWithBrand: boolean;
  typographyMappings: {
    'sds-typography-body-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-heading-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-subheading-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-subtitle-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-title-page-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-title-hero-font-family': 'sans' | 'serif' | 'mono';
    'sds-typography-code-font-family': 'sans' | 'serif' | 'mono';
  };
}

interface QuickGenerateWizardProps {
  onBack: () => void;
}

// Helper component to render a palette preview
const PalettePreview: React.FC<{ 
  color: string; 
  colorType: 'brand' | 'green' | 'yellow' | 'red';
  defaultSDSColors: Record<string, string>;
  isInPreviewMode?: boolean;
}> = ({ color, colorType, defaultSDSColors, isInPreviewMode = false }) => {
  const palette = React.useMemo(() => {
    // In preview mode, always use provided colors (they include harmonization)
    if (isInPreviewMode) {
      return defaultSDSColors;
    }
    
    // In input mode, check if this is the default SDS color
    const sdsDefaults = {
      brand: '#2c2c2c',
      green: '#14ae5c', 
      yellow: '#e8b931',
      red: '#ec221f'
    };
    
    if (color.toLowerCase() === sdsDefaults[colorType]) {
      return defaultSDSColors;
    } else {
      // Generate OKLCH palette from the current color picker value
      return generateOKLCHPalette(color);
    }
  }, [color, colorType, defaultSDSColors, isInPreviewMode]);

  const shades = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'];

  return (
    <Flex direction="row" gap="100" alignSecondary="center" className="keep-row">
      {shades.map((shade) => (
        <div
          key={shade}
          style={{
            width: '20px',
            height: '20px',
            backgroundColor: palette[shade] || color,
            border: '1px solid var(--sds-color-border-default-default)',
            borderRadius: 'var(--sds-size-radius-100)',
            flexShrink: 0
          } as React.CSSProperties}
          title={`${colorType}-${shade}: ${palette[shade] || color}`}
        />
      ))}
    </Flex>
  );
};

const QuickGenerateWizard: React.FC<QuickGenerateWizardProps> = ({ onBack }) => {
  const [step, setStep] = useState<'inputs' | 'preview' | 'complete'>('inputs');

  // Default SDS color palettes for preview
  const defaultSDSPalettes = {
    brand: {
      100: '#f5f5f5', 200: '#e6e6e6', 300: '#d9d9d9', 400: '#b3b3b3', 500: '#757575',
      600: '#444444', 700: '#383838', 800: '#2c2c2c', 900: '#1e1e1e', 1000: '#111111'
    },
    green: {
      100: '#ebffee', 200: '#cff7d3', 300: '#aff4c6', 400: '#85e0a3', 500: '#14ae5c',
      600: '#009951', 700: '#008043', 800: '#02542d', 900: '#024023', 1000: '#062d1b'
    },
    yellow: {
      100: '#fffbeb', 200: '#fff1c2', 300: '#ffe8a3', 400: '#e8b931', 500: '#e5a000',
      600: '#bf6a02', 700: '#975102', 800: '#682d03', 900: '#522504', 1000: '#401b01'
    },
    red: {
      100: '#fee9e7', 200: '#fdd3d0', 300: '#fcb3ad', 400: '#f4776a', 500: '#ec221f',
      600: '#c00f0c', 700: '#900b09', 800: '#690807', 900: '#4d0b0a', 1000: '#300603'
    }
  };
  const [brandInputs, setBrandInputs] = useState<BrandInputs>({
    mainColor: '#2c2c2c',
    greenColor: '#14ae5c',
    yellowColor: '#e8b931',
    redColor: '#ec221f',
    fontFamilySans: 'inter',
    fontFamilySerif: 'noto serif',
    fontFamilyMono: 'roboto mono',
    baseFontSize: 16,
    accessibilityLevel: 'AA',
    enableAccessibilityAdjustments: false,
    harmonizeWithBrand: false,
    typographyMappings: {
      'sds-typography-body-font-family': 'sans',
      'sds-typography-heading-font-family': 'sans',
      'sds-typography-subheading-font-family': 'sans',
      'sds-typography-subtitle-font-family': 'sans',
      'sds-typography-title-page-font-family': 'serif',
      'sds-typography-title-hero-font-family': 'serif',
      'sds-typography-code-font-family': 'mono'
    }
  });
  const [generatedPalettes, setGeneratedPalettes] = useState<BrandPalettes | null>(null);
  const [generatedCSS, setGeneratedCSS] = useState<string>('');

  // Generate CSS custom properties from the generated palettes (always at top level)
  const generatedCSSVars = React.useMemo(() => {
    const cssVars: Record<string, string> = {};
    
    // If no palettes generated yet, provide default SDS red primitive colors for danger tokens
    if (!generatedPalettes) {
      // Default red primitives (actual SDS values)
      cssVars['--sds-color-red-100'] = '#fee9e7';
      cssVars['--sds-color-red-200'] = '#fdd3d0';
      cssVars['--sds-color-red-300'] = '#fcb3ad';
      cssVars['--sds-color-red-400'] = '#f4776a';
      cssVars['--sds-color-red-500'] = '#ec221f';
      cssVars['--sds-color-red-600'] = '#c00f0c';
      cssVars['--sds-color-red-700'] = '#900b09';
      cssVars['--sds-color-red-800'] = '#690807';
      cssVars['--sds-color-red-900'] = '#4d0b0a';
      cssVars['--sds-color-red-1000'] = '#300603';
      
      // Default danger semantic tokens
      cssVars['--sds-color-background-danger-default'] = 'var(--sds-color-red-500)';
      cssVars['--sds-color-background-danger-hover'] = 'var(--sds-color-red-600)';
      cssVars['--sds-color-background-danger-secondary'] = 'var(--sds-color-red-200)';
      cssVars['--sds-color-background-danger-tertiary'] = 'var(--sds-color-red-100)';
      cssVars['--sds-color-background-danger-tertiary-hover'] = 'var(--sds-color-red-200)';
      cssVars['--sds-color-border-danger-default'] = 'var(--sds-color-red-700)';
      cssVars['--sds-color-border-danger-secondary'] = 'var(--sds-color-red-600)';
      cssVars['--sds-color-text-danger-on-danger'] = 'var(--sds-color-red-100)';
      cssVars['--sds-color-text-danger-default'] = 'var(--sds-color-red-700)';
      cssVars['--sds-color-icon-danger-default'] = 'var(--sds-color-red-700)';

      // Essential default/neutral tokens for buttons (actual SDS values)
      cssVars['--sds-color-background-default-default'] = '#ffffff';
      cssVars['--sds-color-background-default-secondary'] = '#f5f5f5';
      cssVars['--sds-color-background-default-secondary-hover'] = '#e6e6e6';
      cssVars['--sds-color-background-default-default-hover'] = '#f5f5f5';
      cssVars['--sds-color-border-default-default'] = '#d9d9d9';
      cssVars['--sds-color-text-default-default'] = '#1e1e1e';

      // Complete brand primitive tokens (actual SDS values)
      cssVars['--sds-color-brand-100'] = '#f5f5f5';
      cssVars['--sds-color-brand-200'] = '#e6e6e6';
      cssVars['--sds-color-brand-300'] = '#d9d9d9';
      cssVars['--sds-color-brand-400'] = '#b3b3b3';
      cssVars['--sds-color-brand-500'] = '#757575';
      cssVars['--sds-color-brand-600'] = '#444444';
      cssVars['--sds-color-brand-700'] = '#383838';
      cssVars['--sds-color-brand-800'] = '#2c2c2c';
      cssVars['--sds-color-brand-900'] = '#1e1e1e';
      cssVars['--sds-color-brand-1000'] = '#111111';
      cssVars['--sds-color-background-brand-default'] = 'var(--sds-color-brand-800)';
      cssVars['--sds-color-background-brand-hover'] = 'var(--sds-color-brand-900)';
      cssVars['--sds-color-border-brand-default'] = 'var(--sds-color-brand-800)';
      cssVars['--sds-color-text-brand-on-brand'] = 'var(--sds-color-brand-100)';
      cssVars['--sds-color-text-brand-default'] = 'var(--sds-color-brand-800)';

      // Add essential button sizing and font tokens
      cssVars['--sds-font-body-base'] = '400 1rem var(--sds-typography-body-font-family, "Inter", sans-serif)';
      cssVars['--sds-font-body-small'] = '400 0.875rem var(--sds-typography-body-font-family, "Inter", sans-serif)';

      // Add essential sizing, spacing, border radius, and stroke tokens
      cssVars['--sds-size-radius-200'] = '0.5rem';
      cssVars['--sds-size-stroke-border'] = '1px';
      cssVars['--sds-size-space-200'] = '0.5rem';
      cssVars['--sds-size-space-300'] = '0.75rem';

      // Add default intermediate button tokens (fallbacks for when variant classes aren't applied yet)
      cssVars['--button-background-color'] = 'var(--sds-color-background-default-secondary)';
      cssVars['--button-border-color'] = 'var(--sds-color-border-default-default)';
      cssVars['--button-color'] = 'var(--sds-color-text-default-default)';
      cssVars['--button-font'] = 'var(--sds-font-body-base)';
      cssVars['--button-padding-x'] = 'var(--sds-size-space-300)';
      cssVars['--button-padding-y'] = 'var(--sds-size-space-300)';
      
      return cssVars;
    }
    
    // Brand primitive tokens - use SDS values if unchanged, generated if user customized
    if (brandInputs.mainColor.toLowerCase() === '#2c2c2c') {
      // User hasn't changed brand color - use actual SDS brand palette
      cssVars['--sds-color-brand-100'] = '#f5f5f5';
      cssVars['--sds-color-brand-200'] = '#e6e6e6';
      cssVars['--sds-color-brand-300'] = '#d9d9d9';
      cssVars['--sds-color-brand-400'] = '#b3b3b3';
      cssVars['--sds-color-brand-500'] = '#757575';
      cssVars['--sds-color-brand-600'] = '#444444';
      cssVars['--sds-color-brand-700'] = '#383838';
      cssVars['--sds-color-brand-800'] = '#2c2c2c';
      cssVars['--sds-color-brand-900'] = '#1e1e1e';
      cssVars['--sds-color-brand-1000'] = '#111111';
    } else {
      // User has customized brand color - use generated OKLCH palette
      Object.entries(generatedPalettes.brand).forEach(([shade, color]) => {
        cssVars[`--sds-color-brand-${shade}`] = color as string;
      });
    }
    
    // Green primitive tokens - use SDS values if unchanged, generated if user customized
    if (brandInputs.greenColor.toLowerCase() === '#14ae5c') {
      // User hasn't changed green color - use actual SDS green palette
      cssVars['--sds-color-green-100'] = '#ebffee';
      cssVars['--sds-color-green-200'] = '#cff7d3';
      cssVars['--sds-color-green-300'] = '#aff4c6';
      cssVars['--sds-color-green-400'] = '#85e0a3';
      cssVars['--sds-color-green-500'] = '#14ae5c';
      cssVars['--sds-color-green-600'] = '#009951';
      cssVars['--sds-color-green-700'] = '#008043';
      cssVars['--sds-color-green-800'] = '#02542d';
      cssVars['--sds-color-green-900'] = '#024023';
      cssVars['--sds-color-green-1000'] = '#062d1b';
    } else {
      // User has customized green color - use generated OKLCH palette
      Object.entries(generatedPalettes.green).forEach(([shade, color]) => {
        cssVars[`--sds-color-green-${shade}`] = color as string;
      });
    }
    
    // Yellow primitive tokens - use SDS values if unchanged, generated if user customized
    if (brandInputs.yellowColor.toLowerCase() === '#e8b931') {
      // User hasn't changed yellow color - use actual SDS yellow palette
      cssVars['--sds-color-yellow-100'] = '#fffbeb';
      cssVars['--sds-color-yellow-200'] = '#fff1c2';
      cssVars['--sds-color-yellow-300'] = '#ffe8a3';
      cssVars['--sds-color-yellow-400'] = '#e8b931';
      cssVars['--sds-color-yellow-500'] = '#e5a000';
      cssVars['--sds-color-yellow-600'] = '#bf6a02';
      cssVars['--sds-color-yellow-700'] = '#975102';
      cssVars['--sds-color-yellow-800'] = '#682d03';
      cssVars['--sds-color-yellow-900'] = '#522504';
      cssVars['--sds-color-yellow-1000'] = '#401b01';
    } else {
      // User has customized yellow color - use generated OKLCH palette
      Object.entries(generatedPalettes.yellow).forEach(([shade, color]) => {
        cssVars[`--sds-color-yellow-${shade}`] = color as string;
      });
    }
    
    // Red primitive tokens - use SDS values if unchanged, generated if user customized
    if (brandInputs.redColor.toLowerCase() === '#ec221f') {
      // User hasn't changed red color - use actual SDS red palette
      cssVars['--sds-color-red-100'] = '#fee9e7';
      cssVars['--sds-color-red-200'] = '#fdd3d0';
      cssVars['--sds-color-red-300'] = '#fcb3ad';
      cssVars['--sds-color-red-400'] = '#f4776a';
      cssVars['--sds-color-red-500'] = '#ec221f';
      cssVars['--sds-color-red-600'] = '#c00f0c';
      cssVars['--sds-color-red-700'] = '#900b09';
      cssVars['--sds-color-red-800'] = '#690807';
      cssVars['--sds-color-red-900'] = '#4d0b0a';
      cssVars['--sds-color-red-1000'] = '#300603';
    } else {
      // User has customized red color - use generated OKLCH palette
      console.log('Using generated red palette for custom color:', brandInputs.redColor);
      Object.entries(generatedPalettes.red).forEach(([shade, color]) => {
        cssVars[`--sds-color-red-${shade}`] = color as string;
        if (shade === '100') {
          console.log(`Generated red-100: ${color} (should match SDS lightness ~0.950)`);
        }
      });
    }
    
    // Essential base color primitives (actual SDS values)
    cssVars['--sds-color-white-1000'] = '#ffffff';
    cssVars['--sds-color-white-500'] = '#ffffffb2';
    cssVars['--sds-color-gray-100'] = '#f5f5f5';
    cssVars['--sds-color-gray-200'] = '#e6e6e6';
    cssVars['--sds-color-gray-300'] = '#d9d9d9';
    cssVars['--sds-color-gray-400'] = '#b3b3b3';
    cssVars['--sds-color-gray-500'] = '#757575';
    cssVars['--sds-color-gray-600'] = '#444444';
    cssVars['--sds-color-gray-700'] = '#383838';
    cssVars['--sds-color-gray-800'] = '#2c2c2c';
    cssVars['--sds-color-gray-900'] = '#1e1e1e';
    cssVars['--sds-color-gray-1000'] = '#111111';
    cssVars['--sds-color-black-100'] = '#0c0c0d0d';
    cssVars['--sds-color-black-200'] = '#0c0c0d1a';
    cssVars['--sds-color-black-1000'] = '#0c0c0d';

    // Essential green primitives (for positive/success tokens)
    cssVars['--sds-color-green-100'] = '#ebffee';
    cssVars['--sds-color-green-200'] = '#cff7d3';
    cssVars['--sds-color-green-500'] = '#14ae5c';
    cssVars['--sds-color-green-600'] = '#009951';
    cssVars['--sds-color-green-800'] = '#02542d';

    // Essential yellow primitives (for warning tokens)
    cssVars['--sds-color-yellow-100'] = '#fffbeb';
    cssVars['--sds-color-yellow-200'] = '#fff1c2';
    cssVars['--sds-color-yellow-400'] = '#e8b931';
    cssVars['--sds-color-yellow-500'] = '#e5a000';
    cssVars['--sds-color-yellow-700'] = '#975102';
    cssVars['--sds-color-yellow-900'] = '#522504';
    cssVars['--sds-color-yellow-1000'] = '#401b01';
    
    // Essential default semantic tokens
    cssVars['--sds-color-background-default-default'] = 'var(--sds-color-white-1000)';
    cssVars['--sds-color-background-default-default-hover'] = 'var(--sds-color-gray-100)';
    cssVars['--sds-color-background-default-secondary'] = 'var(--sds-color-gray-100)';
    cssVars['--sds-color-background-default-secondary-hover'] = 'var(--sds-color-gray-200)';
    cssVars['--sds-color-border-default-default'] = 'var(--sds-color-gray-300)';
    cssVars['--sds-color-border-default-secondary'] = 'var(--sds-color-gray-500)';
    cssVars['--sds-color-icon-default-default'] = 'var(--sds-color-gray-900)';
    cssVars['--sds-color-icon-default-secondary'] = 'var(--sds-color-gray-500)';
    cssVars['--sds-color-text-default-default'] = 'var(--sds-color-gray-900)';
    cssVars['--sds-color-text-default-secondary'] = 'var(--sds-color-gray-500)';
    
    // Brand semantic tokens - find closest shade to user's color
    if (brandInputs.enableAccessibilityAdjustments && generatedPalettes && 'semantics' in generatedPalettes && generatedPalettes.semantics) {
      // Use accessibility-adjusted semantic mappings
      const semantics = generatedPalettes.semantics as Record<string, Record<string, string>>;
      const brandSemantics = semantics.brand;
      if (brandSemantics) {
        cssVars['--sds-color-background-brand-default'] = `var(--sds-color-brand-${brandSemantics['background-default']})`;
        cssVars['--sds-color-background-brand-hover'] = `var(--sds-color-brand-${brandSemantics['background-hover']})`;
        cssVars['--sds-color-text-brand-on-brand'] = `var(--sds-color-brand-${brandSemantics['text-on-brand']})`;
        cssVars['--sds-color-text-brand-default'] = `var(--sds-color-brand-${brandSemantics['text-default']})`;
        cssVars['--sds-color-border-brand-default'] = `var(--sds-color-brand-${brandSemantics['border-default']})`;
      } else {
        // Fallback to user color approach
        const userColorShade = findExactShade(brandInputs.mainColor, generatedPalettes?.brand || {});
        const darkerShade = getNextDarkerShade(userColorShade);
        const backgroundColor = generatedPalettes?.brand[userColorShade] || brandInputs.mainColor;
        const optimalTextShade = findOptimalTextShade(userColorShade, backgroundColor, generatedPalettes?.brand || {}, true);
        
        cssVars['--sds-color-background-brand-default'] = `var(--sds-color-brand-${userColorShade})`;
        cssVars['--sds-color-background-brand-hover'] = `var(--sds-color-brand-${darkerShade})`;
        cssVars['--sds-color-text-brand-on-brand'] = `var(--sds-color-brand-${optimalTextShade})`;
        cssVars['--sds-color-text-brand-default'] = `var(--sds-color-brand-800)`;
        cssVars['--sds-color-border-brand-default'] = `var(--sds-color-brand-${userColorShade})`;
      }
    } else {
      // Find which shade the user's input color became in the generated palette
      const userColorShade = findExactShade(brandInputs.mainColor, generatedPalettes?.brand || {});
      const darkerShade = getNextDarkerShade(userColorShade);
      const backgroundColor = generatedPalettes?.brand[userColorShade] || brandInputs.mainColor;
      const optimalTextShade = findOptimalTextShade(userColorShade, backgroundColor, generatedPalettes?.brand || {}, true);
      
      cssVars['--sds-color-background-brand-default'] = `var(--sds-color-brand-${userColorShade})`;
      cssVars['--sds-color-background-brand-hover'] = `var(--sds-color-brand-${darkerShade})`; // Slightly darker shade
      cssVars['--sds-color-text-brand-on-brand'] = `var(--sds-color-brand-${optimalTextShade})`; // Optimal contrast text
      cssVars['--sds-color-icon-brand-on-brand'] = `var(--sds-color-brand-${optimalTextShade})`; // Same for icons
      cssVars['--sds-color-text-brand-default'] = `var(--sds-color-brand-800)`; // Dark text for page
      cssVars['--sds-color-border-brand-default'] = `var(--sds-color-brand-${userColorShade})`;
    }
    
    // Standard brand semantic tokens (always available)
    cssVars['--sds-color-background-brand-secondary'] = `var(--sds-color-brand-200)`;
    cssVars['--sds-color-background-brand-secondary-hover'] = `var(--sds-color-brand-300)`;
    cssVars['--sds-color-background-brand-tertiary'] = `var(--sds-color-brand-100)`;
    cssVars['--sds-color-background-brand-tertiary-hover'] = `var(--sds-color-brand-200)`;
    cssVars['--sds-color-border-brand-secondary'] = `var(--sds-color-brand-600)`;
    cssVars['--sds-color-border-brand-tertiary'] = `var(--sds-color-brand-500)`;
    cssVars['--sds-color-text-brand-on-brand-secondary'] = `var(--sds-color-brand-900)`;
    cssVars['--sds-color-text-brand-on-brand-tertiary'] = `var(--sds-color-brand-800)`;
    cssVars['--sds-color-text-brand-secondary'] = `var(--sds-color-brand-600)`;
    cssVars['--sds-color-text-brand-tertiary'] = `var(--sds-color-brand-500)`;
    cssVars['--sds-color-icon-brand-default'] = `var(--sds-color-brand-800)`;
    cssVars['--sds-color-icon-brand-on-brand'] = `var(--sds-color-brand-100)`;
    cssVars['--sds-color-icon-brand-on-brand-secondary'] = `var(--sds-color-brand-900)`;
    cssVars['--sds-color-icon-brand-on-brand-tertiary'] = `var(--sds-color-brand-800)`;
    cssVars['--sds-color-icon-brand-secondary'] = `var(--sds-color-brand-600)`;
    cssVars['--sds-color-icon-brand-tertiary'] = `var(--sds-color-brand-500)`;
    
    // Success semantic tokens - find closest shade to user's color
    const userSuccessShade = findExactShade(brandInputs.greenColor, generatedPalettes?.green || {});
    const darkerSuccessShade = getNextDarkerShade(userSuccessShade);
    const successBackgroundColor = generatedPalettes?.green[userSuccessShade] || brandInputs.greenColor;
    const optimalSuccessTextShade = findOptimalTextShade(userSuccessShade, successBackgroundColor, generatedPalettes?.green || {}, true);
    
    cssVars['--sds-color-background-success-default'] = `var(--sds-color-green-${userSuccessShade})`;
    cssVars['--sds-color-background-success-hover'] = `var(--sds-color-green-${darkerSuccessShade})`;
    cssVars['--sds-color-text-success-on-success'] = `var(--sds-color-green-${optimalSuccessTextShade})`;
    cssVars['--sds-color-icon-success-on-success'] = `var(--sds-color-green-${optimalSuccessTextShade})`;
    cssVars['--sds-color-text-success-default'] = `var(--sds-color-green-800)`;
    cssVars['--sds-color-border-success-default'] = `var(--sds-color-green-${userSuccessShade})`;
    
    // Warning semantic tokens - find closest shade to user's color  
    const userWarningShade = findExactShade(brandInputs.yellowColor, generatedPalettes?.yellow || {});
    const darkerWarningShade = getNextDarkerShade(userWarningShade);
    const warningBackgroundColor = generatedPalettes?.yellow[userWarningShade] || brandInputs.yellowColor;
    const optimalWarningTextShade = findOptimalTextShade(userWarningShade, warningBackgroundColor, generatedPalettes?.yellow || {}, true);
    
    cssVars['--sds-color-background-warning-default'] = `var(--sds-color-yellow-${userWarningShade})`;
    cssVars['--sds-color-background-warning-hover'] = `var(--sds-color-yellow-${darkerWarningShade})`;
    cssVars['--sds-color-text-warning-on-warning'] = `var(--sds-color-yellow-${optimalWarningTextShade})`;
    cssVars['--sds-color-icon-warning-on-warning'] = `var(--sds-color-yellow-${optimalWarningTextShade})`;
    cssVars['--sds-color-text-warning-default'] = `var(--sds-color-yellow-800)`;
    cssVars['--sds-color-border-warning-default'] = `var(--sds-color-yellow-${userWarningShade})`;
    
    // Standard success secondary/tertiary tokens (always available)
    cssVars['--sds-color-background-success-secondary'] = `var(--sds-color-green-200)`;
    cssVars['--sds-color-background-success-secondary-hover'] = `var(--sds-color-green-300)`;
    cssVars['--sds-color-background-success-tertiary'] = `var(--sds-color-green-100)`;
    cssVars['--sds-color-background-success-tertiary-hover'] = `var(--sds-color-green-200)`;
    
    // Danger semantic tokens - find closest shade to user's color
    if (brandInputs.enableAccessibilityAdjustments && generatedPalettes && 'semantics' in generatedPalettes && generatedPalettes.semantics) {
      // Use accessibility-adjusted semantic mappings
      const semantics = generatedPalettes.semantics as Record<string, Record<string, string>>;
      const dangerSemantics = semantics.danger;
      if (dangerSemantics) {
        cssVars['--sds-color-background-danger-default'] = `var(--sds-color-red-${dangerSemantics['background-default']})`;
        cssVars['--sds-color-background-danger-hover'] = `var(--sds-color-red-${dangerSemantics['background-hover']})`;
        cssVars['--sds-color-background-danger-tertiary'] = `var(--sds-color-red-${dangerSemantics['background-tertiary']})`;
        cssVars['--sds-color-text-danger-on-danger'] = `var(--sds-color-red-${dangerSemantics['text-on-danger']})`;
        cssVars['--sds-color-text-danger-default'] = `var(--sds-color-red-${dangerSemantics['text-default']})`;
        cssVars['--sds-color-border-danger-default'] = `var(--sds-color-red-${dangerSemantics['border-default']})`;
      } else {
        // Fallback to user color approach
        const userDangerShade = findExactShade(brandInputs.redColor, generatedPalettes?.red || {});
        const darkerDangerShade = getNextDarkerShade(userDangerShade);
        const dangerBackgroundColor = generatedPalettes?.red[userDangerShade] || brandInputs.redColor;
        const optimalDangerTextShade = findOptimalTextShade(userDangerShade, dangerBackgroundColor, generatedPalettes?.red || {}, true);
        
        cssVars['--sds-color-background-danger-default'] = `var(--sds-color-red-${userDangerShade})`;
        cssVars['--sds-color-background-danger-hover'] = `var(--sds-color-red-${darkerDangerShade})`;
        cssVars['--sds-color-background-danger-tertiary'] = `var(--sds-color-red-100)`;
        cssVars['--sds-color-text-danger-on-danger'] = `var(--sds-color-red-${optimalDangerTextShade})`;
        cssVars['--sds-color-text-danger-default'] = `var(--sds-color-red-700)`;
        cssVars['--sds-color-border-danger-default'] = `var(--sds-color-red-${userDangerShade})`;
      }
    } else {
      // Find which shade the user's input color became in the generated palette
      const userDangerShade = findExactShade(brandInputs.redColor, generatedPalettes?.red || {});
      const darkerDangerShade = getNextDarkerShade(userDangerShade);
      const dangerBackgroundColor = generatedPalettes?.red[userDangerShade] || brandInputs.redColor;
      const optimalDangerTextShade = findOptimalTextShade(userDangerShade, dangerBackgroundColor, generatedPalettes?.red || {}, true);
      
      cssVars['--sds-color-background-danger-default'] = `var(--sds-color-red-${userDangerShade})`;
      cssVars['--sds-color-background-danger-hover'] = `var(--sds-color-red-${darkerDangerShade})`;
      cssVars['--sds-color-background-danger-tertiary'] = `var(--sds-color-red-100)`;
      cssVars['--sds-color-text-danger-on-danger'] = `var(--sds-color-red-${optimalDangerTextShade})`; // Optimal contrast text
      cssVars['--sds-color-icon-danger-on-danger'] = `var(--sds-color-red-${optimalDangerTextShade})`; // Same for icons
      cssVars['--sds-color-text-danger-default'] = `var(--sds-color-red-700)`;
      cssVars['--sds-color-border-danger-default'] = `var(--sds-color-red-${userDangerShade})`;
    }
    
    // Standard danger semantic tokens (always available)
    cssVars['--sds-color-background-danger-secondary'] = `var(--sds-color-red-200)`;
    cssVars['--sds-color-background-danger-secondary-hover'] = `var(--sds-color-red-300)`;
    cssVars['--sds-color-background-danger-tertiary-hover'] = `var(--sds-color-red-200)`;
    cssVars['--sds-color-border-danger-secondary'] = `var(--sds-color-red-600)`;
    cssVars['--sds-color-border-danger-tertiary'] = `var(--sds-color-red-500)`;
    cssVars['--sds-color-icon-danger-default'] = `var(--sds-color-red-700)`;
    cssVars['--sds-color-icon-danger-on-danger'] = `var(--sds-color-red-100)`;
    cssVars['--sds-color-icon-danger-on-danger-secondary'] = `var(--sds-color-red-700)`;
    cssVars['--sds-color-icon-danger-on-danger-tertiary'] = `var(--sds-color-red-700)`;
    cssVars['--sds-color-icon-danger-secondary'] = `var(--sds-color-red-600)`;
    cssVars['--sds-color-icon-danger-tertiary'] = `var(--sds-color-red-500)`;
    cssVars['--sds-color-text-danger-on-danger-secondary'] = `var(--sds-color-red-700)`;
    cssVars['--sds-color-text-danger-on-danger-tertiary'] = `var(--sds-color-red-700)`;
    cssVars['--sds-color-text-danger-secondary'] = `var(--sds-color-red-600)`;
    cssVars['--sds-color-text-danger-tertiary'] = `var(--sds-color-red-500)`;

    // Essential positive/success tokens
    cssVars['--sds-color-background-positive-default'] = `var(--sds-color-green-500)`;
    cssVars['--sds-color-background-positive-hover'] = `var(--sds-color-green-600)`;
    cssVars['--sds-color-background-positive-secondary'] = `var(--sds-color-green-200)`;
    cssVars['--sds-color-background-positive-tertiary'] = `var(--sds-color-green-100)`;
    cssVars['--sds-color-border-positive-default'] = `var(--sds-color-green-800)`;
    cssVars['--sds-color-text-positive-default'] = `var(--sds-color-green-800)`;
    cssVars['--sds-color-text-positive-on-positive'] = `var(--sds-color-green-100)`;
    cssVars['--sds-color-icon-positive-default'] = `var(--sds-color-green-800)`;

    // Standard warning secondary/tertiary tokens (always available)
    cssVars['--sds-color-background-warning-secondary'] = `var(--sds-color-yellow-200)`;
    cssVars['--sds-color-background-warning-secondary-hover'] = `var(--sds-color-yellow-300)`;
    cssVars['--sds-color-background-warning-tertiary'] = `var(--sds-color-yellow-100)`;
    cssVars['--sds-color-background-warning-tertiary-hover'] = `var(--sds-color-yellow-200)`;

    // Typography primitive tokens - all three families
    cssVars['--sds-typography-family-sans'] = `"${brandInputs.fontFamilySans}", sans-serif`;
    cssVars['--sds-typography-family-serif'] = `"${brandInputs.fontFamilySerif}", serif`;
    cssVars['--sds-typography-family-mono'] = `"${brandInputs.fontFamilyMono}", monospace`;
    
    // Typography scale (base font size affects the scale)
    // Default SDS scale assumes 16px base, so calculate scale factor
    const scaleFactor = brandInputs.baseFontSize / 16;
    cssVars['--sds-typography-scale-01'] = `${0.75 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-02'] = `${0.875 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-03'] = `${1 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-04'] = `${1.25 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-05'] = `${1.5 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-06'] = `${2 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-07'] = `${2.5 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-08'] = `${3 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-09'] = `${4 * scaleFactor}rem`;
    cssVars['--sds-typography-scale-10'] = `${4.5 * scaleFactor}rem`;
    
    // Semantic typography family tokens (mapped by user choice)
    Object.entries(brandInputs.typographyMappings).forEach(([tokenName, fontCategory]) => {
      cssVars[`--sds-typography-${tokenName}-font-family`] = `var(--sds-typography-family-${fontCategory})`;
    });

    // Sizing and spacing tokens (essential for component layout)
    cssVars['--sds-size-space-0'] = '0rem';
    cssVars['--sds-size-space-050'] = '0.125rem';
    cssVars['--sds-size-space-100'] = '0.25rem';
    cssVars['--sds-size-space-150'] = '0.375rem';
    cssVars['--sds-size-space-200'] = '0.5rem';
    cssVars['--sds-size-space-300'] = '0.75rem';
    cssVars['--sds-size-space-400'] = '1rem';
    cssVars['--sds-size-space-500'] = '1.25rem';
    cssVars['--sds-size-space-600'] = '1.5rem';
    cssVars['--sds-size-space-700'] = '1.75rem';
    cssVars['--sds-size-space-800'] = '2rem';
    cssVars['--sds-size-space-900'] = '2.25rem';
    cssVars['--sds-size-space-1000'] = '2.5rem';
    cssVars['--sds-size-space-1200'] = '3rem';
    cssVars['--sds-size-space-1600'] = '4rem';
    cssVars['--sds-size-space-2400'] = '6rem';

    // Border radius tokens
    cssVars['--sds-size-radius-100'] = '0.25rem';
    cssVars['--sds-size-radius-200'] = '0.5rem';
    cssVars['--sds-size-radius-400'] = '1rem';
    cssVars['--sds-size-radius-full'] = '624.9375rem';

    // Stroke width tokens
    cssVars['--sds-size-stroke-border'] = '1px';
    cssVars['--sds-size-stroke-focus'] = '2px';
    
    // Typography weight and size tokens (essential for font shorthand)
    cssVars['--sds-typography-body-font-weight-regular'] = '400';
    cssVars['--sds-typography-body-font-weight-strong'] = '600';
    cssVars['--sds-typography-body-size-small'] = 'var(--sds-typography-scale-02)';
    cssVars['--sds-typography-body-size-medium'] = 'var(--sds-typography-scale-03)';
    cssVars['--sds-typography-heading-font-weight'] = '600';
    cssVars['--sds-typography-heading-size-base'] = 'var(--sds-typography-scale-05)';
    cssVars['--sds-typography-subheading-font-weight'] = '600';
    cssVars['--sds-typography-subheading-size-medium'] = 'var(--sds-typography-scale-04)';
    cssVars['--sds-typography-title-page-font-weight'] = '700';
    cssVars['--sds-typography-title-page-size-base'] = 'var(--sds-typography-scale-07)';
    cssVars['--sds-typography-code-font-weight'] = '400';
    cssVars['--sds-typography-code-size-base'] = 'var(--sds-typography-scale-03)';

    // Font shorthand tokens (used by components) - now use semantic family tokens
    cssVars['--sds-font-body-small'] = `normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-small) var(--sds-typography-body-font-family)`;
    cssVars['--sds-font-body-base'] = `normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family)`;
    cssVars['--sds-font-body-strong'] = `normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family)`;
    cssVars['--sds-font-heading'] = `normal var(--sds-typography-heading-font-weight) var(--sds-typography-heading-size-base) var(--sds-typography-heading-font-family)`;
    cssVars['--sds-font-subheading'] = `normal var(--sds-typography-subheading-font-weight) var(--sds-typography-subheading-size-medium) var(--sds-typography-subheading-font-family)`;
    cssVars['--sds-font-title-page'] = `normal var(--sds-typography-title-page-font-weight) var(--sds-typography-title-page-size-base) var(--sds-typography-title-page-font-family)`;
    cssVars['--sds-font-body-code'] = `normal var(--sds-typography-code-font-weight) var(--sds-typography-code-size-base) var(--sds-typography-code-font-family)`;
    
    return cssVars;
  }, [generatedPalettes, brandInputs]);

  // Apply CSS variables to the preview container with higher specificity
  React.useEffect(() => {
    if (generatedCSSVars && Object.keys(generatedCSSVars).length > 0) {
      const previewElement = document.querySelector('.quick-generate-preview');
      if (previewElement) {
        Object.entries(generatedCSSVars).forEach(([property, value]) => {
          // Use important priority to override SDS default theme
          (previewElement as HTMLElement).style.setProperty(property, value, 'important');
        });
        console.log('Applied', Object.keys(generatedCSSVars).length, 'CSS variables to .quick-generate-preview');
        console.log('Danger text token:', generatedCSSVars['--sds-color-text-danger-on-danger']);
        console.log('Red 100 primitive:', generatedCSSVars['--sds-color-red-100']);
      }
    }
  }, [generatedCSSVars]);

  // Auto-regenerate palettes for live updates when any color or setting changes during preview
  React.useEffect(() => {
    if (generatedPalettes && step === 'preview') {
      // Small debounce to prevent excessive updates during rapid color picker dragging
      const timeoutId = setTimeout(() => {
        try {
          const palettes = generateAllBrandPalettes({
            mainColor: brandInputs.mainColor,
            greenColor: brandInputs.greenColor,
            yellowColor: brandInputs.yellowColor,
            redColor: brandInputs.redColor
          }, brandInputs.enableAccessibilityAdjustments ? brandInputs.accessibilityLevel : undefined, brandInputs.harmonizeWithBrand);
          
          const css = generateCSSFromPalettes(
            palettes,
            brandInputs.fontFamilySans,
            brandInputs.fontFamilySerif,
            brandInputs.fontFamilyMono,
            brandInputs.typographyMappings,
            brandInputs.baseFontSize,
            brandInputs.enableAccessibilityAdjustments ? brandInputs.accessibilityLevel : undefined
          );
          
          setGeneratedPalettes(palettes);
          setGeneratedCSS(css);
        } catch (error) {
          console.error('Failed to regenerate palettes:', error);
        }
      }, 50); // 50ms debounce for responsive but not overwhelming updates
      
      return () => clearTimeout(timeoutId);
    }
  }, [
    // Always watch these for live updates
    brandInputs.harmonizeWithBrand,
    brandInputs.enableAccessibilityAdjustments,
    brandInputs.accessibilityLevel,
    // Watch brand color always (affects everything when harmonized)
    brandInputs.mainColor,
    // Watch individual semantic colors only when harmonization is OFF
    ...(brandInputs.harmonizeWithBrand ? [] : [
      brandInputs.greenColor,
      brandInputs.yellowColor, 
      brandInputs.redColor
    ]),
    // Typography affects all palettes
    brandInputs.fontFamilySans,
    brandInputs.fontFamilySerif,
    brandInputs.fontFamilyMono,
    brandInputs.typographyMappings,
    brandInputs.baseFontSize
  ]);

  const handleInputChange = (field: keyof BrandInputs, value: string | number | boolean) => {
    setBrandInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTypographyMappingChange = (
    styleToken: keyof BrandInputs['typographyMappings'], 
    fontCategory: 'sans' | 'serif' | 'mono'
  ) => {
    setBrandInputs(prev => ({
      ...prev,
      typographyMappings: {
        ...prev.typographyMappings,
        [styleToken]: fontCategory
      }
    }));
  };

  const generatePalette = () => {
    try {
      // Generate OKLCH-based palettes
      const palettes = generateAllBrandPalettes({
        mainColor: brandInputs.mainColor,
        greenColor: brandInputs.greenColor,
        yellowColor: brandInputs.yellowColor,
        redColor: brandInputs.redColor
      }, brandInputs.enableAccessibilityAdjustments ? brandInputs.accessibilityLevel : undefined, brandInputs.harmonizeWithBrand);
      
      // Generate CSS from palettes
      const css = generateCSSFromPalettes(
        palettes,
        brandInputs.fontFamilySans,
        brandInputs.fontFamilySerif,
        brandInputs.fontFamilyMono,
        brandInputs.typographyMappings,
        brandInputs.baseFontSize,
        brandInputs.enableAccessibilityAdjustments ? brandInputs.accessibilityLevel : undefined
      );
      
      setGeneratedPalettes(palettes);
      setGeneratedCSS(css);
      setStep('preview');
      
      // Scroll to top when changing to preview
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Failed to generate palettes:', error);
      alert('Failed to generate color palettes. Please check your color values.');
    }
  };

  const exportCSS = () => {
    if (!generatedCSS) return;
    
    const blob = new Blob([generatedCSS], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quick-generated-sds-theme.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportForFigma = () => {
    if (!generatedPalettes) return;
    
    const tokens = generateTokenExport(
      generatedPalettes,
      brandInputs.fontFamilySans,
      brandInputs.fontFamilySerif,
      brandInputs.fontFamilyMono,
      brandInputs.typographyMappings,
      brandInputs.baseFontSize,
      brandInputs.enableAccessibilityAdjustments ? brandInputs.accessibilityLevel : undefined
    );
    
    const blob = new Blob([JSON.stringify(tokens, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quick-generated-sds-tokens.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (step === 'inputs') {
    return (
      <div className="quick-generate-wizard">
        <Section padding="600">
          <Flex direction="column" gap="600" style={{ maxWidth: '800px', margin: '0 auto' } as React.CSSProperties}>
            {/* Header */}
            <Flex direction="column" alignSecondary="center" gap="400">
              <Button variant="subtle" onClick={onBack}>← Back to Mode Selection</Button>
              <TextHeading>Quick Generate Design System</TextHeading>
              <TextSubheading>Customize your brand colors, typography, and spacing with this simplified approach</TextSubheading>
            </Flex>

            {/* Inputs */}
            <Flex direction="column" gap="600">
              {/* Brand Color */}
              <Section padding="600" variant="stroke">
                <TextHeading>Brand Color</TextHeading>
                <Flex direction="column" gap="600">
                  {/* Main Brand Color */}
                  <Flex direction="row" gap="300" alignSecondary="center" className="keep-row">
                    <Text style={{ flex: '0 0 200px' } as React.CSSProperties}>Primary Brand Color</Text>
                    <div style={{ position: 'relative' } as React.CSSProperties}>
                      <div 
                        className="sds-color-preview" 
                        style={{ 
                          width: '40px', 
                          height: '40px', 
                          backgroundColor: brandInputs.mainColor, 
                          border: '1px solid var(--sds-color-border-default-default)', 
                          borderRadius: 'var(--sds-size-radius-100)', 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('main-color-input')?.click()}
                      />
                      <input
                        id="main-color-input"
                        type="color"
                        value={brandInputs.mainColor}
                        onChange={(e) => handleInputChange('mainColor', e.target.value)}
                        style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          width: '40px', 
                          height: '40px', 
                          opacity: 0, 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="#2c2c2c"
                      value={brandInputs.mainColor}
                      onChange={(e) => handleInputChange('mainColor', e.target.value)}
                      className="sds-input"
                      style={{ flex: '1 1 0%' } as React.CSSProperties}
                    />
                    <PalettePreview 
                      color={brandInputs.mainColor} 
                      colorType="brand" 
                      defaultSDSColors={generatedPalettes?.brand || defaultSDSPalettes.brand}
                      isInPreviewMode={false}
                    />
                  </Flex>
                  
                  {/* Brand Harmonization */}
                  <Flex direction="column" gap="300" style={{ 
                    padding: 'var(--sds-size-space-400)', 
                    backgroundColor: 'var(--sds-color-background-default-tertiary)', 
                    borderRadius: 'var(--sds-size-radius-200)',
                    border: '1px solid var(--sds-color-border-default-secondary)'
                  } as React.CSSProperties}>
                    <Text style={{ fontWeight: 'var(--sds-typography-weight-strong)' } as React.CSSProperties}>Semantic Color Harmonization</Text>
                    <Text style={{ fontSize: '0.875rem', color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                      {brandInputs.harmonizeWithBrand 
                        ? "✨ Success, warning, and danger colors are automatically matched to your brand's saturation intensity"
                        : "Automatically adjust success, warning, and danger colors to match your brand's saturation level for a cohesive design system"
                      }
                    </Text>
                    <SwitchField 
                      label={brandInputs.harmonizeWithBrand ? "🎨 Harmonized with brand" : "Harmonize semantic colors"}
                      isSelected={brandInputs.harmonizeWithBrand}
                      onChange={(value: boolean) => handleInputChange('harmonizeWithBrand', value)}
                    />
                  </Flex>
                </Flex>
              </Section>

              {/* Semantic Colors */}
              <Section padding="600">
                <TextHeading>Semantic Colors</TextHeading>
                <Text style={{ fontSize: '0.875rem', color: 'var(--sds-color-text-default-secondary)', marginBottom: 'var(--sds-size-space-400)' } as React.CSSProperties}>
                  {brandInputs.harmonizeWithBrand 
                    ? "These colors are automatically harmonized with your brand color above. Toggle harmonization off to customize independently." 
                    : "Choose independent colors for success, warning, and danger states"
                  }
                </Text>
                <Flex direction="column" gap="400" style={{ 
                  opacity: brandInputs.harmonizeWithBrand ? 0.6 : 1,
                  pointerEvents: brandInputs.harmonizeWithBrand ? 'none' : 'auto'
                } as React.CSSProperties}>

                  {/* Success Color */}
                  <Flex direction="row" gap="300" alignSecondary="center" className="keep-row">
                    <Text style={{ flex: '0 0 200px' } as React.CSSProperties}>Success/Positive Color</Text>
                    <div style={{ position: 'relative' } as React.CSSProperties}>
                      <div 
                        className="sds-color-preview" 
                        style={{ 
                          width: '40px', 
                          height: '40px', 
                          backgroundColor: brandInputs.greenColor, 
                          border: '1px solid var(--sds-color-border-default-default)', 
                          borderRadius: 'var(--sds-size-radius-100)', 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('green-color-input')?.click()}
                      />
                      <input
                        id="green-color-input"
                        type="color"
                        value={brandInputs.greenColor}
                        onChange={(e) => handleInputChange('greenColor', e.target.value)}
                        style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          width: '40px', 
                          height: '40px', 
                          opacity: 0, 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="#14ae5c"
                      value={brandInputs.greenColor}
                      onChange={(e) => handleInputChange('greenColor', e.target.value)}
                      className="sds-input"
                      style={{ flex: '1 1 0%' } as React.CSSProperties}
                    />
                    <PalettePreview 
                      color={brandInputs.greenColor} 
                      colorType="green" 
                      defaultSDSColors={generatedPalettes?.green || defaultSDSPalettes.green}
                      isInPreviewMode={false}
                    />
                  </Flex>

                  {/* Warning Color */}
                  <Flex direction="row" gap="300" alignSecondary="center" className="keep-row">
                    <Text style={{ flex: '0 0 200px' } as React.CSSProperties}>Warning/Caution Color</Text>
                    <div style={{ position: 'relative' } as React.CSSProperties}>
                      <div 
                        className="sds-color-preview" 
                        style={{ 
                          width: '40px', 
                          height: '40px', 
                          backgroundColor: brandInputs.yellowColor, 
                          border: '1px solid var(--sds-color-border-default-default)', 
                          borderRadius: 'var(--sds-size-radius-100)', 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('yellow-color-input')?.click()}
                      />
                      <input
                        id="yellow-color-input"
                        type="color"
                        value={brandInputs.yellowColor}
                        onChange={(e) => handleInputChange('yellowColor', e.target.value)}
                        style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          width: '40px', 
                          height: '40px', 
                          opacity: 0, 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="#e8b931"
                      value={brandInputs.yellowColor}
                      onChange={(e) => handleInputChange('yellowColor', e.target.value)}
                      className="sds-input"
                      style={{ flex: '1 1 0%' } as React.CSSProperties}
                    />
                    <PalettePreview 
                      color={brandInputs.yellowColor} 
                      colorType="yellow" 
                      defaultSDSColors={generatedPalettes?.yellow || defaultSDSPalettes.yellow}
                      isInPreviewMode={false}
                    />
                  </Flex>

                  {/* Danger Color */}
                  <Flex direction="row" gap="300" alignSecondary="center" className="keep-row">
                    <Text style={{ flex: '0 0 200px' } as React.CSSProperties}>Danger/Error Color</Text>
                    <div style={{ position: 'relative' } as React.CSSProperties}>
                      <div 
                        className="sds-color-preview" 
                        style={{ 
                          width: '40px', 
                          height: '40px', 
                          backgroundColor: brandInputs.redColor, 
                          border: '1px solid var(--sds-color-border-default-default)', 
                          borderRadius: 'var(--sds-size-radius-100)', 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('red-color-input')?.click()}
                      />
                      <input
                        id="red-color-input"
                        type="color"
                        value={brandInputs.redColor}
                        onChange={(e) => handleInputChange('redColor', e.target.value)}
                        style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          width: '40px', 
                          height: '40px', 
                          opacity: 0, 
                          cursor: 'pointer' 
                        } as React.CSSProperties}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="#ec221f"
                      value={brandInputs.redColor}
                      onChange={(e) => handleInputChange('redColor', e.target.value)}
                      className="sds-input"
                      style={{ flex: '1 1 0%' } as React.CSSProperties}
                    />
                                        <PalettePreview 
                      color={brandInputs.redColor} 
                      colorType="red" 
                      defaultSDSColors={generatedPalettes?.red || defaultSDSPalettes.red}
                      isInPreviewMode={false}
                    />
                  </Flex>

                  {/* Accessibility Controls */}
                  <Flex direction="column" gap="400">
                    <Flex direction="column" gap="300">
                      <Text>Accessibility Adjustments</Text>
                      <Text style={{ fontSize: '0.875rem', color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                        Choose whether to automatically adjust your colors for better contrast
                      </Text>
                      <SwitchField 
                        label="Auto-adjust colors for accessibility compliance"
                        isSelected={brandInputs.enableAccessibilityAdjustments}
                        onChange={(value: boolean) => handleInputChange('enableAccessibilityAdjustments', value)}
                      />
                    </Flex>
                    
                    {brandInputs.enableAccessibilityAdjustments && (
                      <Flex direction="column" gap="300">
                        <Text>Compliance Level</Text>
                        <Text style={{ fontSize: '0.875rem', color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                          Controls contrast ratios for adjusted color combinations
                        </Text>
                        <div style={{ width: '200px' } as React.CSSProperties}>
                          <SelectField
                            selectedKey={brandInputs.accessibilityLevel}
                            onSelectionChange={(value) => handleInputChange('accessibilityLevel', value as 'AA' | 'AAA')}
                          >
                            <SelectItem id="AA">WCAG AA (4.5:1 contrast)</SelectItem>
                            <SelectItem id="AAA">WCAG AAA (7:1 contrast)</SelectItem>
                          </SelectField>
                        </div>
                      </Flex>
                    )}
                  </Flex>
                </Flex>
              </Section>

              {/* Typography System */}
              <Section padding="600">
                <TextHeading>Typography System</TextHeading>
                <Flex direction="column" gap="400">
                  <Flex direction="column" gap="300">
                    <Text>Sans-serif Font Family</Text>
                    <input
                      type="text"
                      placeholder="inter"
                      value={brandInputs.fontFamilySans}
                      onChange={(e) => handleInputChange('fontFamilySans', e.target.value)}
                      className="sds-input"
                    />
                  </Flex>

                  <Flex direction="column" gap="300">
                    <Text>Serif Font Family</Text>
                    <input
                      type="text"
                      placeholder="noto serif"
                      value={brandInputs.fontFamilySerif}
                      onChange={(e) => handleInputChange('fontFamilySerif', e.target.value)}
                      className="sds-input"
                    />
                  </Flex>

                  <Flex direction="column" gap="300">
                    <Text>Monospace Font Family</Text>
                    <input
                      type="text"
                      placeholder="roboto mono"
                      value={brandInputs.fontFamilyMono}
                      onChange={(e) => handleInputChange('fontFamilyMono', e.target.value)}
                      className="sds-input"
                    />
                  </Flex>

                  <Flex direction="column" gap="300">
                    <Text>Base Font Size</Text>
                    <input
                      type="number"
                      value={brandInputs.baseFontSize}
                      onChange={(e) => handleInputChange('baseFontSize', parseInt(e.target.value) || 16)}
                      className="sds-input"
                      min="10"
                      max="24"
                      step="1"
                    />
                  </Flex>
                 </Flex>
              </Section>

              {/* Typography Style Mapping */}
              <Section padding="600">
                <TextHeading>Typography Style Mapping</TextHeading>
                <Text>Map each text style to one of your font families</Text>
                <Flex direction="column" gap="400" style={{ width: '100%' } as React.CSSProperties}>
                  <div style={{ width: '100%' } as React.CSSProperties}>
                    <Flex direction="column" gap="300" style={{ width: '100%' } as React.CSSProperties}>
                      {Object.entries(brandInputs.typographyMappings).map(([styleToken, currentMapping]) => (
                        <Flex key={styleToken} direction="row" gap="300" alignSecondary="center" style={{ width: '100%' } as React.CSSProperties}>
                          <Text style={{ flex: '1 1 0%' } as React.CSSProperties}>
                            {styleToken.replace('sds-typography-', '').replace('-font-family', '')}
                          </Text>
                          <div style={{ width: '140px', flexShrink: 0 } as React.CSSProperties}>
                            <SelectField
                              selectedKey={currentMapping}
                              onSelectionChange={(value) => handleTypographyMappingChange(
                                styleToken as keyof BrandInputs['typographyMappings'], 
                                value as 'sans' | 'serif' | 'mono'
                              )}
                            >
                              <SelectItem id="sans">Sans-serif</SelectItem>
                              <SelectItem id="serif">Serif</SelectItem>
                              <SelectItem id="mono">Monospace</SelectItem>
                            </SelectField>
                          </div>
                        </Flex>
                      ))}
                    </Flex>
                  </div>
                </Flex>
              </Section>

              {/* Generate Button */}
              <Flex direction="column" alignSecondary="center" gap="400">
                <Button onClick={generatePalette}>Generate Design System</Button>
              </Flex>
            </Flex>
          </Flex>
        </Section>
      </div>
    );
  }

  if (step === 'preview') {
    return (
      <div className="quick-generate-preview">
        <Section padding="600">
          <Flex direction="column" gap="600" style={{ maxWidth: '800px', margin: '0 auto' } as React.CSSProperties}>
            {/* Header */}
            <Flex direction="column" alignSecondary="center" gap="400">
              <Button variant="subtle" onClick={() => {
                setStep('inputs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}>← Edit Inputs</Button>
              <TextHeading>Your Generated Design System</TextHeading>
              <TextSubheading>Preview your components with the new design tokens</TextSubheading>
            </Flex>

            {/* Component Preview */}
            <Flex direction="column" gap="600">
              {/* Buttons */}
              <Section padding="600" variant="stroke">
                <TextHeading>Buttons</TextHeading>
                <Flex direction="column" gap="400">
                  <Flex direction="row" gap="300" className="keep-row">
                    <Button variant="primary">
                      <IconStar size="16" />
                      Brand Primary
                    </Button>
                    <Button variant="neutral">
                      <IconStar size="16" />
                      Neutral
                    </Button>
                    <Button variant="subtle">
                      <IconStar size="16" />
                      Subtle
                    </Button>
                  </Flex>
                  <Flex direction="row" gap="300" className="keep-row">
                                         <Button variant="primary" className="button-variant-danger-primary">
                      <IconStar size="16" />
                      Danger Primary
                    </Button>
                    <Button variant="subtle" className="button-variant-danger-subtle">
                      <IconStar size="16" />
                      Danger Subtle
                    </Button>
                  </Flex>
                </Flex>
              </Section>

              {/* Notifications */}
              <Section padding="600" variant="stroke">
                <TextHeading>Notifications</TextHeading>
                <Flex direction="column" gap="400">
                  <Notification variant="message" isDismissible icon={<IconInfo size="20" />}>
                    <TextStrong>Information Update</TextStrong>
                    <Text>This is a message notification using default colors and your custom typography.</Text>
                    <Button size="small">
                      <IconStar size="14" />
                      View Details
                    </Button>
                  </Notification>
                  <Notification variant="alert" isDismissible icon={<IconAlertCircle size="20" />}>
                    <TextStrong>Alert: Action Required</TextStrong>
                    <Text>This is an alert notification using your custom danger/error color tokens.</Text>
                    <ButtonDanger size="small">
                      <IconStar size="14" />
                      Fix Issue
                    </ButtonDanger>
                  </Notification>
                </Flex>
              </Section>

              {/* Form Elements */}
              <Section padding="600" variant="stroke">
                <TextHeading>Form Elements</TextHeading>
                <Flex direction="column" gap="400">
                  {/* Input Fields */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Input Fields</TextSubheading>
                    <Flex direction="column" gap="300">
                      <InputField 
                        label="Email Address" 
                        placeholder="Enter your email" 
                        description="We'll use this to send you updates"
                        type="email"
                      />
                      <InputField 
                        label="Password" 
                        placeholder="Enter your password" 
                        type="password"
                        isRequired
                      />
                      <TextareaField 
                        label="Comments" 
                        placeholder="Share your thoughts..." 
                        description="Optional feedback about your experience"
                      />
                    </Flex>
                  </Flex>

                  {/* Selection Controls */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Selection Controls</TextSubheading>
                    <Flex direction="column" gap="300">
                      <Fieldset>
                        <Legend>Notification Preference</Legend>
                        <Text>Choose how you'd like to receive updates</Text>
                        <RadioGroup>
                          <RadioField value="email" label="Email notifications" />
                          <RadioField value="sms" label="SMS notifications" />
                          <RadioField value="none" label="No notifications" />
                        </RadioGroup>
                      </Fieldset>
                      
                      <CheckboxGroup>
                        <CheckboxField value="newsletter" label="Subscribe to newsletter" defaultSelected />
                        <CheckboxField value="2fa" label="Enable two-factor authentication" />
                        <CheckboxField value="remember" label="Remember my preferences" />
                      </CheckboxGroup>
                    </Flex>
                  </Flex>

                  {/* Switches and Toggles */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Switches & Toggles</TextSubheading>
                    <SwitchGroup>
                      <SwitchField label="Dark mode" />
                      <SwitchField label="Email notifications" />
                      <SwitchField label="Auto-save" />
                    </SwitchGroup>
                  </Flex>
                </Flex>
              </Section>

              {/* Tags and Other Elements */}
              <Section padding="600" variant="stroke">
                <TextHeading>Tags & Elements</TextHeading>
                <Flex direction="column" gap="400">
                  {/* Tag Primary Variants */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Tag Primary Variants</TextSubheading>
                    <Flex direction="row" gap="300" className="keep-row">
                      <Tag scheme="brand" variant="primary">Brand Primary</Tag>
                      <Tag scheme="danger" variant="primary">Danger Primary</Tag>
                      <Tag scheme="positive" variant="primary">Positive Primary</Tag>
                      <Tag scheme="warning" variant="primary">Warning Primary</Tag>
                      <Tag scheme="neutral" variant="primary">Neutral Primary</Tag>
                    </Flex>
                  </Flex>

                  {/* Tag Secondary Variants */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Tag Secondary Variants</TextSubheading>
                    <Flex direction="row" gap="300" className="keep-row">
                      <Tag scheme="brand" variant="secondary">Brand Secondary</Tag>
                      <Tag scheme="danger" variant="secondary">Danger Secondary</Tag>
                      <Tag scheme="positive" variant="secondary">Positive Secondary</Tag>
                      <Tag scheme="warning" variant="secondary">Warning Secondary</Tag>
                      <Tag scheme="neutral" variant="secondary">Neutral Secondary</Tag>
                    </Flex>
                  </Flex>

                  {/* Removable Tags */}
                  <Flex direction="column" gap="200">
                    <TextSubheading>Removable Tags</TextSubheading>
                    <Flex direction="row" gap="300" className="keep-row">
                      <Tag scheme="brand" variant="primary" onRemove={() => {}}>Brand Removable</Tag>
                      <Tag scheme="danger" variant="secondary" onRemove={() => {}}>Danger Removable</Tag>
                      <Tag scheme="positive" variant="primary" onRemove={() => {}}>Positive Removable</Tag>
                      <Tag scheme="warning" variant="secondary" onRemove={() => {}}>Warning Removable</Tag>
                    </Flex>
                  </Flex>
                </Flex>
              </Section>
            </Flex>

            {/* Export Actions */}
            <Flex direction="column" alignSecondary="center" gap="400">
              <Flex direction="row" gap="300" className="keep-row">
                <Button onClick={exportCSS}>Export CSS</Button>
                <Button onClick={exportForFigma}>Export for Figma</Button>
              </Flex>
                             <Button variant="primary" onClick={() => {
                setStep('complete');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}>Complete Setup</Button>
            </Flex>
          </Flex>
        </Section>
      </div>
    );
  }

  // Complete step
  return (
    <div className="quick-generate-complete">
      <Section padding="600">
        <Flex direction="column" gap="600" alignSecondary="center" style={{ maxWidth: '800px', margin: '0 auto' } as React.CSSProperties}>
          <TextHeading>🎉 Design System Generated!</TextHeading>
          <TextSubheading>Your custom design system is ready to use</TextSubheading>
          
          <Flex direction="column" gap="400">
            <Text>You can now:</Text>
            <Flex direction="column" gap="200">
              <Text>• Import the generated tokens into Figma</Text>
              <Text>• Use the CSS file in your web projects</Text>
              <Text>• Customize further with the full editor</Text>
            </Flex>
          </Flex>

          <Flex direction="row" gap="300" className="keep-row">
            <Button onClick={() => {
              setStep('preview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}>← Back to Preview</Button>
                         <Button variant="primary" onClick={onBack}>Start Over</Button>
          </Flex>
        </Flex>
      </Section>
    </div>
  );
};

export default QuickGenerateWizard;
