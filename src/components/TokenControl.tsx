import React, { useState, useRef, useEffect } from 'react';
import { DesignToken } from '../token-parser';

interface TokenControlProps {
  token: DesignToken;
  value: string;
  onChange: (newValue: string) => void;
  allTokens?: DesignToken[]; // New prop to access all available tokens
}

// Generic Custom Dropdown Component
interface DropdownOption {
  value: string;
  label: string;
  preview?: React.ReactNode;
}

interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  searchable?: boolean;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ 
  value, 
  onChange, 
  options, 
  placeholder = "Select an option...",
  searchable = true 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Get display value for selected option
  const selectedOption = options.find(option => option.value === value);
  const displayValue = selectedOption ? selectedOption.label : placeholder;

  // Filter options based on search term
  const filteredOptions = searchable 
    ? options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        option.value.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle option selection
  const handleOptionSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      <div 
        className="custom-dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="custom-dropdown-selected">
          {selectedOption?.preview}
          <span className="custom-dropdown-text">{displayValue}</span>
        </div>
        <div className="custom-dropdown-arrow">
          {isOpen ? '▲' : '▼'}
        </div>
      </div>

      {isOpen && (
        <div className="custom-dropdown-dropdown">
          {searchable && (
            <div className="custom-dropdown-search">
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search options..."
                className="custom-dropdown-search-input"
                autoFocus
              />
            </div>
          )}
          <div className="custom-dropdown-options">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`custom-dropdown-option ${value === option.value ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(option.value)}
                >
                  {option.preview}
                  <div className="custom-dropdown-option-text">
                    <span className="custom-dropdown-option-label">
                      {option.label}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="custom-dropdown-no-results">
                No options match "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Custom Color Alias Picker Component (now uses CustomDropdown)
interface ColorAliasPickerProps {
  value: string;
  onChange: (value: string) => void;
  options: DesignToken[];
}

const ColorAliasPicker: React.FC<ColorAliasPickerProps> = ({ value, onChange, options }) => {
  // Get color preview for a token
  const getColorPreview = (token: DesignToken): string => {
    if (token.isPrimitive && token.value.startsWith('#')) {
      return token.value;
    }
    
    // For semantic tokens, try to resolve the alias
    if (token.value.includes('var(--')) {
      const match = token.value.match(/var\(--([^)]+)\)/);
      if (match) {
        const referencedTokenName = match[1];
        const referencedToken = options.find(opt => opt.name === referencedTokenName);
        if (referencedToken && referencedToken.value.startsWith('#')) {
          return referencedToken.value;
        }
      }
    }
    
    // Check if the value itself is a hex color (some semantic tokens might have direct hex values)
    if (token.value.startsWith('#')) {
      return token.value;
    }
    
    // Fallback color for unresolved semantic tokens
    return '#cccccc';
  };

  // Convert color tokens to dropdown options
  const dropdownOptions: DropdownOption[] = options.map(token => ({
    value: token.name,
    label: `${token.name.replace(/^sds-/, '')} ${token.isPrimitive ? '(primitive)' : '(semantic)'}`,
    preview: (
      <div 
        className="color-preview-swatch"
        style={{ backgroundColor: getColorPreview(token) }}
      />
    )
  }));

  return (
    <CustomDropdown
      value={value}
      onChange={onChange}
      options={dropdownOptions}
      placeholder="Select a color token..."
    />
  );
};

export const TokenControl: React.FC<TokenControlProps> = ({ token, value, onChange, allTokens }) => {
  // Helper function to check if value is an alias
  const isAlias = (val: string) => val.trim().startsWith('var(--');
  
  // Helper function to extract variable name from alias
  const extractVariableName = (alias: string) => {
    const match = alias.match(/var\(--([^)]+)\)/);
    return match ? match[1] : '';
  };

  // Helper function to get available color tokens for alias dropdown
  const getAvailableColorTokens = () => {
    if (!allTokens) return [];
    return allTokens
      .filter(t => t.type === 'color')
      .sort((a, b) => {
        // Sort primitives first, then semantic tokens
        if (a.isPrimitive !== b.isPrimitive) {
          return a.isPrimitive ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });
  };

  const renderControl = () => {
    switch (token.type) {
      case 'color':
        const isValueAlias = isAlias(value);
        const availableTokens = getAvailableColorTokens();
        
        return (
          <div className="token-control token-control-color">
            <div className="color-mode-toggle">
              <button
                type="button"
                onClick={() => {
                  if (isValueAlias) {
                    // Switch to raw mode - use a default hex color
                    onChange('#000000');
                  } else {
                    // Switch to alias mode - use first available token
                    const firstToken = availableTokens[0];
                    if (firstToken) {
                      onChange(`var(--${firstToken.name})`);
                    }
                  }
                }}
                className="mode-toggle-btn"
                title={isValueAlias ? 'Switch to raw color' : 'Switch to alias'}
              >
                {isValueAlias ? '🎨' : '🔗'}
              </button>
            </div>
            {isValueAlias ? (
              // Alias control with custom dropdown + text input
              <div className="color-alias-group">
                <ColorAliasPicker
                  value={extractVariableName(value)}
                  onChange={(newValue) => onChange(`var(--${newValue})`)}
                  options={availableTokens}
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="color-text-input"
                  placeholder="var(--sds-color-brand-100)"
                />
              </div>
            ) : (
              // Raw color control with color picker + text input
              <div className="color-input-group">
                <input
                  type="color"
                  value={extractHexColor(value)}
                  onChange={(e) => onChange(e.target.value)}
                  className="color-picker"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="color-text-input"
                  placeholder="#000000"
                />
              </div>
            )}
            <div 
              className="color-preview" 
              style={{ backgroundColor: value }}
              title={`Preview: ${value} ${isValueAlias ? '(alias)' : '(raw)'}`}
            />
          </div>
        );
      
      case 'size':
        return (
          <div className="token-control token-control-size">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="size-input"
              placeholder="1rem"
            />
            {value.includes('rem') && (
              <span className="size-preview">
                ({parseFloat(value) * 16}px)
              </span>
            )}
          </div>
        );
      
      case 'typography':
        if (token.name.includes('family')) {
          const fontFamilyOptions: DropdownOption[] = [
            { value: '"inter"', label: 'Inter' },
            { value: '"roboto mono"', label: 'Roboto Mono' },
            { value: '"noto serif"', label: 'Noto Serif' },
            { value: '"helvetica"', label: 'Helvetica' },
            { value: '"georgia"', label: 'Georgia' },
            { value: '"courier new"', label: 'Courier New' }
          ];
          
          return (
            <CustomDropdown
              value={value}
              onChange={onChange}
              options={fontFamilyOptions}
              placeholder="Select font family..."
            />
          );
        } else if (token.name.includes('weight')) {
          const fontWeightOptions: DropdownOption[] = [
            { value: '100', label: 'Thin (100)' },
            { value: '200', label: 'Extra Light (200)' },
            { value: '300', label: 'Light (300)' },
            { value: '400', label: 'Regular (400)' },
            { value: '500', label: 'Medium (500)' },
            { value: '600', label: 'Semibold (600)' },
            { value: '700', label: 'Bold (700)' },
            { value: '800', label: 'Extra Bold (800)' },
            { value: '900', label: 'Black (900)' }
          ];
          
          return (
            <CustomDropdown
              value={value}
              onChange={onChange}
              options={fontWeightOptions}
              placeholder="Select font weight..."
            />
          );
        } else if (token.name.includes('scale')) {
          return (
            <div className="token-control token-control-typography-scale">
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.125"
                value={parseFloat(value)}
                onChange={(e) => onChange(`${e.target.value}rem`)}
                className="scale-slider"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="scale-input"
                placeholder="1rem"
              />
            </div>
          );
        }
        break;
      
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="generic-input"
          />
        );
    }
  };

  return (
    <div className="token-control-wrapper">
      <div className="token-info">
        <label className="token-label">
          {formatTokenName(token.name)}
        </label>
        {token.description && (
          <span className="token-description">{token.description}</span>
        )}
      </div>
      {renderControl()}
    </div>
  );
};

function extractHexColor(value: string): string {
  // Extract hex color from CSS value (might include alpha)
  const hexMatch = value.match(/#[0-9a-fA-F]{6,8}/);
  return hexMatch ? hexMatch[0].substring(0, 7) : '#000000';
}

function formatTokenName(name: string): string {
  return name
    .replace(/^sds-/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
} 