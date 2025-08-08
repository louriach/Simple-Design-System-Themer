# Export Changes - Modified Tokens Only

## What Changed

The Figma export functionality has been updated to **only export tokens that have been modified**, rather than exporting all tokens. This provides several benefits:

### Benefits

1. **🚀 Faster Import**: Much smaller file size means faster processing in Figma
2. **🎯 Clear Intent**: Only changed tokens are included, making it obvious what will be updated
3. **⚡ Better Performance**: Reduced processing time on both export and import
4. **🔒 Safer**: No risk of accidentally overwriting unchanged variables

### UI Changes

- **Button State**: The "Export for Figma" button now shows a count of modified tokens: `Export for Figma (3)`
- **Disabled State**: Button is disabled when no tokens have been modified
- **Tooltip**: Hover shows whether tokens are ready to export or need to be modified first
- **Alert**: If you try to export with no changes, you'll get a helpful message

### Export File Changes

**Before** (all tokens):
```json
{
  "metadata": {
    "totalTokens": 250,
    "modifiedTokens": 2
  },
  "tokens": {
    "sds-color-brand-100": { "isModified": false, ... },
    "sds-color-brand-200": { "isModified": false, ... },
    "sds-color-brand-800": { "isModified": true, ... },
    "sds-color-text-neutral-on-neutral": { "isModified": true, ... }
    // ... 246 more unchanged tokens
  }
}
```

**After** (only modified tokens):
```json
{
  "metadata": {
    "totalTokens": 250,
    "modifiedTokens": 2,
    "exportedTokens": 2
  },
  "tokens": {
    "sds-color-brand-800": { "isModified": true, ... },
    "sds-color-text-neutral-on-neutral": { "isModified": true, ... }
  }
}
```

### Figma Plugin Changes

- **Simplified Processing**: No need to check `isModified` flag since all exported tokens are modified
- **Better Debugging**: Console logs focus on the tokens being processed
- **Faster Import**: Processes fewer tokens, reducing import time

### Workflow

1. **Modify Tokens**: Change any tokens in the themer interface
2. **See Count**: Watch the export button update: `Export for Figma (1)`, `Export for Figma (2)`, etc.
3. **Export**: Click to download only the modified tokens
4. **Import**: Use the Figma plugin to apply only your changes

### Backwards Compatibility

The Figma plugin still works with the old format (all tokens) but is optimized for the new format (modified tokens only). 