# Simple Design System Themer

A visual CSS customization tool for [Figma's Simple Design System (SDS)](https://github.com/figma/sds/). This project integrates SDS components and provides a live theming interface to customize design tokens and see changes in real-time, then allowing you to export and use the variables locally via custom plugin.

## 🚀 Features

- **Live Token Editor**: Visual interface to customize SDS design tokens
- **Real-time Preview**: See component changes instantly as you adjust tokens
- **Component Showcase**: Examples of cards, pricing, forms, dialogs, and all SDS primitives  
- **CSS Export**: Download your custom theme as CSS
- **SDS Integration**: Full integration with Figma's official SDS components

## 📦 Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Visit http://localhost:5173
```

## 🔄 Updating Simple Design System Components

This project includes the [Figma SDS repository](https://github.com/figma/sds/) as an integrated subfolder. When Figma releases updates to SDS components or tokens, you can pull them in using these methods:

### Quick Update (Recommended)

```bash
# Check for available updates
npm run update-sds:check

# Run the interactive update script
npm run update-sds
```

### Manual Update Commands

```bash
# Add upstream remote (one-time setup - already done)
git remote add figma-sds-upstream https://github.com/figma/sds.git

# Fetch latest changes
git fetch figma-sds-upstream

# See what's changed
git log HEAD..figma-sds-upstream/main --oneline

# Pull updates using git subtree
git subtree pull --prefix=figma-sds figma-sds-upstream main --squash
```

### Selective Updates

If you want to update only specific components:

```bash
# See which files changed
git diff --name-only figma-sds-upstream/main HEAD -- figma-sds/

# Review specific changes
git diff figma-sds-upstream/main HEAD -- figma-sds/src/ui/primitives/Button/

# Apply specific file updates manually
git checkout figma-sds-upstream/main -- figma-sds/src/ui/primitives/Button/Button.tsx
```

## 🏗️ Project Structure

```
├── src/                          # Main themer application
│   ├── components/               # ComponentPreview, TokenControl
│   ├── App.tsx                   # Main themer interface
│   └── token-parser.ts          # CSS token parsing logic
├── figma-sds/                   # Integrated SDS repository
│   ├── src/ui/primitives/       # SDS primitive components
│   ├── src/ui/compositions/     # SDS composition examples
│   ├── src/ui/layout/           # SDS layout components
│   └── .storybook/             # SDS Storybook configuration
├── update-sds.sh              # SDS update helper script
└── public/demo-theme.css       # Default theme tokens
```

## 🎨 Customization

The themer allows you to customize SDS design tokens including:

- **Colors**: Background, text, border, and brand colors
- **Typography**: Font families, sizes, and weights  
- **Spacing**: Margins, padding, and gaps
- **Border Radius**: Corner rounding values
- **Shadows**: Drop shadow effects

Changes are applied in real-time to the component preview, showing you exactly how your customizations affect the design system.

## 🎨 How does color generation work?

The Design System Themer uses an intelligent color generation approach that maintains the visual harmony and accessibility standards of the original SDS while allowing for complete customization.

### How It Works

1. **SDS Color Reference Database**: The system uses a comprehensive database of all SDS color palettes with pre-calculated **OKLCH lightness progressions** (see [SDS Color Reference System](#-sds-color-reference-system) below)
   ```typescript
   // Pre-calculated OKLCH values from live SDS theme.css
   const SDS_COLOR_REFERENCE = {
     red: { 100: { l: 0.950 }, 500: { l: 0.604 }, 1000: { l: 0.142 } },
     green: { 100: { l: 0.981 }, 500: { l: 0.660 }, 1000: { l: 0.171 } }
     // Complete database with all semantic palettes...
   };
   ```

2. **Smart Palette Selection**: Automatically chooses the best semantic palette based on your color's hue
   - **Green colors** (150°-210°) → Use green palette lightness (naturally brighter)
   - **Red colors** (0°-60°, 300°-360°) → Use red palette lightness 
   - **Yellow colors** (60°-150°) → Use yellow palette lightness
   - **Other colors** → Use brand palette lightness (neutral progression)

3. **Custom Color Generation**: When you input a custom color, the system:
   - Converts your color to **OKLCH color space** for perceptually uniform adjustments
   - Selects the **optimal SDS palette lightness progression** for your color's hue
   - Maintains your chosen **hue and chroma** across all shades
   - Generates a **10-step palette** (100, 200, 300...1000) using the semantic-appropriate lightness curve

4. **Smart Fallback Logic**: 
   - **Default colors unchanged**: Uses authentic SDS color values for pixel-perfect accuracy
   - **Custom colors**: Uses generated OKLCH palettes with SDS lightness progression
   - **Best of both worlds**: Authenticity when using SDS defaults, flexibility when customizing

### Expected Results

**When using default SDS colors:**
- ✅ **Pixel-perfect accuracy** - Exactly matches the live SDS library
- ✅ **Danger button text**: `#fee9e7` (rgb 254, 233, 231) - Perfect SDS red-100
- ✅ **All semantic tokens**: Use exact SDS primitive values

**When customizing base colors (e.g., red: `#ff0000`):**
- ✅ **Same lightness progression** as SDS (maintains visual hierarchy)
- ✅ **Custom hue and saturation** from your choice
- ✅ **Professional color relationships** that feel native to SDS
- ✅ **Accessibility preserved** - Contrast ratios maintained through proper lightness steps

**Example Custom Generation:**
- **Your bright green**: `#8ae600` (hue 85°, selects yellow palette)
- **Generated green-100**: Light tint with **yellow lightness (0.981)** + your green hue  
- **Generated green-500**: Your exact color `#8ae600` preserved as middle shade
- **Generated green-1000**: Dark shade with **yellow lightness (0.171)** + your green hue

**Smart Palette Selection in Action:**
- `#8ae600` (bright green) → **Yellow palette** (85° hue) → Vibrant, energetic progression ✅
- `#ec221f` (SDS red) → **Red palette** → Traditional red progression ✅  
- `#6c5ce7` (purple) → **Brand palette** → Neutral gray-like progression ✅

This approach ensures that **custom colors harmonize perfectly** with the existing SDS design system while maintaining the professional color relationships that make SDS components look polished and accessible.

## 🎨 SDS Color Reference System

The Design System Themer includes a comprehensive color reference system that stores all SDS primitive colors with pre-calculated OKLCH values for consistent, fast color generation.

### Complete Color Database

The system maintains a canonical reference of all SDS color palettes:

```typescript
const SDS_COLOR_REFERENCE = {
  brand: {    // Neutral grays (#f5f5f5 → #111111)
    100: { hex: '#f5f5f5', l: 0.961, c: 0.002, h: 126.874 },
    500: { hex: '#757575', l: 0.516, c: 0.002, h: 126.874 },
    1000: { hex: '#111111', l: 0.098, c: 0.002, h: 126.874 }
  },
  green: {    // Success colors (#ebffee → #062d1b) 
    100: { hex: '#ebffee', l: 0.981, c: 0.038, h: 142.356 },
    500: { hex: '#14ae5c', l: 0.660, c: 0.193, h: 142.356 },
    1000: { hex: '#062d1b', l: 0.171, c: 0.063, h: 142.356 }
  },
  yellow: {   // Warning colors (#fffbeb → #401b01)
    100: { hex: '#fffbeb', l: 0.981, c: 0.037, h: 89.874 },
    500: { hex: '#e5a000', l: 0.702, c: 0.148, h: 89.874 },
    1000: { hex: '#401b01', l: 0.171, c: 0.042, h: 89.874 }
  },
  red: {      // Danger colors (#fee9e7 → #300603)
    100: { hex: '#fee9e7', l: 0.950, c: 0.042, h: 27.842 },
    500: { hex: '#ec221f', l: 0.604, c: 0.230, h: 27.842 },
    1000: { hex: '#300603', l: 0.142, c: 0.069, h: 27.842 }
  },
  gray: {     // UI grays (#f8f9fa → #000000)
    // Complete 100-1000 progression...
  },
  white: {    // Pure white (all shades #ffffff)
    // All shades maintain pure white...
  },
  black: {    // Pure black (all shades #000000)
    // All shades maintain pure black...
  }
} as const;
```

### Smart Palette Selection

The system automatically determines the best semantic palette for color generation based on hue analysis:

```typescript
// Automatic hue-based palette matching
findBestPaletteType('#8ae600') → 'green'   // Bright green uses green lightness
findBestPaletteType('#ff6b35') → 'red'     // Orange-red uses red lightness  
findBestPaletteType('#ffd23f') → 'yellow'  // Bright yellow uses yellow lightness
findBestPaletteType('#6c5ce7') → 'brand'   // Purple uses neutral brand lightness
```

**Hue Ranges:**
- **Red palette**: 0°-60° and 300°-360° (red to orange, purple to red)
- **Yellow palette**: 60°-150° (orange to yellow-green)
- **Green palette**: 150°-210° (yellow-green to cyan)
- **Brand palette**: 210°-300° (cyan to purple, achromatic colors)

### Benefits

**🚀 Performance:**
- **Pre-calculated OKLCH values** - No runtime color space conversions
- **Instant palette access** - Direct lookup instead of calculation
- **Consistent results** - Eliminates floating-point calculation variations

**🎨 Accuracy:**
- **Extracted from live SDS** - Values come directly from theme.css
- **Pixel-perfect matching** - Exact hex and OKLCH values
- **Semantic consistency** - Each color type uses its natural lightness progression

**⚡ Smart Generation:**
- **Bright colors stay vibrant** - `#8ae600` uses green lightness (brighter range)
- **No muddy results** - Each color uses its optimal lightness curve
- **Natural progressions** - Matches human perception of color relationships

### Example: Bright Green Generation

**Before (using red palette lightness):**
```
Input: #8ae600 (bright green)
Lightness progression: 0.950 → 0.604 → 0.142 (red palette)
Result: Muddy, dark green palette ❌
```

**After (using green palette lightness):**
```
Input: #8ae600 (bright green)  
Lightness progression: 0.981 → 0.660 → 0.171 (green palette)
Result: Vibrant, natural green palette ✅
```

The green palette's naturally brighter lightness progression preserves the energetic character of bright green inputs, while darker colors like deep reds benefit from the red palette's optimized progression for warm tones.

### API Functions

The color reference system provides several utility functions:

```typescript
// Get complete reference
const allColors = getSDSColorReference();

// Get specific palette
const greenPalette = getSDSPalette('green');

// Generate with specific palette type
const palette = generateOKLCHPalette('#8ae600', 'AA', 'green');

// Auto-select best palette (recommended)
const palette = generateOKLCHPalette('#8ae600', 'AA', findBestPaletteType('#8ae600'));
```

This comprehensive reference system ensures that all color generation maintains perfect consistency with SDS design principles while providing the flexibility to create custom palettes that feel native to the design system.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run TypeScript and ESLint checks
- `npm run update-sds` - Interactive SDS update script
- `npm run update-sds:check` - Check for available SDS updates

## 🔗 Related Resources

- [Figma SDS Repository](https://github.com/figma/sds/) - Official Simple Design System
- [SDS Storybook](https://sds-jake.netlify.app/storybook/) - Component documentation
- [Figma Community File](https://figma.com/community/file/1234567890) - SDS Figma file

## ⚠️ Update Considerations

When updating SDS components:

1. **Test thoroughly** - Updates may include breaking changes
2. **Backup customizations** - Store your custom tokens before major updates
3. **Review changes** - Check what's new in the upstream repository
4. **Selective updates** - Update only specific components if needed

## 🤝 Contributing

This project combines the official Figma SDS with a custom theming interface. For SDS component issues, consider contributing to the [upstream repository](https://github.com/figma/sds/).

## 📄 License

MIT License - See [LICENSE](LICENSE) for details

Simple Design System is provided by Figma under MIT License.