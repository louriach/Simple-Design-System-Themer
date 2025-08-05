import React from 'react';
import { DesignToken } from '../token-parser';

interface TokenControlProps {
  token: DesignToken;
  value: string;
  onChange: (newValue: string) => void;
}

export const TokenControl: React.FC<TokenControlProps> = ({ token, value, onChange }) => {
  const renderControl = () => {
    switch (token.type) {
      case 'color':
        return (
          <div className="token-control token-control-color">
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
            <div 
              className="color-preview" 
              style={{ backgroundColor: value }}
              title={`Preview: ${value}`}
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
          return (
            <select
              value={value.replace(/['"]/g, '')}
              onChange={(e) => onChange(`"${e.target.value}"`)}
              className="typography-select"
            >
              <option value="inter">Inter</option>
              <option value="roboto mono">Roboto Mono</option>
              <option value="noto serif">Noto Serif</option>
              <option value="helvetica">Helvetica</option>
              <option value="georgia">Georgia</option>
              <option value="courier new">Courier New</option>
            </select>
          );
        } else if (token.name.includes('weight')) {
          return (
            <select
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="typography-select"
            >
              <option value="100">Thin (100)</option>
              <option value="200">Extra Light (200)</option>
              <option value="300">Light (300)</option>
              <option value="400">Regular (400)</option>
              <option value="500">Medium (500)</option>
              <option value="600">Semibold (600)</option>
              <option value="700">Bold (700)</option>
              <option value="800">Extra Bold (800)</option>
              <option value="900">Black (900)</option>
            </select>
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