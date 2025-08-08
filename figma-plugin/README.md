# SDS Token Importer - Figma Plugin

A Figma plugin for importing and managing Simple Design System (SDS) tokens. This plugin allows you to sync customized design tokens from the SDS Themer web app back into your Figma file, and reset variables to their default SDS configuration.

## Features

### 🔄 **Import Custom Tokens**
- Import design tokens exported from the SDS Themer web app
- Update existing Figma variables with your custom values
- Support for colors (hex values and aliases), sizes, and typography
- Handles multiple modes (Light/Dark themes) automatically
- Only imports tokens that have been modified, keeping file size minimal

### 💾 **Backup & Restore System**
- **NEW**: Create backups of your current SDS configuration before making changes
- **Store**: Complete variable states including all modes (Light/Dark/Custom)
- **Restore**: Return to any previous backup with one click
- Useful for:
  - Backing up before major customizations
  - Reverting problematic changes safely
  - Experimenting with different approaches
  - Team synchronization and version control

### 🎯 **Smart Variable Matching**
- Automatically finds existing variables using multiple naming strategies
- **Never creates duplicate variables** - only updates existing ones
- Supports various SDS naming conventions (e.g., `bg/brand/default`, `color/background/brand/default`)
- Handles compound terms like "on-neutral", "on-brand" correctly

## Installation

1. In Figma, go to **Plugins** → **Development** → **Import plugin from manifest**
2. Select the `manifest.json` file from this directory
3. The plugin will appear in your **Plugins** menu

## Usage

### Importing Custom Tokens

1. **Export from SDS Themer**:
   - Use the web app to customize your design tokens
   - Click "Export for Figma" to download a JSON file
   - The export only includes tokens you've actually modified

2. **Import to Figma**:
   - Open the plugin: **Plugins** → **SDS Token Importer**
   - Drag & drop your JSON file or click to browse
   - Click **"Import Tokens"**
   - Watch the progress as variables are updated

### Creating a Backup

1. **Open the plugin**: **Plugins** → **SDS Token Importer**
2. **Click "Create Backup"** - this should be done BEFORE making any changes
3. **Wait for completion** - all current SDS variables will be saved
4. **Restore button will be enabled** showing backup is available

### Restoring from Backup

1. **Open the plugin**: **Plugins** → **SDS Token Importer**  
2. **Click "Restore Backup ✓"** (only available if backup exists)
3. **Confirm the action** (this will overwrite current values)
4. **Wait for completion** - all variables will return to backed-up state

## Backup System

The plugin stores complete SDS configurations locally in Figma:

### What's Backed Up
- **All Variable Values**: Including colors, sizes, typography across all modes
- **Variable Aliases**: Maintains references between variables correctly
- **Mode Data**: Light, Dark, and any custom modes you've created
- **Metadata**: Backup timestamp and variable counts

### Storage Details
- **Local Storage**: Backups are stored in Figma's client storage (not shared between files)
- **One Backup**: Currently stores the most recent backup (overwrites previous)
- **Persistence**: Backup survives Figma restarts and plugin updates
- **File Specific**: Each Figma file has its own independent backup

## File Structure

```
figma-plugin/
├── manifest.json          # Plugin configuration
├── code.js               # Main plugin logic
├── ui.html               # Plugin interface
└── README.md            # This file
```

## Technical Details

### Supported Token Types
- **Colors**: Hex values and variable aliases
- **Sizes**: Pixel and rem values (converted to px)
- **Typography**: Font sizes and weights
- **Multi-mode**: Automatically updates Light, Dark, and custom modes

### Variable Matching Strategy
1. **Exact match**: Direct name comparison
2. **Case-insensitive**: Handles capitalization differences  
3. **Partial match**: Finds variables containing key terms
4. **Collection-specific**: Searches within relevant collections

### Error Handling
- **Import**: Validates file format and token structure
- **Reset**: Handles missing variables gracefully
- **Progress**: Real-time updates with detailed results
- **Logging**: Comprehensive console output for debugging

## Troubleshooting

### "No backup found"
- Create a backup first before trying to restore
- Backups are file-specific and don't transfer between Figma files
- If you've never created a backup, the restore button will be disabled

### "Import failed"
- Verify the JSON file was exported from SDS Themer
- Check the file contains the correct metadata
- Look for JavaScript console errors in Developer Tools

### "Variables not updating"
- Switch between Light/Dark modes to see changes
- Check the Variables panel for updates
- Some changes may require refreshing components

### "Backup failed"
- Check if you have sufficient storage in Figma
- Large files with many variables may take longer to backup
- Try closing and reopening the plugin if it seems stuck

### "Restore failed"
- Ensure the backup is compatible with current file structure
- Some variables may have been deleted since backup was created
- Check console for specific error messages about missing variables

## Development

The plugin uses ES5 JavaScript syntax for Figma compatibility:
- No arrow functions or template literals
- Traditional `function()` declarations
- String concatenation instead of template strings

## Support

For issues or feature requests, check the console output for detailed error messages and variable names that can help with debugging. 