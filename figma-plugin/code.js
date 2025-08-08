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

// Function to find existing variables (DO NOT CREATE NEW ONES)
async function findOrCreateVariable(tokenName, type, collection) {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const variables = await figma.variables.getLocalVariablesAsync();
  const possibleNames = generatePossibleFigmaNames(tokenName);
  
  console.log('🔍 SEARCHING FOR EXISTING VARIABLE');
  console.log('Token name:', tokenName);
  console.log('Trying', possibleNames.length, 'possible names:', possibleNames);
  console.log('Expected collection:', collection);
  console.log('Total variables in Figma:', variables.length);
  
  // Strategy 1: Try each possible name for exact match
  for (let i = 0; i < possibleNames.length; i++) {
    const possibleName = possibleNames[i];
    let variable = variables.find(function(v) { return v.name === possibleName; });
    if (variable) {
      console.log('✅ FOUND - Strategy 1: Exact match for "' + possibleName + '"');
      console.log('Variable name:', variable.name, 'ID:', variable.id);
      return variable;
    }
  }
  
  // Strategy 2: Case-insensitive match for all possible names
  for (let i = 0; i < possibleNames.length; i++) {
    const possibleName = possibleNames[i];
    const expectedLower = possibleName.toLowerCase();
    let variable = variables.find(function(v) { return v.name.toLowerCase() === expectedLower; });
    if (variable) {
      console.log('✅ FOUND - Strategy 2: Case-insensitive match for "' + possibleName + '"');
      console.log('Variable name:', variable.name, 'ID:', variable.id);
      return variable;
    }
  }
  
  // Strategy 3: Look for similar names (partial matches)
  const partialMatches = variables.filter(function(v) {
    const varLower = v.name.toLowerCase();
    const expectedParts = expectedLower.split('/');
    
    // Check if all parts of expected name are in the variable name
    return expectedParts.every(function(part) {
      return varLower.includes(part);
    });
  });
  
  if (partialMatches.length > 0) {
    console.log('🤔 PARTIAL MATCHES FOUND:');
    partialMatches.forEach(function(v) {
      console.log('  - ' + v.name + ' (ID: ' + v.id + ')');
    });
    
    // Use the best partial match (most similar)
    variable = partialMatches[0];
    console.log('✅ USING PARTIAL MATCH:', variable.name);
    return variable;
  }
  
  // Strategy 4: Look in specific collections
  console.log('🔍 Searching in collections...');
  const relevantCollections = collections.filter(function(c) {
    const cNameLower = c.name.toLowerCase();
    return cNameLower.includes('color') || cNameLower === collection.toLowerCase();
  });
  
  for (const coll of relevantCollections) {
    console.log('Checking collection: ' + coll.name + ' (ID: ' + coll.id + ')');
    const collectionVars = variables.filter(function(v) { 
      return v.variableCollectionId === coll.id; 
    });
    console.log('  Variables in this collection: ' + collectionVars.length);
    
    // Show first 10 variables in this collection
    const sampleVars = collectionVars.slice(0, 10);
    console.log('  Sample variables:', sampleVars.map(function(v) { return v.name; }));
    
    // Try exact match for all possible names in this collection
    for (let j = 0; j < possibleNames.length; j++) {
      const possibleName = possibleNames[j];
      variable = collectionVars.find(function(v) { return v.name === possibleName; });
      if (variable) {
        console.log('✅ FOUND in collection ' + coll.name + ':', variable.name, '(matched: ' + possibleName + ')');
        return variable;
      }
      
      // Try case-insensitive for this possible name
      const possibleLower = possibleName.toLowerCase();
      variable = collectionVars.find(function(v) { return v.name.toLowerCase() === possibleLower; });
      if (variable) {
        console.log('✅ FOUND (case-insensitive) in collection ' + coll.name + ':', variable.name, '(matched: ' + possibleName + ')');
        return variable;
      }
    }
  }
  
  // If we get here, the variable truly doesn't exist
  console.log('❌ VARIABLE NOT FOUND ANYWHERE!');
  console.log('❌ Token:', tokenName);
  console.log('❌ Tried these names:', possibleNames);
  console.log('');
  console.log('🔍 SHOWING ALL VARIABLES TO HELP DEBUG NAMING:');
  
  // Show variables that contain any of the key words
  const allKeyWords = [];
  possibleNames.forEach(function(name) {
    const words = name.split(/[\/\-]/).filter(function(word) { return word.length > 2; });
    words.forEach(function(word) {
      if (allKeyWords.indexOf(word) === -1) {
        allKeyWords.push(word);
      }
    });
  });
  console.log('Key words from all possible names:', allKeyWords);
  
  const potentialMatches = variables.filter(function(v) {
    const vNameLower = v.name.toLowerCase();
    return allKeyWords.some(function(word) {
      return vNameLower.includes(word.toLowerCase());
    });
  });
  
  console.log('Variables containing any key words (' + potentialMatches.length + ' found):');
  potentialMatches.slice(0, 20).forEach(function(v) {
    console.log('  - ' + v.name);
  });
  
  if (potentialMatches.length > 20) {
    console.log('  ... and ' + (potentialMatches.length - 20) + ' more');
  }
  
  // Also show some random variables to understand the naming pattern
  console.log('');
  console.log('📋 SAMPLE OF ALL VARIABLES (to understand naming pattern):');
  const randomSample = variables.slice(0, 30);
  randomSample.forEach(function(v) {
    console.log('  - ' + v.name);
  });
  
  console.log('❌ REFUSING TO CREATE NEW VARIABLE - this would create duplicates');
  
  // Return null to indicate failure rather than creating a duplicate
  return null;
}

// Helper function to debug variable names
async function debugVariableNames() {
  const variables = await figma.variables.getLocalVariablesAsync();
  console.log('=== ALL FIGMA VARIABLES DEBUG ===');
  console.log('Total variables:', variables.length);
  
  const variablesByCollection = {};
  for (const variable of variables) {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const collection = collections.find(function(c) { return c.id === variable.variableCollectionId; });
    const collectionName = collection ? collection.name : 'Unknown';
    
    if (!variablesByCollection[collectionName]) {
      variablesByCollection[collectionName] = [];
    }
    variablesByCollection[collectionName].push(variable.name);
  }
  
  for (const collectionName in variablesByCollection) {
    console.log('Collection "' + collectionName + '":', variablesByCollection[collectionName].slice(0, 10));
  }
  console.log('=== END DEBUG ===');
}

// Function to generate multiple possible Figma variable names
function generatePossibleFigmaNames(tokenName) {
  const baseName = tokenName.replace(/^sds-/, '');
  const parts = baseName.split('-');
  
  // List of compound terms that should keep hyphens
  const compoundTerms = [
    'on-neutral', 'on-brand', 'on-positive', 'on-danger', 'on-warning', 'on-disabled',
    'on-measurement', 'on-overlay'
  ];
  
  const possibleNames = [];
  
  // Strategy 1: Full path with color prefix
  // sds-color-background-brand-default -> color/background/brand/default
  let fullPath = baseName;
  compoundTerms.forEach(function(term) {
    if (fullPath.includes(term)) {
      fullPath = fullPath.replace(new RegExp(term, 'g'), '__TEMP__' + term + '__TEMP__');
    }
  });
  fullPath = fullPath.replace(/-/g, '/');
  compoundTerms.forEach(function(term) {
    fullPath = fullPath.replace('__TEMP__' + term + '__TEMP__', term);
  });
  possibleNames.push(fullPath);
  
  // Strategy 2: Short SDS style
  // sds-color-background-brand-default -> bg/brand/default  
  if (parts[0] === 'color' && parts[1] === 'background') {
    const shortPath = 'bg/' + parts.slice(2).join('/');
    possibleNames.push(shortPath);
  } else if (parts[0] === 'color' && parts[1] === 'text') {
    const shortPath = 'text/' + parts.slice(2).join('/');
    possibleNames.push(shortPath);
  } else if (parts[0] === 'color' && parts[1] === 'border') {
    const shortPath = 'border/' + parts.slice(2).join('/');
    possibleNames.push(shortPath);
  } else if (parts[0] === 'color' && parts[1] === 'icon') {
    const shortPath = 'icon/' + parts.slice(2).join('/');
    possibleNames.push(shortPath);
  }
  
  // Strategy 3: Without color prefix  
  // sds-color-background-brand-default -> background/brand/default
  if (parts[0] === 'color') {
    const withoutColor = parts.slice(1).join('/');
    possibleNames.push(withoutColor);
  }
  
  // Strategy 4: Capital case variations
  possibleNames.forEach(function(name) {
    // PascalCase: Bg/Brand/Default
    const pascalCase = name.split('/').map(function(part) {
      return part.charAt(0).toUpperCase() + part.slice(1);
    }).join('/');
    if (pascalCase !== name) {
      possibleNames.push(pascalCase);
    }
  });
  
  // Strategy 5: kebab-case variations
  possibleNames.forEach(function(name) {
    const kebabCase = name.replace(/\//g, '-');
    possibleNames.push(kebabCase);
  });
  
  // Remove duplicates
  const uniqueNames = Array.from(new Set(possibleNames));
  
  console.log('Generated ' + uniqueNames.length + ' possible names for', tokenName + ':', uniqueNames);
  return uniqueNames;
}

// Legacy function for backward compatibility
function tokenToFigmaVariableName(tokenName) {
  const possibleNames = generatePossibleFigmaNames(tokenName);
  return possibleNames[0]; // Return the first (most likely) option
}

// Wrapper function specifically for finding referenced variables in aliases
async function findExistingVariableOnly(tokenName, type, collection) {
  console.log('🎯 Looking for existing variable only (no creation): ' + tokenName);
  // Use the same logic as findOrCreateVariable but with clearer naming for alias context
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
    
    if (result.success) successCount++;
    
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
  console.log('💾 Creating backup of current SDS configuration...');
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 0,
    message: 'Reading current SDS variables...'
  });
  
  const variables = await figma.variables.getLocalVariablesAsync();
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  
  console.log('Found', variables.length, 'variables across', collections.length, 'collections');
  
  const backup = {
    metadata: {
      createdAt: new Date().toISOString(),
      version: '1.0',
      source: 'SDS Token Importer Plugin',
      totalVariables: variables.length,
      totalCollections: collections.length
    },
    collections: {},
    variables: {}
  };
  
  // Store collection info
  for (const collection of collections) {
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
  
  figma.ui.postMessage({
    type: 'progress',
    progress: 20,
    message: 'Backing up variables...'
  });
  
  let processedCount = 0;
  const results = [];
  
  // Store all variable values
  for (let i = 0; i < variables.length; i++) {
    const variable = variables[i];
    const progress = 20 + (i / variables.length) * 70;
    
    if (i % 10 === 0) {
      figma.ui.postMessage({
        type: 'progress',
        progress: Math.round(progress),
        message: 'Backing up: ' + variable.name + '...'
      });
    }
    
    try {
      const variableData = {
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
          // Store alias references
          variableData.values[modeId] = {
            type: 'VARIABLE_ALIAS',
            id: value.id
          };
        } else {
          // Store direct values (colors, numbers, strings)
          variableData.values[modeId] = value;
        }
      }
      
      backup.variables[variable.id] = variableData;
      processedCount++;
      
      results.push({
        tokenName: variable.name,
        success: true,
        message: 'Backed up ' + allModes.length + ' mode(s)'
      });
      
    } catch (error) {
      console.error('Error backing up variable', variable.name, ':', error);
      results.push({
        tokenName: variable.name,
        success: false,
        message: 'Error: ' + error.message
      });
    }
  }
  
  // Store backup in Figma's client storage
  figma.ui.postMessage({
    type: 'progress',
    progress: 95,
    message: 'Saving backup...'
  });
  
  try {
    await figma.clientStorage.setAsync('sds-backup', backup);
    console.log('💾 Backup saved successfully');
    
    figma.ui.postMessage({
      type: 'progress',
      progress: 100,
      message: 'Backup complete!'
    });
    
    const message = 'Successfully backed up ' + processedCount + ' SDS variables with all their modes and values.';
    
    figma.ui.postMessage({
      type: 'backup-created',
      message: message,
      results: results.slice(0, 50) // Limit results to prevent UI overflow
    });
    
    figma.notify('Backup created! ' + processedCount + ' variables saved.');
    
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
          currentVariable.setValueForMode(modeId, backupValue);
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
      
    case 'close':
      figma.closePlugin();
      break;
  }
}; 