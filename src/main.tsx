import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
// Import SDS design tokens and styles
import '../figma-sds/src/reset.css'
import '../figma-sds/src/theme.css'
import '../figma-sds/src/responsive.css'
import '../figma-sds/src/icons.css'
// Import SDS component styles
import '../figma-sds/src/ui/primitives/Button/button.css'
import '../figma-sds/src/ui/primitives/Text/text.css'
import '../figma-sds/src/ui/layout/Flex/flex.css'
import '../figma-sds/src/ui/layout/Section/section.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
) 