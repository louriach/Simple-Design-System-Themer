import React, { useState } from 'react';
import { Button, Text, TextHeading, TextSubheading } from '../../figma-sds/src/ui/primitives';
import { Flex, Section } from '../../figma-sds/src/ui/layout';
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
                  <Flex direction="column" gap="200">
                    <Flex alignSecondary="center" gap="300">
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
                        style={{ opacity: 0, position: 'absolute', pointerEvents: 'none' }}
                      />
                      <Text>Click to choose color</Text>
                    </Flex>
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
                  <Flex direction="column" gap="200">
                    <Flex alignSecondary="center" gap="300">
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
                        style={{ opacity: 0, position: 'absolute', pointerEvents: 'none' }}
                      />
                      <Text>Click to choose color</Text>
                    </Flex>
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
                  <Flex direction="column" gap="200">
                    <Flex alignSecondary="center" gap="300">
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
                        style={{ opacity: 0, position: 'absolute', pointerEvents: 'none' }}
                      />
                      <Text>Click to choose color</Text>
                    </Flex>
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
                  <Flex direction="column" gap="200">
                    <Flex alignSecondary="center" gap="300">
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
                        style={{ opacity: 0, position: 'absolute', pointerEvents: 'none' }}
                      />
                      <Text>Click to choose color</Text>
                    </Flex>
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
                  <Flex alignSecondary="center" gap="300">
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
    return (
      <div className="quick-generate-preview">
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
                {/* Buttons */}
                <Flex direction="column" gap="300">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Buttons
                  </Text>
                  <Flex direction="column" gap="300">
                    <Button>Primary Action</Button>
                    <Button variant="subtle">Secondary Action</Button>
                    <div className="button button-variant-danger-primary button-size-medium">
                      Danger Action
                    </div>
                  </Flex>
                </Flex>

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

                {/* Color Applications */}
                <Flex direction="column" gap="300">
                  <Text style={{ fontWeight: 'var(--sds-typography-weight-medium)' } as React.CSSProperties}>
                    Brand Color Applications
                  </Text>
                  <Flex direction="column" gap="300">
                    <div style={{
                      padding: 'var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: generatedPalettes?.brand['600'],
                      color: generatedPalettes?.brand['100'],
                      font: 'var(--sds-font-body-base)'
                    } as React.CSSProperties}>
                      Brand Card
                    </div>
                    <div style={{
                      padding: 'var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: generatedPalettes?.green['100'],
                      color: generatedPalettes?.green['800'],
                      border: `1px solid ${generatedPalettes?.green['300']}`,
                      font: 'var(--sds-font-body-base)'
                    } as React.CSSProperties}>
                      Success Message
                    </div>
                    <div style={{
                      padding: 'var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: generatedPalettes?.yellow['100'],
                      color: generatedPalettes?.yellow['900'],
                      border: `1px solid ${generatedPalettes?.yellow['300']}`,
                      font: 'var(--sds-font-body-base)'
                    } as React.CSSProperties}>
                      Warning Alert
                    </div>
                    <div style={{
                      padding: 'var(--sds-size-space-400)',
                      borderRadius: 'var(--sds-size-radius-200)',
                      background: generatedPalettes?.red['100'],
                      color: generatedPalettes?.red['800'],
                      border: `1px solid ${generatedPalettes?.red['300']}`,
                      font: 'var(--sds-font-body-base)'
                    } as React.CSSProperties}>
                      Error Message
                    </div>
                  </Flex>
                </Flex>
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
              <Flex direction="column" gap="300">
                <Button variant="subtle" onClick={exportCSS}>
                  Export CSS
                </Button>
                <Button variant="subtle" onClick={exportForFigma}>
                  Export for Figma
                </Button>
                <Button onClick={() => setStep('complete')}>
                  Complete Setup →
                </Button>
              </Flex>
            </Flex>
          </Flex>
        </Section>
      </div>
    );
  }

  return null;
};

export default QuickGenerateWizard;
