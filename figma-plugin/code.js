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
  // Color tokens
  if (tokenData.type === 'color') {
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

// Function to find or create a local variable - tries multiple naming conventions
async function findOrCreateVariable(tokenName, type, collection) {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  let targetCollection = collections.find(function(c) { return c.name === collection; });
  
  if (!targetCollection) {
    // If collection doesn't exist, still try to find the variable in other collections first
    console.log('Collection not found: ' + collection);
    targetCollection = figma.variables.createVariableCollection(collection);
  }
  
  const variables = await figma.variables.getLocalVariablesAsync();
  const possibleNames = generatePossibleNames(tokenName);
  
  let variable = null;
  
  // Try each possible name format
  for (let i = 0; i < possibleNames.length; i++) {
    const name = possibleNames[i];
    
    // Try exact match
    variable = variables.find(function(v) { return v.name === name; });
    if (variable) {
      console.log('Found exact match: ' + variable.name + ' for token: ' + tokenName);
      break;
    }
    
    // Try case-insensitive match
    const lowerName = name.toLowerCase();
    variable = variables.find(function(v) { return v.name.toLowerCase() === lowerName; });
    if (variable) {
      console.log('Found case-insensitive match: ' + variable.name + ' for token: ' + tokenName);
      break;
    }
  }
  
  if (!variable) {
    // Try searching within the target collection specifically
    const collectionVariables = variables.filter(function(v) { 
      return v.variableCollectionId === targetCollection.id; 
    });
    
    console.log('Searching in collection: ' + collection + ' for token: ' + tokenName);
    console.log('Possible names:', possibleNames);
    console.log('Existing variables in collection:', collectionVariables.map(function(v) { return v.name; }));
    
    // Try partial matches within the collection
    for (let i = 0; i < possibleNames.length; i++) {
      const name = possibleNames[i];
      variable = collectionVariables.find(function(v) { 
        return v.name.toLowerCase().includes(name.toLowerCase()) || 
               name.toLowerCase().includes(v.name.toLowerCase());
      });
      if (variable) {
        console.log('Found partial match: ' + variable.name + ' for token: ' + tokenName);
        break;
      }
    }
  }
  
  if (!variable) {
    const defaultName = possibleNames[0];
    console.log('Creating new variable: ' + defaultName + ' in collection: ' + collection);
    variable = figma.variables.createVariable(defaultName, targetCollection, type);
  }
  
  return variable;
}

// Function to generate possible SDS variable names
function generatePossibleNames(tokenName) {
  const baseName = tokenName.replace(/^sds-/, '');
  const possibleNames = [
    // Original format: color/brand/800
    baseName.replace(/-/g, '/'),
    // Camel case: colorBrand800
    baseName.replace(/-([a-z])/g, function(match, letter) { return letter.toUpperCase(); }),
    // Pascal case: ColorBrand800
    baseName.charAt(0).toUpperCase() + baseName.slice(1).replace(/-([a-z])/g, function(match, letter) { return letter.toUpperCase(); }),
    // Keep dashes: color-brand-800
    baseName,
    // Spaces: color brand 800
    baseName.replace(/-/g, ' '),
    // Just the token without sds prefix
    tokenName.replace(/^sds-/, '').replace(/-/g, '/')
  ];
  return possibleNames;
}

// Function to update color variables/styles
async function updateColorToken(tokenName, tokenData) {
  const possibleNames = generatePossibleNames(tokenName);
  const cleanName = possibleNames[0]; // Use the first as primary
  
  try {
    if (tokenData.isPrimitive && tokenData.currentValue.startsWith('#')) {
      // Handle primitive color tokens - create/update variable
      const variable = await findOrCreateVariable(tokenName, 'COLOR', mapToSDSCollection(tokenName, tokenData));
      const rgb = hexToRgb(tokenData.currentValue);
      
      if (rgb) {
        variable.setValueForMode(Object.keys(variable.valuesByMode)[0], rgb);
        return { success: true, message: 'Updated color variable: ' + cleanName };
      }
    } else if (tokenData.currentValue.includes('var(--')) {
      // Handle alias tokens - create variable with alias reference
      const aliasMatch = tokenData.currentValue.match(/var\(--([^)]+)\)/);
      if (aliasMatch) {
        const referencedTokenName = aliasMatch[1].replace(/^sds-/, '').replace(/-/g, '/');
        const variable = await findOrCreateVariable(tokenName, 'COLOR', mapToSDSCollection(tokenName, tokenData));
        
        // Find the referenced variable
        const variables = await figma.variables.getLocalVariablesAsync();
        const referencedVariable = variables.find(function(v) { return v.name === referencedTokenName; });
        
        if (referencedVariable) {
          variable.setValueForMode(Object.keys(variable.valuesByMode)[0], {
            type: 'VARIABLE_ALIAS',
            id: referencedVariable.id
          });
          return { success: true, message: 'Updated color alias: ' + cleanName + ' -> ' + referencedTokenName };
        }
      }
    }
    
    // Also try to update paint styles for backwards compatibility
    const paintStyles = figma.getLocalPaintStyles();
    const matchingStyle = paintStyles.find(function(style) {
      return style.name.includes(cleanName) || 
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
    return { success: false, message: 'Error updating ' + cleanName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not update ' + cleanName + ': no matching variable or style found' };
}

// Function to update size variables
async function updateSizeToken(tokenName, tokenData) {
  const cleanName = tokenName.replace(/^sds-/, '').replace(/-/g, '/');
  
  try {
    const sizeValue = parseSize(tokenData.currentValue);
    if (sizeValue !== null) {
      const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
      variable.setValueForMode(Object.keys(variable.valuesByMode)[0], sizeValue);
      return { success: true, message: 'Updated size variable: ' + cleanName };
    }
  } catch (error) {
    return { success: false, message: 'Error updating ' + cleanName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not parse size value for ' + cleanName };
}

// Function to update typography variables
async function updateTypographyToken(tokenName, tokenData) {
  const cleanName = tokenName.replace(/^sds-/, '').replace(/-/g, '/');
  
  try {
    if (tokenName.includes('family')) {
      const variable = await findOrCreateVariable(tokenName, 'STRING', mapToSDSCollection(tokenName, tokenData));
      variable.setValueForMode(Object.keys(variable.valuesByMode)[0], tokenData.currentValue);
      return { success: true, message: 'Updated font family: ' + cleanName };
    } else if (tokenName.includes('weight')) {
      const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
      const weightValue = parseFloat(tokenData.currentValue);
      if (!isNaN(weightValue)) {
        variable.setValueForMode(Object.keys(variable.valuesByMode)[0], weightValue);
        return { success: true, message: 'Updated font weight: ' + cleanName };
      }
    } else if (tokenName.includes('scale')) {
      const sizeValue = parseSize(tokenData.currentValue);
      if (sizeValue !== null) {
        const variable = await findOrCreateVariable(tokenName, 'FLOAT', mapToSDSCollection(tokenName, tokenData));
        variable.setValueForMode(Object.keys(variable.valuesByMode)[0], sizeValue);
        return { success: true, message: 'Updated font scale: ' + cleanName };
      }
    }
  } catch (error) {
    return { success: false, message: 'Error updating ' + cleanName + ': ' + error.message };
  }
  
  return { success: false, message: 'Could not update typography token ' + cleanName };
}

// Main function to process imported tokens
async function processTokens(tokenData) {
  const results = [];
  let processedCount = 0;
  let successCount = 0;
  
  const tokens = tokenData.tokens;
  
  // Send progress update
  figma.ui.postMessage({
    type: 'progress',
    message: 'Processing ' + Object.keys(tokens).length + ' tokens...',
    progress: 0
  });
  
  for (const [tokenName, data] of Object.entries(tokens)) {
    // Only process modified tokens or all tokens based on user choice
    if (data.isModified || true) { // For now, process all tokens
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
      
      if (result.success) successCount++;
    }
    
    processedCount++;
    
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
      
    case 'close':
      figma.closePlugin();
      break;
  }
}; 