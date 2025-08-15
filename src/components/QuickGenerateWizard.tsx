import React, { useState } from 'react';

// Import SDS components - same as ComponentPreview
import { 
  Button, 
  ButtonGroup,
  Text, 
  TextHeading,
  TextSubheading,
  TextStrong,
  Input,
  Textarea,
  Notification,
  Tag,
  Avatar,
  Link,
  Select,
  SwitchField,
  SwitchGroup,
  CheckboxField,
  CheckboxGroup
} from '../../figma-sds/src/ui/primitives';
import { Flex, Section } from '../../figma-sds/src/ui/layout';

// Import icons
import { 
  IconInfo,
  IconAlertCircle
} from '../../figma-sds/src/ui/icons';

import { generateAllBrandPalettes, generateCSSFromPalettes, generateTokenExport, type BrandPalettes } from '../utils/colorPaletteGenerator';

interface BrandInputs {
  mainColor: string;
  greenColor: string;
  yellowColor: string;
  redColor: string;
  fontFamily: string;
  baseFontSize: number;
}

interface QuickGenerateWizardProps {
  onBack: () => void;
}

const QuickGenerateWizard: React.FC<QuickGenerateWizardProps> = ({ onBack }) => {
  const [step, setStep] = useState<'inputs' | 'preview' | 'complete'>('inputs');
  const [brandInputs, setBrandInputs] = useState<BrandInputs>({
    mainColor: '#3b82f6',
    greenColor: '#10b981',
    yellowColor: '#f59e0b',
    redColor: '#ef4444',
    fontFamily: 'Inter',
    baseFontSize: 16
  });
  const [generatedPalettes, setGeneratedPalettes] = useState<BrandPalettes | null>(null);
  const [generatedCSS, setGeneratedCSS] = useState<string>('');

  const handleInputChange = (field: keyof BrandInputs, value: string | number) => {
    setBrandInputs(prev => ({
      ...prev,
      [field]: value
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
      });
      
      // Generate CSS from palettes
      const css = generateCSSFromPalettes(
        palettes,
        brandInputs.fontFamily,
        brandInputs.baseFontSize
      );
      
      setGeneratedPalettes(palettes);
      setGeneratedCSS(css);
      setStep('preview');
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
    
    const tokenExport = generateTokenExport(
      generatedPalettes,
      brandInputs.fontFamily,
      brandInputs.baseFontSize
    );
    
    const blob = new Blob([JSON.stringify(tokenExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quick-generated-sds-tokens-for-figma.json';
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
              <Button variant="subtle" onClick={onBack}>← Back</Button>
              <Flex direction="column" gap="100">
                <TextHeading>Quick Generate</TextHeading>
                <Text>Create your design system from brand essentials</Text>
              </Flex>
            </Flex>

            {/* Brand Colors Section */}
            <Flex 
              direction="column" 
              gap="400" 
              style={{
                background: 'var(--sds-color-background-default-secondary)',
                padding: 'var(--sds-size-space-600)',
                borderRadius: 'var(--sds-size-radius-200)',
                border: '1px solid var(--sds-color-border-default-default)'
              } as React.CSSProperties}
            >
              <TextHeading>Brand Colors</TextHeading>
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                Choose your core brand colors. We'll generate 10 shades for each using perceptually uniform OKLCH color space.
              </TextSubheading>
              
              <Flex direction="column" gap="400">
                {/* Main Brand Color */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Main Brand Color
                  </Text>
                  <Flex direction="row" alignSecondary="center" gap="300" className="keep-row">
                    <div style={{ position: 'relative' }}>
                      <div 
                        className="sds-color-preview"
                        style={{ 
                          width: '48px',
                          height: '48px',
                          backgroundColor: brandInputs.mainColor,
                          borderRadius: '8px',
                          border: '1px solid #d9d9d9',
                          cursor: 'pointer'
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('main-color')?.click()}
                      />
                      <input
                        id="main-color"
                        type="color"
                        value={brandInputs.mainColor}
                        onChange={(e) => handleInputChange('mainColor', e.target.value)}
                        style={{ 
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '48px',
                          height: '48px',
                          opacity: 0,
                          cursor: 'pointer'
                        }}
                      />
                    </div>
                    <input
                      type="text"
                      value={brandInputs.mainColor}
                      onChange={(e) => handleInputChange('mainColor', e.target.value)}
                      className="sds-input"
                      placeholder="#3b82f6"
                    />
                  </Flex>
                </Flex>

                {/* Green Accent */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Success/Positive Color
                  </Text>
                  <Flex direction="row" alignSecondary="center" gap="300" className="keep-row">
                    <div style={{ position: 'relative' }}>
                      <div 
                        className="sds-color-preview"
                        style={{ 
                          width: '48px',
                          height: '48px',
                          backgroundColor: brandInputs.greenColor,
                          borderRadius: '8px',
                          border: '1px solid #d9d9d9',
                          cursor: 'pointer'
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('green-color')?.click()}
                      />
                      <input
                        id="green-color"
                        type="color"
                        value={brandInputs.greenColor}
                        onChange={(e) => handleInputChange('greenColor', e.target.value)}
                        style={{ 
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '48px',
                          height: '48px',
                          opacity: 0,
                          cursor: 'pointer'
                        }}
                      />
                    </div>
                    <input
                      type="text"
                      value={brandInputs.greenColor}
                      onChange={(e) => handleInputChange('greenColor', e.target.value)}
                      className="sds-input"
                      placeholder="#10b981"
                    />
                  </Flex>
                </Flex>

                {/* Yellow Accent */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Warning/Caution Color
                  </Text>
                  <Flex direction="row" alignSecondary="center" gap="300" className="keep-row">
                    <div style={{ position: 'relative' }}>
                      <div 
                        className="sds-color-preview"
                        style={{ 
                          width: '48px',
                          height: '48px',
                          backgroundColor: brandInputs.yellowColor,
                          borderRadius: '8px',
                          border: '1px solid #d9d9d9',
                          cursor: 'pointer'
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('yellow-color')?.click()}
                      />
                      <input
                        id="yellow-color"
                        type="color"
                        value={brandInputs.yellowColor}
                        onChange={(e) => handleInputChange('yellowColor', e.target.value)}
                        style={{ 
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '48px',
                          height: '48px',
                          opacity: 0,
                          cursor: 'pointer'
                        }}
                      />
                    </div>
                    <input
                      type="text"
                      value={brandInputs.yellowColor}
                      onChange={(e) => handleInputChange('yellowColor', e.target.value)}
                      className="sds-input"
                      placeholder="#f59e0b"
                    />
                  </Flex>
                </Flex>

                {/* Red Accent */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Danger/Error Color
                  </Text>
                  <Flex direction="row" alignSecondary="center" gap="300" className="keep-row">
                    <div style={{ position: 'relative' }}>
                      <div 
                        className="sds-color-preview"
                        style={{ 
                          width: '48px',
                          height: '48px',
                          backgroundColor: brandInputs.redColor,
                          borderRadius: '8px',
                          border: '1px solid #d9d9d9',
                          cursor: 'pointer'
                        } as React.CSSProperties}
                        onClick={() => document.getElementById('red-color')?.click()}
                      />
                      <input
                        id="red-color"
                        type="color"
                        value={brandInputs.redColor}
                        onChange={(e) => handleInputChange('redColor', e.target.value)}
                        style={{ 
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '48px',
                          height: '48px',
                          opacity: 0,
                          cursor: 'pointer'
                        }}
                      />
                    </div>
                    <input
                      type="text"
                      value={brandInputs.redColor}
                      onChange={(e) => handleInputChange('redColor', e.target.value)}
                      className="sds-input"
                      placeholder="#ef4444"
                    />
                  </Flex>
                </Flex>
              </Flex>
            </Flex>

            {/* Typography Section */}
            <Flex 
              direction="column" 
              gap="400"
              style={{
                background: 'var(--sds-color-background-default-secondary)',
                padding: 'var(--sds-size-space-600)',
                borderRadius: 'var(--sds-size-radius-200)',
                border: '1px solid var(--sds-color-border-default-default)'
              } as React.CSSProperties}
            >
              <TextHeading>Typography</TextHeading>
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                Set your brand font and base size. We'll generate a proportional type scale for your design system.
              </TextSubheading>
              
              <Flex direction="column" gap="400">
                {/* Font Family */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Font Family
                  </Text>
                  <input
                    type="text"
                    value={brandInputs.fontFamily}
                    onChange={(e) => handleInputChange('fontFamily', e.target.value)}
                    className="sds-input"
                    placeholder="Inter, Roboto, Open Sans..."
                  />
                  <TextSubheading style={{ color: 'var(--sds-color-text-default-tertiary)' } as React.CSSProperties}>
                    Example: "Roboto", "Open Sans", "Helvetica Neue"
                  </TextSubheading>
                </Flex>

                {/* Base Font Size */}
                <Flex direction="column" gap="200">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Base Font Size
                  </Text>
                  <Flex direction="column" alignSecondary="center" gap="300">
                    <input
                      type="number"
                      value={brandInputs.baseFontSize}
                      onChange={(e) => handleInputChange('baseFontSize', parseInt(e.target.value) || 16)}
                      className="sds-input"
                      style={{ width: '80px' }}
                      min="12"
                      max="24"
                    />
                    <Text>px</Text>
                  </Flex>
                  <TextSubheading style={{ color: 'var(--sds-color-text-default-tertiary)' } as React.CSSProperties}>
                    Recommended: 14-18px for web applications
                  </TextSubheading>
                </Flex>
              </Flex>
            </Flex>

            {/* Actions */}
            <Flex direction="column" alignPrimary="end" style={{ paddingTop: 'var(--sds-size-space-400)' } as React.CSSProperties}>
              <Button size="medium" onClick={generatePalette}>
                Generate Design System →
              </Button>
            </Flex>
          </Flex>
        </Section>
      </div>
    );
  }

  if (step === 'preview') {
    // Generate CSS custom properties from the generated palettes
    const generatedCSSVars = generatedPalettes ? (() => {
      const cssVars: Record<string, string> = {};
      
      // Brand primitive tokens
      Object.entries(generatedPalettes.brand).forEach(([shade, color]) => {
        cssVars[`--sds-color-brand-${shade}`] = color;
      });
      
      // Green primitive tokens
      Object.entries(generatedPalettes.green).forEach(([shade, color]) => {
        cssVars[`--sds-color-green-${shade}`] = color;
      });
      
      // Yellow primitive tokens
      Object.entries(generatedPalettes.yellow).forEach(([shade, color]) => {
        cssVars[`--sds-color-yellow-${shade}`] = color;
      });
      
      // Red primitive tokens
      Object.entries(generatedPalettes.red).forEach(([shade, color]) => {
        cssVars[`--sds-color-red-${shade}`] = color;
      });
      
      // Semantic tokens that reference the new primitives
      cssVars['--sds-color-background-brand-default'] = `var(--sds-color-brand-800)`;
      cssVars['--sds-color-background-brand-secondary'] = `var(--sds-color-brand-700)`;
      cssVars['--sds-color-background-brand-tertiary'] = `var(--sds-color-brand-100)`;
      cssVars['--sds-color-background-brand-default-hover'] = `var(--sds-color-brand-900)`;
      cssVars['--sds-color-background-brand-secondary-hover'] = `var(--sds-color-brand-800)`;
      
      cssVars['--sds-color-text-brand-default'] = `var(--sds-color-brand-800)`;
      cssVars['--sds-color-text-brand-secondary'] = `var(--sds-color-brand-700)`;
      cssVars['--sds-color-text-brand-on-brand'] = `var(--sds-color-brand-100)`;
      
      cssVars['--sds-color-border-brand-default'] = `var(--sds-color-brand-800)`;
      cssVars['--sds-color-border-brand-secondary'] = `var(--sds-color-brand-700)`;
      cssVars['--sds-color-border-brand-default-hover'] = `var(--sds-color-brand-900)`;
      
      cssVars['--sds-color-icon-brand-default'] = `var(--sds-color-brand-800)`;
      cssVars['--sds-color-icon-brand-secondary'] = `var(--sds-color-brand-700)`;
      cssVars['--sds-color-icon-brand-on-brand'] = `var(--sds-color-brand-100)`;

      // Other color semantic tokens
      cssVars['--sds-color-background-positive-default'] = `var(--sds-color-green-600)`;
      cssVars['--sds-color-text-positive-default'] = `var(--sds-color-green-700)`;
      cssVars['--sds-color-border-positive-default'] = `var(--sds-color-green-600)`;
      
      cssVars['--sds-color-background-warning-default'] = `var(--sds-color-yellow-500)`;
      cssVars['--sds-color-text-warning-default'] = `var(--sds-color-yellow-800)`;
      cssVars['--sds-color-border-warning-default'] = `var(--sds-color-yellow-600)`;
      
      // Danger tokens - complete set for Button and Notification components
      cssVars['--sds-color-background-danger-default'] = `var(--sds-color-red-600)`;
      cssVars['--sds-color-background-danger-hover'] = `var(--sds-color-red-700)`;
      cssVars['--sds-color-background-danger-tertiary'] = `var(--sds-color-red-100)`;
      cssVars['--sds-color-background-danger-tertiary-hover'] = `var(--sds-color-red-200)`;
      cssVars['--sds-color-text-danger-default'] = `var(--sds-color-red-700)`;
      cssVars['--sds-color-text-danger-on-danger'] = `var(--sds-color-red-100)`;
      cssVars['--sds-color-text-danger-on-danger-tertiary'] = `var(--sds-color-red-800)`;
      cssVars['--sds-color-border-danger-default'] = `var(--sds-color-red-600)`;
      cssVars['--sds-color-border-danger-secondary'] = `var(--sds-color-red-500)`;
      cssVars['--sds-color-icon-danger-on-danger-tertiary'] = `var(--sds-color-red-700)`;

      // Typography tokens
      cssVars['--sds-typography-family-sans'] = `"${brandInputs.fontFamily}", sans-serif`;
      const scale = brandInputs.baseFontSize / 16;
      cssVars['--sds-typography-scale-01'] = `${0.75 * scale}rem`;
      cssVars['--sds-typography-scale-02'] = `${0.875 * scale}rem`;
      cssVars['--sds-typography-scale-03'] = `${1 * scale}rem`;
      cssVars['--sds-typography-scale-04'] = `${1.25 * scale}rem`;
      cssVars['--sds-typography-scale-05'] = `${1.5 * scale}rem`;
      cssVars['--sds-typography-scale-06'] = `${2 * scale}rem`;
      cssVars['--sds-typography-scale-07'] = `${2.5 * scale}rem`;
      cssVars['--sds-typography-scale-08'] = `${3 * scale}rem`;
      cssVars['--sds-typography-scale-09'] = `${4 * scale}rem`;
      cssVars['--sds-typography-scale-10'] = `${4.5 * scale}rem`;
      
      return cssVars;
    })() : {};

    return (
      <div className="quick-generate-preview" style={generatedCSSVars as React.CSSProperties}>
        <Section padding="600">
          <Flex direction="column" gap="600" style={{ maxWidth: '1200px', margin: '0 auto' } as React.CSSProperties}>
            {/* Header */}
            <Flex direction="column" alignSecondary="center" gap="400">
              <Button variant="subtle" onClick={() => setStep('inputs')}>← Edit Inputs</Button>
              <Flex direction="column" gap="100">
                <TextHeading>Preview Your Design System</TextHeading>
                <Text>See how your brand inputs create a complete design system</Text>
              </Flex>
            </Flex>

            {/* Color Palettes */}
            <Flex 
              direction="column" 
              gap="400"
              style={{
                background: 'var(--sds-color-background-default-secondary)',
                padding: 'var(--sds-size-space-600)',
                borderRadius: 'var(--sds-size-radius-200)',
                border: '1px solid var(--sds-color-border-default-default)'
              } as React.CSSProperties}
            >
              <TextHeading>Generated Color Palettes</TextHeading>
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                OKLCH-based palettes with 10 perceptually uniform shades each
              </TextSubheading>
              
              {generatedPalettes && (
                <Flex direction="column" gap="400">
                  {/* Brand Palette */}
                  <Flex direction="column" gap="200">
                    <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                      Brand
                    </Text>
                    <Flex direction="column" gap="100">
                      {Object.entries(generatedPalettes.brand).map(([shade, color]) => (
                        <div
                          key={shade}
                          style={{ 
                            width: 'var(--sds-size-space-1200)',
                            height: 'var(--sds-size-space-1200)',
                            backgroundColor: color,
                            borderRadius: 'var(--sds-size-radius-100)',
                            border: '1px solid var(--sds-color-border-default-secondary)',
                            cursor: 'pointer',
                            position: 'relative'
                          } as React.CSSProperties}
                          title={`brand-${shade}: ${color}`}
                        />
                      ))}
                    </Flex>
                  </Flex>

                  {/* Success Palette */}
                  <Flex direction="column" gap="200">
                    <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                      Success/Positive
                    </Text>
                    <Flex direction="column" gap="100">
                      {Object.entries(generatedPalettes.green).map(([shade, color]) => (
                        <div
                          key={shade}
                          style={{ 
                            width: 'var(--sds-size-space-1200)',
                            height: 'var(--sds-size-space-1200)',
                            backgroundColor: color,
                            borderRadius: 'var(--sds-size-radius-100)',
                            border: '1px solid var(--sds-color-border-default-secondary)',
                            cursor: 'pointer'
                          } as React.CSSProperties}
                          title={`green-${shade}: ${color}`}
                        />
                      ))}
                    </Flex>
                  </Flex>

                  {/* Warning Palette */}
                  <Flex direction="column" gap="200">
                    <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                      Warning/Caution
                    </Text>
                    <Flex direction="column" gap="100">
                      {Object.entries(generatedPalettes.yellow).map(([shade, color]) => (
                        <div
                          key={shade}
                          style={{ 
                            width: 'var(--sds-size-space-1200)',
                            height: 'var(--sds-size-space-1200)',
                            backgroundColor: color,
                            borderRadius: 'var(--sds-size-radius-100)',
                            border: '1px solid var(--sds-color-border-default-secondary)',
                            cursor: 'pointer'
                          } as React.CSSProperties}
                          title={`yellow-${shade}: ${color}`}
                        />
                      ))}
                    </Flex>
                  </Flex>

                  {/* Danger Palette */}
                  <Flex direction="column" gap="200">
                    <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                      Danger/Error
                    </Text>
                    <Flex direction="column" gap="100">
                      {Object.entries(generatedPalettes.red).map(([shade, color]) => (
                        <div
                          key={shade}
                          style={{ 
                            width: 'var(--sds-size-space-1200)',
                            height: 'var(--sds-size-space-1200)',
                            backgroundColor: color,
                            borderRadius: 'var(--sds-size-radius-100)',
                            border: '1px solid var(--sds-color-border-default-secondary)',
                            cursor: 'pointer'
                          } as React.CSSProperties}
                          title={`red-${shade}: ${color}`}
                        />
                      ))}
                    </Flex>
                  </Flex>
                </Flex>
              )}
            </Flex>

            {/* Component Preview */}
            <Flex 
              direction="column" 
              gap="400"
              style={{
                background: 'var(--sds-color-background-default-default)',
                padding: 'var(--sds-size-space-600)',
                borderRadius: 'var(--sds-size-radius-200)',
                border: '1px solid var(--sds-color-border-default-default)'
              } as React.CSSProperties}
            >
              <TextHeading>Component Preview</TextHeading>
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                See your design system applied to core components with proper semantic token mapping
              </TextSubheading>
              
              <Flex direction="column" gap="600">
                {/* Buttons - same as ComponentPreview primitives */}
                <Section padding="800">
                  <Flex direction="column" gap="600">
                    <TextHeading>Buttons</TextHeading>
                    
                    <Flex direction="column" gap="400">
                      <Text>Button Variants with Your Brand Colors</Text>
                      <Flex gap="400" wrap alignPrimary="start">
                        <Button variant="primary" size="medium">Primary (Brand)</Button>
                        <Button variant="neutral" size="medium">Neutral</Button>
                        <Button variant="subtle" size="medium">Subtle</Button>
                        <Button variant="danger-primary" size="medium">Danger Primary (Red)</Button>
                        <Button variant="danger-subtle" size="medium">Danger Subtle</Button>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Typography Preview */}
                <Flex direction="column" gap="300">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Typography Scale
                  </Text>
                  <Flex direction="column" gap="200">
                    <div style={{ 
                      font: `var(--sds-typography-title-page-font-weight) var(--sds-typography-title-page-size-base) "${brandInputs.fontFamily}", sans-serif`,
                      color: 'var(--sds-color-text-default-default)'
                    } as React.CSSProperties}>
                      Page Title ({brandInputs.fontFamily})
                    </div>
                    <div style={{ 
                      font: `var(--sds-typography-heading-font-weight) var(--sds-typography-heading-size-base) "${brandInputs.fontFamily}", sans-serif`,
                      color: 'var(--sds-color-text-default-default)'
                    } as React.CSSProperties}>
                      Section Heading
                    </div>
                    <div style={{ 
                      font: `var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) "${brandInputs.fontFamily}", sans-serif`,
                      color: 'var(--sds-color-text-default-default)'
                    } as React.CSSProperties}>
                      Body text using your custom font at {brandInputs.baseFontSize}px base size
                    </div>
                  </Flex>
                </Flex>

                {/* Notifications - same as ComponentPreview primitives */}
                <Section padding="800" variant="neutral">
                  <Flex direction="column" gap="600">
                    <TextHeading>Notifications & Feedback</TextHeading>
                    <Text>See how your brand colors are applied to notification components</Text>
                    
                    <Flex direction="column" gap="400" style={{ maxWidth: '500px' }}>
                      <Notification variant="message" icon={<IconInfo size="20" />} isDismissible>
                        <TextStrong>Brand Information</TextStrong>
                        <Text>This notification uses your brand colors with semantic token mapping.</Text>
                        <Button size="small">Take Action</Button>
                      </Notification>
                      <Notification variant="alert" icon={<IconAlertCircle size="20" />} isDismissible>
                        <TextStrong>Important Alert</TextStrong>
                        <Text>Your custom design system applies to all alert states automatically.</Text>
                      </Notification>
                    </Flex>
                  </Flex>
                </Section>

                {/* Tags & Data Display */}
                <Section padding="800">
                  <Flex direction="column" gap="600">
                    <TextHeading>Tags & Data Display</TextHeading>
                    <Text>See how your color palettes apply to tag components</Text>
                    
                    <Flex direction="column" gap="400">
                      <Text>Tag Schemes</Text>
                      <Flex gap="300" wrap>
                        <Tag scheme="neutral">Neutral</Tag>
                        <Tag scheme="brand">Brand ({brandInputs.mainColor})</Tag>
                        <Tag scheme="positive">Success ({brandInputs.greenColor})</Tag>
                        <Tag scheme="warning">Warning ({brandInputs.yellowColor})</Tag>
                        <Tag scheme="danger">Error ({brandInputs.redColor})</Tag>
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="400">
                      <Text>Avatars</Text>
                      <Flex gap="400" alignPrimary="start">
                        <Avatar size="small" />
                        <Avatar size="medium" />
                        <Avatar size="large" />
                      </Flex>
                    </Flex>

                    <Flex direction="column" gap="400">
                      <Text>Links</Text>
                      <Flex gap="400" direction="column" alignSecondary="start">
                        <Link href="#">Primary Link (uses brand colors)</Link>
                        <Link href="#">Secondary Link</Link>
                        <Link href="https://example.com">External Link</Link>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>

                {/* Form Controls */}
                <Section padding="800" variant="stroke">
                  <Flex direction="column" gap="600">
                    <TextHeading>Form Controls</TextHeading>
                    <Text>Interactive elements with your custom typography ({brandInputs.fontFamily})</Text>
                    
                    <Flex gap="800" wrap>
                      <Flex direction="column" gap="400" style={{ flex: '1', minWidth: '300px' }}>
                        <Text>Text Inputs</Text>
                        <Input placeholder={`Enter text in ${brandInputs.fontFamily}`} />
                        <Input placeholder="Email address" type="email" />
                        <Textarea placeholder="Your message here..." />
                      </Flex>

                      <Flex direction="column" gap="400" style={{ flex: '1', minWidth: '300px' }}>
                        <Text>Selection Controls</Text>
                        <Select>
                          <option>Choose an option</option>
                          <option>Option 1</option>
                          <option>Option 2</option>
                          <option>Option 3</option>
                        </Select>
                        
                        <CheckboxGroup>
                          <CheckboxField value="terms">Accept terms and conditions</CheckboxField>
                          <CheckboxField value="newsletter" defaultSelected>Subscribe to newsletter</CheckboxField>
                        </CheckboxGroup>
                        
                        <SwitchGroup>
                          <SwitchField>Enable notifications</SwitchField>
                          <SwitchField defaultSelected>Dark mode</SwitchField>
                        </SwitchGroup>
                      </Flex>
                    </Flex>
                  </Flex>
                </Section>
              </Flex>
            </Flex>

            {/* Actions */}
            <Flex 
              direction="column"
              alignSecondary="center" 
              gap="300"
              style={{ paddingTop: 'var(--sds-size-space-400)' } as React.CSSProperties}
            >
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                Ready to use in Figma and code
              </TextSubheading>
              <ButtonGroup align="center">
                <Button variant="subtle" onClick={exportCSS}>
                  Export CSS
                </Button>
                <Button variant="subtle" onClick={exportForFigma}>
                  Export for Figma
                </Button>
                <Button onClick={() => setStep('complete')}>
                  Complete Setup →
                </Button>
              </ButtonGroup>
            </Flex>
          </Flex>
        </Section>
      </div>
    );
  }

  return null;
};

export default QuickGenerateWizard;
