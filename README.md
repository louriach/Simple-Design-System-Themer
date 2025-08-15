# Simple Design System Themer

A visual CSS customization tool for [Figma's Simple Design System (SDS)](https://github.com/figma/sds/). This project integrates SDS components and provides a live theming interface to customize design tokens and see changes in real-time.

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

1. **SDS Lightness Analysis**: The system analyzes actual SDS color palettes (red, green, yellow, brand) to extract their **OKLCH lightness progression**
   ```javascript
   // Extracts real lightness values from SDS colors
   const sdsRed = { 100: '#fee9e7', 200: '#fdd3d0', 300: '#fcb3ad', /* ... */ };
   // Result: { 100: 0.97, 200: 0.94, 300: 0.89, /* ... */ }
   ```

2. **Lightness Mapping**: Creates a precise lightness progression map that matches SDS design principles
   - **100 shade**: Very light (≈0.97 lightness) 
   - **500 shade**: Medium (≈0.62 lightness)
   - **1000 shade**: Very dark (≈0.19 lightness)

3. **Custom Color Generation**: When you change a base color, the system:
   - Converts your color to **OKLCH color space** for perceptually uniform adjustments
   - Applies the **exact same lightness progression** as SDS
   - Maintains your chosen **hue and chroma** across all shades
   - Generates a **10-step palette** (100, 200, 300...1000) with perfect visual relationships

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
- **Your red**: `#ff0000` (pure red)
- **Generated red-100**: Light tint with **SDS lightness (0.97)** + your red hue
- **Generated red-500**: Medium shade with **SDS lightness (0.62)** + your red hue  
- **Generated red-1000**: Dark shade with **SDS lightness (0.19)** + your red hue

This approach ensures that **custom colors harmonize perfectly** with the existing SDS design system while maintaining the professional color relationships that make SDS components look polished and accessible.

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