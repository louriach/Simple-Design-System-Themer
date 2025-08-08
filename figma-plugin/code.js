// Show the plugin UI
figma.showUI(__html__, { width: 400, height: 600 });

// Utility function to convert hex color to RGB
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16) / 255,
    g: parseInt(result[2], 16) / 255,
    b: parseInt(result[3], 16) / 255
  } : null;
}

// Utility function to parse size values
function parseSize(sizeValue) {
  const remMatch = sizeValue.match(/^([\d.]+)rem$/);
  if (remMatch) {
    return parseFloat(remMatch[1]) * 16; // Convert rem to px (assuming 16px base)
  }
  
  const pxMatch = sizeValue.match(/^([\d.]+)px$/);
  if (pxMatch) {
    return parseFloat(pxMatch[1]);
  }
  
  return null;
}

// Function to map token data to correct SDS collection names
function mapToSDSCollection(tokenName, tokenData) {
  console.log('Mapping token to collection:', tokenName, 'Collection from data:', tokenData.collection, 'isPrimitive:', tokenData.isPrimitive);
  
  // Color tokens
  if (tokenData.type === 'color') {
    // Use the collection from the token data if available
    if (tokenData.collection) {
      // Map the parsed collection names to Figma collection names
      switch (tokenData.collection) {
        case 'Primitives':
          return 'Color Primitives';
        case 'Text':
        case 'Background':
        case 'Border':
        case 'Icon':
          return 'Color';
        default:
          return tokenData.isPrimitive ? 'Color Primitives' : 'Color';
      }
    }
    
    // Fallback logic
    if (tokenData.isPrimitive) {
      return 'Color Primitives';
    } else {
      return 'Color';
    }
  }
  
  // Size tokens
  if (tokenData.type === 'size') {
    return 'Size';
  }
  
  // Typography tokens
  if (tokenData.type === 'typography') {
    // Check if it's a primitive typography token (scale, family, weight)
    if (tokenName.includes('scale') || tokenName.includes('family') || tokenName.includes('weight')) {
      return 'Typography Primitives';
    } else {
      return 'Typography';
    }
  }
  
  // Default fallback
  return 'Color';
}

// Complete SDS Variable Mapping - Direct CSS to Figma Variable lookup
// Since SDS token structure is stable, we can use this comprehensive mapping
const SDS_VARIABLE_MAPPING = {
  // Background Colors (Corrected single-prefix format - primary)
  "sds-color-background-default-default": { figmaId: "VariableID:3919:36423" },
  "sds-color-background-default-secondary": { figmaId: "VariableID:3919:36424" },
  "sds-color-background-default-tertiary": { figmaId: "VariableID:3919:36425" },
  "sds-color-background-default-default-hover": { figmaId: "VariableID:3919:36426" },
  "sds-color-background-brand-default": { figmaId: "VariableID:3919:36428" },
  "sds-color-background-brand-secondary": { figmaId: "VariableID:3919:36430" },
  "sds-color-background-brand-hover": { figmaId: "VariableID:3919:36431" },
  "sds-color-background-positive-default": { figmaId: "VariableID:3919:36433" },
  "sds-color-background-positive-secondary": { figmaId: "VariableID:3919:36435" },
  "sds-color-background-positive-hover": { figmaId: "VariableID:3919:36436" },
  "sds-color-background-warning-default": { figmaId: "VariableID:3919:36438" },
  "sds-color-background-warning-secondary": { figmaId: "VariableID:3919:36440" },
  "sds-color-background-warning-hover": { figmaId: "VariableID:3919:36441" },
  "sds-color-background-danger-default": { figmaId: "VariableID:3919:36443" },
  "sds-color-background-danger-secondary": { figmaId: "VariableID:3919:36445" },
  "sds-color-background-danger-hover": { figmaId: "VariableID:3919:36446" },
  "sds-color-background-disabled-default": { figmaId: "VariableID:3919:36448" },
  
  // Background Colors (Legacy double-prefix format - fallback compatibility)
  "sds-color-background-background-default-default": { figmaId: "VariableID:3919:36423" },
  "sds-color-background-background-default-secondary": { figmaId: "VariableID:3919:36424" },
  "sds-color-background-background-default-tertiary": { figmaId: "VariableID:3919:36425" },
  "sds-color-background-background-default-default-hover": { figmaId: "VariableID:3919:36426" },
  "sds-color-background-background-brand-default": { figmaId: "VariableID:3919:36428" },
  "sds-color-background-background-brand-secondary": { figmaId: "VariableID:3919:36430" },
  "sds-color-background-background-brand-hover": { figmaId: "VariableID:3919:36431" },
  "sds-color-background-background-positive-default": { figmaId: "VariableID:3919:36433" },
  "sds-color-background-background-positive-secondary": { figmaId: "VariableID:3919:36435" },
  "sds-color-background-background-positive-hover": { figmaId: "VariableID:3919:36436" },
  "sds-color-background-background-warning-default": { figmaId: "VariableID:3919:36438" },
  "sds-color-background-background-warning-secondary": { figmaId: "VariableID:3919:36440" },
  "sds-color-background-background-warning-hover": { figmaId: "VariableID:3919:36441" },
  "sds-color-background-background-danger-default": { figmaId: "VariableID:3919:36443" },
  "sds-color-background-background-danger-secondary": { figmaId: "VariableID:3919:36445" },
  "sds-color-background-background-danger-hover": { figmaId: "VariableID:3919:36446" },
  "sds-color-background-background-disabled-default": { figmaId: "VariableID:3919:36448" },
  
  // Text Colors (Corrected single-prefix format - primary)
  "sds-color-text-default-default": { figmaId: "VariableID:3919:36450" },
  "sds-color-text-default-secondary": { figmaId: "VariableID:3919:36451" },
  "sds-color-text-default-tertiary": { figmaId: "VariableID:3919:36452" },
  "sds-color-text-brand-default": { figmaId: "VariableID:3919:36456" },
  "sds-color-text-brand-secondary": { figmaId: "VariableID:3919:36457" },
  "sds-color-text-brand-tertiary": { figmaId: "VariableID:3919:36458" },
  "sds-color-text-brand-on-brand": { figmaId: "VariableID:3919:36459" },
  "sds-color-text-brand-on-brand-secondary": { figmaId: "VariableID:3919:36461" },
  "sds-color-text-positive-default": { figmaId: "VariableID:3919:36462" },
  "sds-color-text-positive-secondary": { figmaId: "VariableID:3919:36463" },
  "sds-color-text-positive-tertiary": { figmaId: "VariableID:3919:36464" },
  "sds-color-text-positive-on-positive": { figmaId: "VariableID:3919:36465" },
  "sds-color-text-positive-on-positive-secondary": { figmaId: "VariableID:3919:36467" },
  "sds-color-text-warning-default": { figmaId: "VariableID:3919:36468" },
  "sds-color-text-warning-secondary": { figmaId: "VariableID:3919:36469" },
  "sds-color-text-warning-tertiary": { figmaId: "VariableID:3919:36470" },
  "sds-color-text-warning-on-warning": { figmaId: "VariableID:3919:36471" },
  "sds-color-text-warning-on-warning-secondary": { figmaId: "VariableID:3919:36473" },
  "sds-color-text-danger-default": { figmaId: "VariableID:3919:36474" },
  "sds-color-text-danger-secondary": { figmaId: "VariableID:3919:36475" },
  "sds-color-text-danger-tertiary": { figmaId: "VariableID:3919:36476" },
  "sds-color-text-danger-on-danger": { figmaId: "VariableID:3919:36477" },
  "sds-color-text-danger-on-danger-secondary": { figmaId: "VariableID:3919:36479" },
  "sds-color-text-disabled-default": { figmaId: "VariableID:3919:36480" },
  "sds-color-text-disabled-on-disabled": { figmaId: "VariableID:3919:36481" },
  "sds-color-text-neutral-default": { figmaId: "VariableID:106:12473" },
  "sds-color-text-neutral-secondary": { figmaId: "VariableID:106:12474" },
  "sds-color-text-neutral-tertiary": { figmaId: "VariableID:106:12475" },
  "sds-color-text-neutral-on-neutral": { figmaId: "VariableID:106:12476" },
  "sds-color-text-neutral-on-neutral-secondary": { figmaId: "VariableID:106:12477" },
  "sds-color-text-neutral-on-neutral-tertiary": { figmaId: "VariableID:106:12478" },
  
  // Text Colors (Legacy double-prefix format - fallback compatibility)
  "sds-color-text-text-default-default": { figmaId: "VariableID:3919:36450" },
  "sds-color-text-text-default-secondary": { figmaId: "VariableID:3919:36451" },
  "sds-color-text-text-default-tertiary": { figmaId: "VariableID:3919:36452" },
  "sds-color-text-text-brand-default": { figmaId: "VariableID:3919:36456" },
  "sds-color-text-text-brand-secondary": { figmaId: "VariableID:3919:36457" },
  "sds-color-text-text-brand-tertiary": { figmaId: "VariableID:3919:36458" },
  "sds-color-text-text-brand-on-brand": { figmaId: "VariableID:3919:36459" },
  "sds-color-text-text-brand-on-brand-secondary": { figmaId: "VariableID:3919:36461" },
  "sds-color-text-text-positive-default": { figmaId: "VariableID:3919:36462" },
  "sds-color-text-text-positive-secondary": { figmaId: "VariableID:3919:36463" },
  "sds-color-text-text-positive-tertiary": { figmaId: "VariableID:3919:36464" },
  "sds-color-text-text-positive-on-positive": { figmaId: "VariableID:3919:36465" },
  "sds-color-text-text-positive-on-positive-secondary": { figmaId: "VariableID:3919:36467" },
  "sds-color-text-text-warning-default": { figmaId: "VariableID:3919:36468" },
  "sds-color-text-text-warning-secondary": { figmaId: "VariableID:3919:36469" },
  "sds-color-text-text-warning-tertiary": { figmaId: "VariableID:3919:36470" },
  "sds-color-text-text-warning-on-warning": { figmaId: "VariableID:3919:36471" },
  "sds-color-text-text-warning-on-warning-secondary": { figmaId: "VariableID:3919:36473" },
  "sds-color-text-text-danger-default": { figmaId: "VariableID:3919:36474" },
  "sds-color-text-text-danger-secondary": { figmaId: "VariableID:3919:36475" },
  "sds-color-text-text-danger-tertiary": { figmaId: "VariableID:3919:36476" },
  "sds-color-text-text-danger-on-danger": { figmaId: "VariableID:3919:36477" },
  "sds-color-text-text-danger-on-danger-secondary": { figmaId: "VariableID:3919:36479" },
  "sds-color-text-text-disabled-default": { figmaId: "VariableID:3919:36480" },
  "sds-color-text-text-disabled-on-disabled": { figmaId: "VariableID:3919:36481" },
  "sds-color-text-text-neutral-default": { figmaId: "VariableID:106:12473" },
  "sds-color-text-text-neutral-secondary": { figmaId: "VariableID:106:12474" },
  "sds-color-text-text-neutral-tertiary": { figmaId: "VariableID:106:12475" },
  "sds-color-text-text-neutral-on-neutral": { figmaId: "VariableID:106:12476" },
  "sds-color-text-text-neutral-on-neutral-secondary": { figmaId: "VariableID:106:12477" },
  "sds-color-text-text-neutral-on-neutral-tertiary": { figmaId: "VariableID:106:12478" },
  
  // Icon Colors (Corrected single-prefix format - primary)
  "sds-color-icon-default-default": { figmaId: "VariableID:3919:36482" },
  "sds-color-icon-default-secondary": { figmaId: "VariableID:3919:36483" },
  "sds-color-icon-default-tertiary": { figmaId: "VariableID:3919:36484" },
  "sds-color-icon-brand-default": { figmaId: "VariableID:3919:36488" },
  "sds-color-icon-brand-secondary": { figmaId: "VariableID:3919:36489" },
  "sds-color-icon-brand-tertiary": { figmaId: "VariableID:3919:36490" },
  "sds-color-icon-brand-on-brand": { figmaId: "VariableID:3919:36491" },
  "sds-color-icon-brand-on-brand-secondary": { figmaId: "VariableID:3919:36493" },
  "sds-color-icon-neutral-default": { figmaId: "VariableID:106:12479" },
  "sds-color-icon-neutral-secondary": { figmaId: "VariableID:106:12480" },
  "sds-color-icon-neutral-tertiary": { figmaId: "VariableID:106:12481" },
  "sds-color-icon-neutral-on-neutral": { figmaId: "VariableID:106:12482" },
  "sds-color-icon-neutral-on-neutral-secondary": { figmaId: "VariableID:106:12483" },
  "sds-color-icon-neutral-on-neutral-tertiary": { figmaId: "VariableID:106:12484" },
  
  // Icon Colors (Legacy double-prefix format - fallback compatibility)
  "sds-color-icon-icon-default-default": { figmaId: "VariableID:3919:36482" },
  "sds-color-icon-icon-default-secondary": { figmaId: "VariableID:3919:36483" },
  "sds-color-icon-icon-default-tertiary": { figmaId: "VariableID:3919:36484" },
  "sds-color-icon-icon-brand-default": { figmaId: "VariableID:3919:36488" },
  "sds-color-icon-icon-brand-secondary": { figmaId: "VariableID:3919:36489" },
  "sds-color-icon-icon-brand-tertiary": { figmaId: "VariableID:3919:36490" },
  "sds-color-icon-icon-brand-on-brand": { figmaId: "VariableID:3919:36491" },
  "sds-color-icon-icon-brand-on-brand-secondary": { figmaId: "VariableID:3919:36493" },
  "sds-color-icon-icon-neutral-default": { figmaId: "VariableID:106:12479" },
  "sds-color-icon-icon-neutral-secondary": { figmaId: "VariableID:106:12480" },
  "sds-color-icon-icon-neutral-tertiary": { figmaId: "VariableID:106:12481" },
  "sds-color-icon-icon-neutral-on-neutral": { figmaId: "VariableID:106:12482" },
  "sds-color-icon-icon-neutral-on-neutral-secondary": { figmaId: "VariableID:106:12483" },
  "sds-color-icon-icon-neutral-on-neutral-tertiary": { figmaId: "VariableID:106:12484" },
  
  // Border Colors (Corrected single-prefix format - primary)
  "sds-color-border-default-default": { figmaId: "VariableID:3919:36514" },
  "sds-color-border-default-secondary": { figmaId: "VariableID:3919:36515" },
  "sds-color-border-brand-default": { figmaId: "VariableID:3919:36516" },
  "sds-color-border-brand-secondary": { figmaId: "VariableID:3919:36517" },
  "sds-color-border-neutral-default": { figmaId: "VariableID:106:12485" },
  "sds-color-border-neutral-secondary": { figmaId: "VariableID:106:12486" },
  
  // Border Colors (Legacy double-prefix format - fallback compatibility)
  "sds-color-border-border-default-default": { figmaId: "VariableID:3919:36514" },
  "sds-color-border-border-default-secondary": { figmaId: "VariableID:3919:36515" },
  "sds-color-border-border-brand-default": { figmaId: "VariableID:3919:36516" },
  "sds-color-border-border-brand-secondary": { figmaId: "VariableID:3919:36517" },
  "sds-color-border-border-neutral-default": { figmaId: "VariableID:106:12485" },
  "sds-color-border-border-neutral-secondary": { figmaId: "VariableID:106:12486" },
  
  // Color Primitives
  "sds-color-slate-100": { figmaId: "VariableID:3919:36534" },
  "sds-color-slate-200": { figmaId: "VariableID:3919:36535" },
  "sds-color-slate-300": { figmaId: "VariableID:3919:36536" },
  "sds-color-slate-400": { figmaId: "VariableID:3919:36537" },
  "sds-color-slate-500": { figmaId: "VariableID:3919:36538" },
  "sds-color-slate-600": { figmaId: "VariableID:3919:36539" },
  "sds-color-slate-700": { figmaId: "VariableID:3919:36540" },
  "sds-color-slate-800": { figmaId: "VariableID:3919:36541" },
  "sds-color-slate-900": { figmaId: "VariableID:3919:36542" },
  "sds-color-slate-1000": { figmaId: "VariableID:3919:36543" },
  "sds-color-brand-100": { figmaId: "VariableID:3919:36614" },
  "sds-color-brand-200": { figmaId: "VariableID:3919:36615" },
  "sds-color-brand-300": { figmaId: "VariableID:3919:36616" },
  "sds-color-brand-400": { figmaId: "VariableID:3919:36617" },
  "sds-color-brand-500": { figmaId: "VariableID:3919:36618" },
  "sds-color-brand-600": { figmaId: "VariableID:3919:36619" },
  "sds-color-brand-700": { figmaId: "VariableID:3919:36620" },
  "sds-color-brand-800": { figmaId: "VariableID:3919:36621" },
  "sds-color-brand-900": { figmaId: "VariableID:3919:36622" },
  "sds-color-brand-1000": { figmaId: "VariableID:3919:36623" },
  
  // Additional Color Primitives from the complete mapping
  "sds-color-white-100": { figmaId: "VariableID:3919:36544" },
  "sds-color-white-200": { figmaId: "VariableID:3919:36545" },
  "sds-color-white-300": { figmaId: "VariableID:3919:36546" },
  "sds-color-white-400": { figmaId: "VariableID:3919:36547" },
  "sds-color-white-500": { figmaId: "VariableID:3919:36548" },
  "sds-color-white-600": { figmaId: "VariableID:3919:36549" },
  "sds-color-white-700": { figmaId: "VariableID:3919:36550" },
  "sds-color-white-800": { figmaId: "VariableID:3919:36551" },
  "sds-color-white-900": { figmaId: "VariableID:3919:36552" },
  "sds-color-white-1000": { figmaId: "VariableID:3919:36553" },
  
  "sds-color-red-100": { figmaId: "VariableID:3919:36624" },
  "sds-color-red-200": { figmaId: "VariableID:3919:36625" },
  "sds-color-red-300": { figmaId: "VariableID:3919:36626" },
  "sds-color-red-400": { figmaId: "VariableID:3919:36627" },
  "sds-color-red-500": { figmaId: "VariableID:3919:36628" },
  "sds-color-red-600": { figmaId: "VariableID:3919:36629" },
  "sds-color-red-700": { figmaId: "VariableID:3919:36630" },
  "sds-color-red-800": { figmaId: "VariableID:3919:36631" },
  "sds-color-red-900": { figmaId: "VariableID:3919:36632" },
  "sds-color-red-1000": { figmaId: "VariableID:3919:36633" },
  
  "sds-color-yellow-100": { figmaId: "VariableID:3919:36644" },
  "sds-color-yellow-200": { figmaId: "VariableID:3919:36645" },
  "sds-color-yellow-300": { figmaId: "VariableID:3919:36646" },
  "sds-color-yellow-400": { figmaId: "VariableID:3919:36647" },
  "sds-color-yellow-500": { figmaId: "VariableID:3919:36648" },
  "sds-color-yellow-600": { figmaId: "VariableID:3919:36649" },
  "sds-color-yellow-700": { figmaId: "VariableID:3919:36650" },
  "sds-color-yellow-800": { figmaId: "VariableID:3919:36651" },
  "sds-color-yellow-900": { figmaId: "VariableID:3919:36652" },
  "sds-color-yellow-1000": { figmaId: "VariableID:3919:36653" },
  
  "sds-color-green-100": { figmaId: "VariableID:3919:36654" },
  "sds-color-green-200": { figmaId: "VariableID:3919:36655" },
  "sds-color-green-300": { figmaId: "VariableID:3919:36656" },
  "sds-color-green-400": { figmaId: "VariableID:3919:36657" },
  "sds-color-green-500": { figmaId: "VariableID:3919:36658" },
  "sds-color-green-600": { figmaId: "VariableID:3919:36659" },
  "sds-color-green-700": { figmaId: "VariableID:3919:36660" },
  "sds-color-green-800": { figmaId: "VariableID:3919:36661" },
  "sds-color-green-900": { figmaId: "VariableID:3919:36662" },
  "sds-color-green-1000": { figmaId: "VariableID:3919:36663" },
  
  "sds-color-pink-100": { figmaId: "VariableID:280:16481" },
  "sds-color-pink-200": { figmaId: "VariableID:280:16482" },
  "sds-color-pink-300": { figmaId: "VariableID:280:16483" },
  "sds-color-pink-400": { figmaId: "VariableID:280:16486" },
  "sds-color-pink-500": { figmaId: "VariableID:280:16490" },
  "sds-color-pink-600": { figmaId: "VariableID:280:16491" },
  "sds-color-pink-700": { figmaId: "VariableID:280:16493" },
  "sds-color-pink-800": { figmaId: "VariableID:280:16494" },
  "sds-color-pink-900": { figmaId: "VariableID:280:16497" },
  "sds-color-pink-1000": { figmaId: "VariableID:280:16498" },
  
  "sds-color-black-100": { figmaId: "VariableID:9:11234" },
  "sds-color-black-200": { figmaId: "VariableID:9:11235" },
  "sds-color-black-300": { figmaId: "VariableID:9:11236" },
  "sds-color-black-400": { figmaId: "VariableID:9:11237" },
  "sds-color-black-500": { figmaId: "VariableID:9:11238" },
  "sds-color-black-600": { figmaId: "VariableID:9:11239" },
  "sds-color-black-700": { figmaId: "VariableID:9:11240" },
  "sds-color-black-800": { figmaId: "VariableID:9:11241" },
  "sds-color-black-900": { figmaId: "VariableID:9:11242" },
  "sds-color-black-1000": { figmaId: "VariableID:9:11243" },
  
  "sds-color-gray-100": { figmaId: "VariableID:611:26724" },
  "sds-color-gray-200": { figmaId: "VariableID:611:26725" },
  "sds-color-gray-300": { figmaId: "VariableID:611:26726" },
  "sds-color-gray-400": { figmaId: "VariableID:611:26727" },
  "sds-color-gray-500": { figmaId: "VariableID:611:26728" },
  "sds-color-gray-600": { figmaId: "VariableID:611:26729" },
  "sds-color-gray-700": { figmaId: "VariableID:611:26730" },
  "sds-color-gray-800": { figmaId: "VariableID:611:26731" },
  "sds-color-gray-900": { figmaId: "VariableID:611:26732" },
  "sds-color-gray-1000": { figmaId: "VariableID:611:26733" },
  
  "sds-color-brand-b-100": { figmaId: "VariableID:4245:2" },
  "sds-color-brand-b-200": { figmaId: "VariableID:4245:3" },
  "sds-color-brand-b-300": { figmaId: "VariableID:4245:4" },
  "sds-color-brand-b-400": { figmaId: "VariableID:4245:5" },
  "sds-color-brand-b-500": { figmaId: "VariableID:4245:6" },
  "sds-color-brand-b-600": { figmaId: "VariableID:4245:7" },
  "sds-color-brand-b-700": { figmaId: "VariableID:4245:8" },
  "sds-color-brand-b-800": { figmaId: "VariableID:4245:9" },
  "sds-color-brand-b-900": { figmaId: "VariableID:4245:10" },
  "sds-color-brand-b-1000": { figmaId: "VariableID:4245:11" },
  

  
  // Typography
  "sds-typography-weight-thin": { figmaId: "VariableID:9:11180" },
  "sds-typography-weight-extra-light": { figmaId: "VariableID:9:11181" },
  "sds-typography-weight-light": { figmaId: "VariableID:9:11182" },
  "sds-typography-weight-regular": { figmaId: "VariableID:9:11183" },
  "sds-typography-weight-medium": { figmaId: "VariableID:9:11184" },
  "sds-typography-weight-semibold": { figmaId: "VariableID:9:11185" },
  "sds-typography-weight-bold": { figmaId: "VariableID:9:11186" },
  "sds-typography-scale-10": { figmaId: "VariableID:9:11189" },
  "sds-typography-scale-09": { figmaId: "VariableID:9:11190" },
  "sds-typography-scale-08": { figmaId: "VariableID:9:11191" },
  "sds-typography-scale-07": { figmaId: "VariableID:9:11192" },
  "sds-typography-scale-06": { figmaId: "VariableID:9:11193" },
  "sds-typography-scale-05": { figmaId: "VariableID:9:11194" },
  "sds-typography-scale-04": { figmaId: "VariableID:9:11195" },
  "sds-typography-scale-03": { figmaId: "VariableID:9:11196" },
  "sds-typography-scale-02": { figmaId: "VariableID:9:11197" },
  "sds-typography-scale-01": { figmaId: "VariableID:9:11198" },
  "sds-typography-family-sans": { figmaId: "VariableID:9:11199" },
  "sds-typography-family-serif": { figmaId: "VariableID:9:11200" },
  "sds-typography-family-mono": { figmaId: "VariableID:9:11201" },
  
  // Sizes
  "sds-size-space-100": { figmaId: "VariableID:9:11258" },
  "sds-size-space-200": { figmaId: "VariableID:9:11259" },
  "sds-size-space-300": { figmaId: "VariableID:9:11260" },
  "sds-size-space-400": { figmaId: "VariableID:9:11261" },
  "sds-size-space-600": { figmaId: "VariableID:9:11262" },
  "sds-size-radius-100": { figmaId: "VariableID:9:11274" },
  "sds-size-radius-200": { figmaId: "VariableID:9:11275" },
  "sds-size-radius-400": { figmaId: "VariableID:9:11277" }
};

// Simplified SDS variable lookup - uses direct mapping only
async function findOrCreateVariable(tokenName, type, collection) {
  console.log('🔍 SDS Variable Lookup:', tokenName);
  
  // Direct mapping lookup
  if (SDS_VARIABLE_MAPPING[tokenName]) {
    const mapping = SDS_VARIABLE_MAPPING[tokenName];
    console.log('✅ Found in SDS mapping');
    
    try {
      const variable = await figma.variables.getVariableByIdAsync(mapping.figmaId);
      if (variable) {
        console.log('✅ Variable retrieved:', variable.name);
        return variable;
      }
    } catch (error) {
      console.log('⚠️ Variable ID lookup failed:', error.message);
    }
  }
  
  console.log('❌ Token not found in SDS mapping:', tokenName);
  
  // Show available color primitives to help debug
  if (tokenName.includes('sds-color-') && !tokenName.includes('-text-') && !tokenName.includes('-background-') && !tokenName.includes('-icon-') && !tokenName.includes('-border-')) {
    const availableColors = Object.keys(SDS_VARIABLE_MAPPING).filter(key => 
      key.startsWith('sds-color-') && 
      !key.includes('-text-') && 
      !key.includes('-background-') && 
      !key.includes('-icon-') && 
      !key.includes('-border-')
    );
    console.log('📋 Available color primitives in SDS:', availableColors);
  }
  
  return null;
}

// Legacy function for backward compatibility (kept for alias lookups)
function tokenToFigmaVariableName(tokenName) {
  // Simple fallback - just return the token name for logging
  return tokenName;
}

// Wrapper function specifically for finding referenced variables in aliases
async function findExistingVariableOnly(tokenName, type, collection) {
  console.log('🎯 Looking for existing variable only (no creation): ' + tokenName);
  return await findOrCreateVariable(tokenName, type, collection);
}

// Function to update color variables/styles
async function updateColorToken(tokenName, tokenData) {
  const variableName = tokenToFigmaVariableName(tokenName);
  
  console.log('Processing color token:', tokenName);
  console.log('Token data:', JSON.stringify(tokenData));
  console.log('Variable name:', variableName);
  
  try {
    if (tokenData.currentValue.startsWith('#')) {
      // Handle hex color tokens - create/update variable
      console.log('Processing as hex color:', tokenData.currentValue);
      const variable = await findOrCreateVariable(tokenName, 'COLOR', mapToSDSCollection(tokenName, tokenData));
      
      if (!variable) {
        return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
      }
      
      const rgb = hexToRgb(tokenData.currentValue);
      
      if (rgb) {
        try {
          const allModes = Object.keys(variable.valuesByMode);
          console.log('Updating hex color in ALL modes:', allModes);
          console.log('Variable ID:', variable.id);
          console.log('RGB value:', rgb);
          
          // Update ALL modes, not just the first one
          let successCount = 0;
          for (let i = 0; i < allModes.length; i++) {
            const modeId = allModes[i];
            console.log('Setting hex color for mode ' + (i + 1) + '/' + allModes.length + ':', modeId);
            
            try {
              variable.setValueForMode(modeId, rgb);
              
              // Verify this mode
              const updatedValue = variable.valuesByMode[modeId];
              if (updatedValue && updatedValue.r === rgb.r && updatedValue.g === rgb.g && updatedValue.b === rgb.b) {
                console.log('✅ Mode ' + modeId + ' hex color updated successfully');
                successCount++;
              } else {
                console.error('❌ Mode ' + modeId + ' hex color update failed. Expected:', rgb, 'Got:', updatedValue);
              }
            } catch (modeError) {
              console.error('❌ Error updating hex color in mode ' + modeId + ':', modeError);
            }
          }
          
          console.log('Updated hex color in ' + successCount + ' out of ' + allModes.length + ' modes');
          
          if (successCount > 0) {
            console.log('🎉 Successfully updated hex color in ' + successCount + ' modes!');
            return { success: true, message: 'Updated color variable in ' + successCount + '/' + allModes.length + ' modes: ' + variableName };
          } else {
            console.error('❌ Failed to update hex color in any modes');
            return { success: false, message: 'Failed to update hex color in any modes for ' + variableName };
          }
          
        } catch (hexError) {
          console.error('Error setting hex color:', hexError);
          return { success: false, message: 'Error setting hex color: ' + hexError.message };
        }
      }
    } else if (tokenData.currentValue.includes('var(--')) {
      // Handle alias tokens - create variable with alias reference
      console.log('Processing as alias color:', tokenData.currentValue);
      const aliasMatch = tokenData.currentValue.match(/var\(--([^)]+)\)/);
      if (aliasMatch) {
        const referencedTokenName = aliasMatch[1]; // This should be like 'sds-color-yellow-700'
        console.log('Extracted referenced token name:', referencedTokenName);
        
        // Ensure the referenced token has 'sds-' prefix
        const fullReferencedTokenName = referencedTokenName.startsWith('sds-') ? referencedTokenName : 'sds-' + referencedTokenName;
        const referencedVariableName = tokenToFigmaVariableName(fullReferencedTokenName);
        console.log('Full referenced token:', fullReferencedTokenName, '-> variable:', referencedVariableName);
        
        const variable = await findOrCreateVariable(tokenName, 'COLOR', mapToSDSCollection(tokenName, tokenData));
        
        if (!variable) {
          return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
        }
        
                // Find the referenced variable using the same comprehensive search
        console.log('🔍 SEARCHING FOR REFERENCED VARIABLE:', fullReferencedTokenName);
        
        // Use the same findOrCreateVariable function, but never create - only find
        const referencedVariable = await findExistingVariableOnly(fullReferencedTokenName, 'COLOR', 'auto-detect');
        
        if (!referencedVariable) {
          const errorMsg = 'Referenced variable not found: ' + fullReferencedTokenName + '. Cannot create alias to non-existent variable.';
          console.error('❌ ' + errorMsg);
          return { success: false, message: errorMsg };
        }
        
                // If we get here, referencedVariable exists
        console.log('✅ FOUND REFERENCED VARIABLE:', referencedVariable.name, 'ID:', referencedVariable.id);
        console.log('✅ SETTING ALIAS: ' + variableName + ' → ' + referencedVariable.name);
          
          try {
            const allModes = Object.keys(variable.valuesByMode);
            console.log('Updating ALL modes:', allModes);
            console.log('Source variable ID:', variable.id);
            console.log('Target variable ID:', referencedVariable.id);
            
            const aliasValue = {
              type: 'VARIABLE_ALIAS',
              id: referencedVariable.id
            };
            
            console.log('Setting alias value:', aliasValue);
            
            // Update ALL modes, not just the first one
            let successCount = 0;
            for (let i = 0; i < allModes.length; i++) {
              const modeId = allModes[i];
              console.log('Setting value for mode ' + (i + 1) + '/' + allModes.length + ':', modeId);
              
              try {
                variable.setValueForMode(modeId, aliasValue);
                
                // Verify this mode
                const updatedValue = variable.valuesByMode[modeId];
                if (updatedValue && updatedValue.type === 'VARIABLE_ALIAS' && updatedValue.id === referencedVariable.id) {
                  console.log('✅ Mode ' + modeId + ' updated successfully');
                  successCount++;
                } else {
                  console.error('❌ Mode ' + modeId + ' update failed. Got:', updatedValue);
                }
              } catch (modeError) {
                console.error('❌ Error updating mode ' + modeId + ':', modeError);
              }
            }
            
            console.log('Updated ' + successCount + ' out of ' + allModes.length + ' modes');
            
            if (successCount > 0) {
              console.log('🎉 Successfully updated alias reference in ' + successCount + ' modes!');
              return { success: true, message: 'Updated color alias in ' + successCount + '/' + allModes.length + ' modes: ' + variableName + ' -> ' + referencedVariable.name };
            } else {
              console.error('❌ Failed to update any modes');
              return { success: false, message: 'Failed to update any modes for ' + variableName };
            }
            
          } catch (aliasError) {
            console.error('Error setting alias reference:', aliasError);
            return { success: false, message: 'Error setting alias reference: ' + aliasError.message };
          }
      } else {
        console.log('Failed to parse alias from:', tokenData.currentValue);
        return { success: false, message: 'Failed to parse alias reference' };
      }
    } else {
      console.log('Token value does not match hex or alias pattern:', tokenData.currentValue);
      return { success: false, message: 'Unsupported color value format: ' + tokenData.currentValue };
    }
    
    // Also try to update paint styles for backwards compatibility
    console.log('Trying paint styles fallback for:', variableName);
    const paintStyles = figma.getLocalPaintStyles();
    const matchingStyle = paintStyles.find(function(style) {
      return style.name.includes(variableName) || 
        style.name.replace(/\//g, '-').toLowerCase().includes(tokenName.replace(/^sds-/, ''));
    });
    
    if (matchingStyle && tokenData.currentValue.startsWith('#')) {
      const rgb = hexToRgb(tokenData.currentValue);
      if (rgb) {
        matchingStyle.paints = [{
          type: 'SOLID',
          color: rgb
        }];
        return { success: true, message: 'Updated paint style: ' + matchingStyle.name };
      }
    }
    
  } catch (error) {
    return { success: false, message: 'Error updating ' + variableName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not update ' + variableName + ': no matching variable or style found' };
}

// Function to update size variables
async function updateSizeToken(tokenName, tokenData) {
  const variableName = tokenToFigmaVariableName(tokenName);
  
  try {
    const sizeValue = parseSize(tokenData.currentValue);
    if (sizeValue !== null) {
      const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
      
      if (!variable) {
        return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
      }
      
      variable.setValueForMode(Object.keys(variable.valuesByMode)[0], sizeValue);
      return { success: true, message: 'Updated size variable: ' + variableName };
    }
  } catch (error) {
    return { success: false, message: 'Error updating ' + variableName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not parse size value for ' + variableName };
}

// Function to update typography variables
async function updateTypographyToken(tokenName, tokenData) {
  const variableName = tokenToFigmaVariableName(tokenName);
  
  try {
    if (tokenName.includes('family')) {
      const variable = await findOrCreateVariable(tokenName, 'STRING', mapToSDSCollection(tokenName, tokenData));
      if (!variable) {
        return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
      }
      variable.setValueForMode(Object.keys(variable.valuesByMode)[0], tokenData.currentValue);
      return { success: true, message: 'Updated font family: ' + variableName };
    } else if (tokenName.includes('weight')) {
      const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
      if (!variable) {
        return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
      }
      const weightValue = parseFloat(tokenData.currentValue);
      if (!isNaN(weightValue)) {
        variable.setValueForMode(Object.keys(variable.valuesByMode)[0], weightValue);
        return { success: true, message: 'Updated font weight: ' + variableName };
      }
    } else if (tokenName.includes('scale')) {
      const sizeValue = parseSize(tokenData.currentValue);
      if (sizeValue !== null) {
        const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
        if (!variable) {
          return { success: false, message: 'Could not find existing variable for ' + variableName + '. Refusing to create duplicate.' };
        }
        variable.setValueForMode(Object.keys(variable.valuesByMode)[0], sizeValue);
        return { success: true, message: 'Updated font scale: ' + variableName };
      }
    }
  } catch (error) {
    return { success: false, message: 'Error updating ' + variableName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not update typography token ' + variableName };
}

// Main function to process imported tokens
async function processTokens(tokenData) {
  const results = [];
  let processedCount = 0;
  let successCount = 0;
  
  const tokens = tokenData.tokens;
  
  // Log mode information to help user debug
  console.log('=== MODE INFORMATION ===');
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  for (const collection of collections) {
    if (collection.modes && collection.modes.length > 0) {
      console.log('Collection "' + collection.name + '" has modes:');
      for (const mode of collection.modes) {
        console.log('  - ' + mode.name + ' (ID: ' + mode.modeId + ')');
      }
    }
  }
  console.log('🔍 Check which mode is selected in your Figma Variables panel!');
  console.log('========================');
  
  // Send progress update
  figma.ui.postMessage({
    type: 'progress',
    message: 'Processing ' + Object.keys(tokens).length + ' tokens...',
    progress: 0
  });
  
  for (const [tokenName, data] of Object.entries(tokens)) {
    // Process all tokens in the export (they are all modified)
    console.log('=====================================');
    console.log('Processing modified token:', tokenName);
    console.log('Type:', data.type);
    console.log('Original value:', data.originalValue);
    console.log('Current value:', data.currentValue);
    console.log('Collection:', data.collection);
    console.log('isPrimitive:', data.isPrimitive);
    console.log('=====================================');
    let result;
    
    switch (data.type) {
      case 'color':
        result = await updateColorToken(tokenName, data);
        break;
      case 'size':
        result = await updateSizeToken(tokenName, data);
        break;
      case 'typography':
        result = await updateTypographyToken(tokenName, data);
        break;
      default:
        result = { success: false, message: 'Unsupported token type: ' + data.type };
    }
    
    results.push(Object.assign({
      tokenName: tokenName
    }, result));
    
    if (result.success) {
      successCount++;
      console.log('✅ Token ' + (processedCount + 1) + '/' + Object.keys(tokens).length + ' SUCCEEDED: ' + tokenName);
    } else {
      console.log('❌ Token ' + (processedCount + 1) + '/' + Object.keys(tokens).length + ' FAILED: ' + tokenName + ' - ' + result.message);
    }
    
    processedCount++;
    
    // Add a small delay between token updates to allow Figma to process changes
    // This helps prevent potential race conditions when updating multiple variables
    if (processedCount < Object.keys(tokens).length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Send progress update every 10 tokens
    if (processedCount % 10 === 0) {
      figma.ui.postMessage({
        type: 'progress',
        message: 'Processed ' + processedCount + ' tokens...',
        progress: (processedCount / Object.keys(tokens).length) * 100
      });
    }
  }
  
  // Send completion message
  figma.ui.postMessage({
    type: 'complete',
    message: 'Import complete! Successfully updated ' + successCount + ' out of ' + processedCount + ' tokens.',
    results: results,
    successCount: successCount,
    totalCount: processedCount
  });
  
  // Try to refresh Figma's UI (this may help show the changes)
  console.log('🔄 Attempting to refresh Figma UI...');
  try {
    figma.notify('Plugin finished! Check your variables panel. If changes don\'t appear, try switching between Light/Dark modes.');
  } catch (notifyError) {
    console.log('Could not show notification:', notifyError);
  }
}

// Function to create a backup of current SDS configuration
async function createBackup() {
  console.log('💾 Creating comprehensive SDS backup using variable mapping...');
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 0,
    message: 'Initializing SDS variable backup...'
  });
  
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const totalTokens = Object.keys(SDS_VARIABLE_MAPPING).length;
  
  console.log('Backing up', totalTokens, 'known SDS variables...');
  
  const backup = {
    metadata: {
      createdAt: new Date().toISOString(),
      version: '2.0', // Updated for mapping-based backup
      source: 'SDS Token Importer Plugin (Mapping-Based)',
      totalSdsTokens: totalTokens,
      backupMethod: 'direct-mapping'
    },
    collections: {},
    variables: {}
  };
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 10,
    message: 'Processing SDS variables...'
  });
  
  let processedCount = 0;
  let foundCount = 0;
  let missingCount = 0;
  const results = [];
  const usedCollectionIds = new Set();
  
  // Process each SDS variable using our mapping
  for (const [cssName, mapping] of Object.entries(SDS_VARIABLE_MAPPING)) {
    const progress = 10 + (processedCount / totalTokens) * 80;
    
    if (processedCount % 20 === 0) {
      figma.ui.postMessage({
        type: 'progress',
        progress: Math.round(progress),
        message: 'Backing up: ' + cssName + '...'
      });
    }
    
    try {
      const variable = await figma.variables.getVariableByIdAsync(mapping.figmaId);
      if (variable) {
        foundCount++;
        usedCollectionIds.add(variable.variableCollectionId);
        
        const variableData = {
          cssName: cssName, // Store CSS name for easier restoration
          id: variable.id,
          name: variable.name,
          description: variable.description,
          resolvedType: variable.resolvedType,
          variableCollectionId: variable.variableCollectionId,
          values: {}
        };
        
        // Store values for each mode
        const allModes = Object.keys(variable.valuesByMode);
        for (const modeId of allModes) {
          const value = variable.valuesByMode[modeId];
          
          // Handle different value types
          if (value && typeof value === 'object' && value.type === 'VARIABLE_ALIAS') {
            // Enhanced alias handling - store CSS name if possible
            let referencedCssName = null;
            for (const [refCssName, refMapping] of Object.entries(SDS_VARIABLE_MAPPING)) {
              if (refMapping.figmaId === value.id) {
                referencedCssName = refCssName;
                break;
              }
            }
            
            variableData.values[modeId] = {
              type: 'VARIABLE_ALIAS',
              id: value.id,
              cssName: referencedCssName // Store CSS name for easier restoration
            };
          } else {
            // Store direct values (colors, numbers, strings)
            variableData.values[modeId] = value;
          }
        }
        
        backup.variables[variable.id] = variableData;
        
        results.push({
          tokenName: cssName,
          success: true,
          message: 'Backed up ' + allModes.length + ' mode(s)'
        });
        
      } else {
        missingCount++;
        console.log('⚠️ SDS variable not found:', cssName, '(ID:', mapping.figmaId + ')');
        results.push({
          tokenName: cssName,
          success: false,
          message: 'Variable not found in Figma'
        });
      }
    } catch (error) {
      missingCount++;
      console.error('Error accessing SDS variable', cssName, ':', error);
      results.push({
        tokenName: cssName,
        success: false,
        message: 'Error: ' + error.message
      });
    }
    
    processedCount++;
  }
  
  // Store only the collections that contain SDS variables
  for (const collection of collections) {
    if (usedCollectionIds.has(collection.id)) {
      backup.collections[collection.id] = {
        name: collection.name,
        modes: collection.modes.map(function(mode) {
          return {
            modeId: mode.modeId,
            name: mode.name
          };
        })
      };
    }
  }
  
  // Store backup in Figma's client storage
  figma.ui.postMessage({
    type: 'progress',
    progress: 95,
    message: 'Saving SDS backup...'
  });
  
  try {
    await figma.clientStorage.setAsync('sds-backup', backup);
    console.log('💾 SDS backup saved successfully');
    console.log('📊 Backup stats:');
    console.log('  - SDS variables found:', foundCount);
    console.log('  - SDS variables missing:', missingCount);
    console.log('  - Collections used:', Object.keys(backup.collections).length);
    
    figma.ui.postMessage({
      type: 'progress',
      progress: 100,
      message: 'SDS backup complete!'
    });
    
    const message = `SDS backup complete: ${foundCount} variables found, ${missingCount} missing from ${totalTokens} total SDS tokens.`;
    
    figma.ui.postMessage({
      type: 'backup-created',
      message: message,
      results: results.slice(0, 50), // Limit results to prevent UI overflow
      stats: {
        found: foundCount,
        missing: missingCount,
        total: totalTokens,
        collections: Object.keys(backup.collections).length
      }
    });
    
    figma.notify(`SDS backup created! ${foundCount} of ${totalTokens} variables saved.`);
    
  } catch (storageError) {
    console.error('Error saving backup:', storageError);
    figma.ui.postMessage({
      type: 'error',
      message: 'Failed to save backup: ' + storageError.message
    });
  }
}

// Function to restore from backup
async function restoreBackup() {
  console.log('🔄 Restoring SDS configuration from backup...');
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 0,
    message: 'Loading backup...'
  });
  
  let backup;
  try {
    backup = await figma.clientStorage.getAsync('sds-backup');
    if (!backup) {
      throw new Error('No backup found');
    }
  } catch (error) {
    figma.ui.postMessage({
      type: 'error',
      message: 'No backup found. Create a backup first.'
    });
    return;
  }
  
  console.log('Found backup from:', backup.metadata.createdAt);
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 10,
    message: 'Found backup from ' + new Date(backup.metadata.createdAt).toLocaleDateString() + '...'
  });
  
  const currentVariables = await figma.variables.getLocalVariablesAsync();
  const variableMap = {};
  
  // Create a map of current variables by ID
  for (const variable of currentVariables) {
    variableMap[variable.id] = variable;
  }
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 20,
    message: 'Restoring variables...'
  });
  
  const backupVariableIds = Object.keys(backup.variables);
  let processedCount = 0;
  let successCount = 0;
  const results = [];
  
  for (let i = 0; i < backupVariableIds.length; i++) {
    const variableId = backupVariableIds[i];
    const backupVariable = backup.variables[variableId];
    const progress = 20 + (i / backupVariableIds.length) * 70;
    
    if (i % 10 === 0) {
      figma.ui.postMessage({
        type: 'progress',
        progress: Math.round(progress),
        message: 'Restoring: ' + backupVariable.name + '...'
      });
    }
    
    try {
      const currentVariable = variableMap[variableId];
      if (!currentVariable) {
        results.push({
          tokenName: backupVariable.name,
          success: false,
          message: 'Variable no longer exists in file'
        });
        continue;
      }
      
      const modeIds = Object.keys(backupVariable.values);
      let modeSuccessCount = 0;
      
      for (const modeId of modeIds) {
        const backupValue = backupVariable.values[modeId];
        
        try {
          // Handle enhanced alias format from v2.0 backups
          if (backupValue && typeof backupValue === 'object' && backupValue.type === 'VARIABLE_ALIAS') {
            // Try to restore alias using CSS name if available (v2.0 format)
            if (backupValue.cssName && SDS_VARIABLE_MAPPING[backupValue.cssName]) {
              const aliasMapping = SDS_VARIABLE_MAPPING[backupValue.cssName];
              try {
                const aliasVariable = await figma.variables.getVariableByIdAsync(aliasMapping.figmaId);
                if (aliasVariable) {
                  const aliasValue = { type: 'VARIABLE_ALIAS', id: aliasVariable.id };
                  currentVariable.setValueForMode(modeId, aliasValue);
                  modeSuccessCount++;
                  continue;
                }
              } catch (aliasError) {
                console.log('Failed to restore alias via CSS name, falling back to ID:', aliasError.message);
              }
            }
            
            // Fallback to original ID-based alias restoration
            const aliasValue = { type: 'VARIABLE_ALIAS', id: backupValue.id };
            currentVariable.setValueForMode(modeId, aliasValue);
          } else {
            // Direct value restoration (colors, numbers, strings)
            currentVariable.setValueForMode(modeId, backupValue);
          }
          modeSuccessCount++;
        } catch (modeError) {
          console.error('Error restoring mode', modeId, 'for', backupVariable.name, ':', modeError);
        }
      }
      
      results.push({
        tokenName: backupVariable.name,
        success: modeSuccessCount > 0,
        message: modeSuccessCount > 0 ? 
          'Restored ' + modeSuccessCount + '/' + modeIds.length + ' modes' :
          'Failed to restore any modes'
      });
      
      if (modeSuccessCount > 0) {
        successCount++;
      }
      
    } catch (error) {
      console.error('Error restoring variable', backupVariable.name, ':', error);
      results.push({
        tokenName: backupVariable.name,
        success: false,
        message: 'Error: ' + error.message
      });
    }
    
    processedCount++;
  }
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 100,
    message: 'Restore complete!'
  });
  
  const message = successCount > 0 ? 
    'Successfully restored ' + successCount + ' out of ' + processedCount + ' variables from backup.' :
    'No variables were restored. The backup may be incompatible.';
  
  figma.ui.postMessage({
    type: 'backup-restored',
    message: message,
    results: results.slice(0, 50) // Limit results to prevent UI overflow
  });
  
  figma.notify('Restore complete! ' + successCount + ' variables restored from backup.');
  
  console.log('🎉 Restore complete!', successCount, 'variables restored successfully');
}

// Function to check if backup exists
async function checkBackupExists() {
  try {
    const backup = await figma.clientStorage.getAsync('sds-backup');
    return backup !== undefined && backup !== null;
  } catch (error) {
    console.log('No backup found:', error);
    return false;
  }
}

// Function to generate complete variable mapping from current Figma file
async function generateCompleteVariableMapping() {
  console.log('🔄 Generating complete variable mapping from Figma file...');
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 0,
    message: 'Reading all variables from Figma...'
  });
  
  const variables = await figma.variables.getLocalVariablesAsync();
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const mapping = {};
  
  console.log('Found', variables.length, 'variables across', collections.length, 'collections');
  
  let processedCount = 0;
  
  for (const variable of variables) {
    const progress = (processedCount / variables.length) * 90;
    
    if (processedCount % 20 === 0) {
      figma.ui.postMessage({
        type: 'progress',
        progress: Math.round(progress),
        message: 'Processing: ' + variable.name + '...'
      });
    }
    
    const collection = collections.find(c => c.id === variable.variableCollectionId);
    const collectionName = collection ? collection.name : 'Unknown';
    
    // Try to reverse-engineer the CSS variable name from the Figma variable name
    const cssVariableName = figmaNameToCssName(variable.name, collectionName);
    
    if (cssVariableName) {
      mapping[cssVariableName] = {
        figmaName: variable.name,
        figmaId: variable.id,
        collection: collectionName,
        type: variable.resolvedType
      };
    }
    
    processedCount++;
  }
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 95,
    message: 'Finalizing mapping...'
  });
  
  console.log('Generated mapping for', Object.keys(mapping).length, 'variables');
  
  // Output the mapping as JSON for easy copying
  const mappingJson = JSON.stringify(mapping, null, 2);
  console.log('=== COMPLETE VARIABLE MAPPING JSON ===');
  console.log(mappingJson);
  console.log('=== END MAPPING ===');
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 100,
    message: 'Mapping generation complete!'
  });
  
  // Send to UI for download
  figma.ui.postMessage({
    type: 'mapping-generated',
    mapping: mapping,
    json: mappingJson,
    totalVariables: variables.length,
    mappedVariables: Object.keys(mapping).length
  });
  
  figma.notify(`Mapping generated! ${Object.keys(mapping).length} of ${variables.length} variables mapped.`);
  
  return mapping;
}

// Helper function to convert Figma variable names back to CSS variable names
function figmaNameToCssName(figmaName, collectionName) {
  // This is a best-effort conversion - you might need to adjust based on your actual naming patterns
  let cssName = 'sds-';
  
  // Add collection prefix
  if (collectionName.toLowerCase().includes('color')) {
    cssName += 'color-';
    
    // Determine subcategory from figma name
    const lowerName = figmaName.toLowerCase();
    if (lowerName.includes('background') || lowerName.includes('bg')) {
      cssName += 'background-';
    } else if (lowerName.includes('text')) {
      cssName += 'text-';
    } else if (lowerName.includes('border')) {
      cssName += 'border-';
    } else if (lowerName.includes('icon')) {
      cssName += 'icon-';
    }
  } else if (collectionName.toLowerCase().includes('size')) {
    cssName += 'size-';
  } else if (collectionName.toLowerCase().includes('typography')) {
    cssName += 'typography-';
  }
  
  // Convert the figma name part
  let nameCore = figmaName
    .toLowerCase()
    .replace(/\s+/g, '-')  // spaces to hyphens
    .replace(/\//g, '-')   // slashes to hyphens
    .replace(/[^a-z0-9-]/g, ''); // remove special chars
  
  cssName += nameCore;
  
  return cssName;
}

// Listen for messages from the UI
figma.ui.onmessage = async (msg) => {
  switch (msg.type) {
    case 'import-tokens':
      try {
        await processTokens(msg.data);
      } catch (error) {
        figma.ui.postMessage({
          type: 'error',
          message: 'Import failed: ' + error.message
        });
      }
      break;
      
    case 'create-backup':
      try {
        await createBackup();
      } catch (error) {
        figma.ui.postMessage({
          type: 'error',
          message: 'Backup failed: ' + error.message
        });
      }
      break;
      
    case 'restore-backup':
      try {
        await restoreBackup();
      } catch (error) {
        figma.ui.postMessage({
          type: 'error',
          message: 'Restore failed: ' + error.message
        });
      }
      break;
      

      
    case 'check-backup-exists':
      try {
        const exists = await checkBackupExists();
        figma.ui.postMessage({
          type: 'backup-exists',
          exists: exists
        });
      } catch (error) {
        figma.ui.postMessage({
          type: 'backup-exists',
          exists: false
        });
      }
      break;
      
    case 'generate-complete-mapping':
      try {
        await generateCompleteVariableMapping();
      } catch (error) {
        figma.ui.postMessage({
          type: 'error',
          message: 'Mapping generation failed: ' + error.message
        });
      }
      break;
      
    case 'close':
      figma.closePlugin();
      break;
  }
}; 