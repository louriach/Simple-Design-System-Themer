# SDS Token Importer - Figma Plugin

A Figma plugin that imports customized design tokens from the Simple Design System Themer and applies them to your local Figma variables and styles.

## 🚀 Installation

### Development Mode
1. Open Figma Desktop
2. Go to `Plugins` → `Development` → `Import plugin from manifest...`
3. Select the `manifest.json` file from this directory
4. The plugin will be available in your development plugins

### Publishing (Future)
This plugin can be published to the Figma Community once ready for wider use.

## 📋 How to Use

### Step 1: Export from SDS Themer
1. Open the [Simple Design System Themer](http://localhost:3000)
2. Customize your design tokens (colors, typography, sizes)
3. Click **"Export for Figma"** button
4. Save the `sds-tokens-for-figma.json` file

### Step 2: Import to Figma
1. Open your Figma file containing SDS components
2. Run the **"SDS Token Importer"** plugin
3. Upload your exported JSON file (drag & drop or click to browse)
4. Review the file information showing total and modified tokens
5. Click **"Import Tokens"** to apply changes
6. Monitor the progress and review results

## 🎯 What It Does

### Token Processing
The plugin processes three types of design tokens:

**🎨 Colors:**
- **Primitive colors** → Creates/updates Figma color variables (e.g., `color/brand/800`)
- **Semantic colors** → Creates/updates alias variables pointing to primitives
- **Legacy support** → Also updates existing paint styles for backwards compatibility

**📏 Sizes:**
- **Space tokens** → Creates/updates float variables for spacing
- **Radius tokens** → Creates/updates float variables for border radius
- **Other sizes** → Converts rem to pixels (16px base)

**📝 Typography:**
- **Font families** → Creates/updates string variables
- **Font weights** → Creates/updates float variables
- **Font scales** → Creates/updates float variables (converted to pixels)

### Variable Organization
The plugin organizes variables into collections:
- **Primitives** - Base color values
- **Background** - Semantic background colors  
- **Border** - Semantic border colors
- **Text** - Semantic text colors
- **Icon** - Semantic icon colors
- **Sizes** - All size-related tokens
- **Typography** - All typography tokens

### Alias Handling
The plugin intelligently handles token aliases:
```json
{
  "sds-color-background-brand-default": {
    "currentValue": "var(--sds-color-brand-800)",
    "originalValue": "var(--sds-color-brand-800)",
    "type": "color",
    "isPrimitive": false
  }
}
```
This creates a variable alias in Figma that references the primitive color variable.

## 📊 Export File Format

The exported JSON contains:

```json
{
  "metadata": {
    "exportType": "figma-plugin",
    "version": "1.0",
    "source": "Simple Design System Themer",
    "exportedAt": "2024-01-15T10:30:00Z",
    "totalTokens": 150,
    "modifiedTokens": 12
  },
  "tokens": {
    "sds-color-brand-800": {
      "originalValue": "#2c2c2c",
      "currentValue": "#ff0000",
      "isModified": true,
      "type": "color",
      "collection": "Primitives",
      "isPrimitive": true
    }
  }
}
```

## ⚠️ Important Notes

### Variable Naming
- Figma variables use `/` separators (e.g., `color/brand/800`)
- Original token names use `-` separators (e.g., `sds-color-brand-800`)
- The plugin automatically converts between formats

### Existing Variables
- **Existing variables** are updated with new values
- **Missing variables** are created automatically
- **Variable collections** are created if they don't exist

### Error Handling
The plugin provides detailed feedback:
- ✅ **Success**: `Updated color variable: brand/800`
- ❌ **Error**: `Could not parse size value for space/400`
- ⚠️ **Warning**: `No matching variable found for legacy/token`

### Performance
- Progress updates every 10 processed tokens
- Large token sets may take a few seconds to process
- Results show success/failure for each token

## 🔧 Development

### File Structure
```
figma-plugin/
├── manifest.json    # Plugin configuration
├── code.js         # Main plugin logic
├── ui.html         # User interface
└── README.md       # This file
```

### API Usage
The plugin uses modern Figma APIs:
- `figma.variables` - For managing design tokens as variables
- `figma.getLocalPaintStyles()` - For backwards compatibility with styles
- `figma.ui` - For plugin interface communication

### Testing
1. Export a small token set from the themer
2. Import into a test Figma file
3. Verify variables are created/updated correctly
4. Check both primitive and semantic tokens
5. Test error scenarios (invalid files, missing tokens)

## 🐛 Troubleshooting

**"Invalid file format" error:**
- Ensure you're using the "Export for Figma" button, not "Export JSON"

**"No matching variable found" warnings:**
- Normal for tokens that don't exist in your Figma file yet
- New variables will be created automatically

**Import seems stuck:**
- Large token sets take time to process
- Check the progress bar for updates
- Plugin may timeout on very large imports (1000+ tokens)

**Variables not appearing:**
- Check the Variables panel in Figma
- Look for new collections created by the plugin
- Variables may be in different collections than expected

## 🔄 Workflow Integration

### Recommended Workflow
1. **Design** → Customize tokens in SDS Themer web app
2. **Export** → Download Figma-ready JSON file
3. **Import** → Use this plugin to apply to Figma
4. **Design** → Use updated variables in your Figma components
5. **Iterate** → Repeat process for design refinements

### Team Collaboration
- Share exported JSON files with team members
- Everyone can import the same token customizations
- Maintains consistency across design files
- Version control friendly (JSON files in Git)

This plugin bridges the gap between design token customization and Figma implementation, enabling rapid design system iteration! 🎯 