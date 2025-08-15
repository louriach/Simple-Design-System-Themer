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
import '../figma-sds/src/ui/primitives/Input/input.css'
import '../figma-sds/src/ui/primitives/Textarea/textarea.css'
import '../figma-sds/src/ui/primitives/Notification/notification.css'
import '../figma-sds/src/ui/primitives/Tag/tag.css'
import '../figma-sds/src/ui/primitives/Avatar/avatar.css'
import '../figma-sds/src/ui/primitives/Link/link.css'
import '../figma-sds/src/ui/primitives/Select/select.css'
import '../figma-sds/src/ui/primitives/Switch/switch.css'
import '../figma-sds/src/ui/primitives/Checkbox/checkbox.css'
import '../figma-sds/src/ui/primitives/Radio/radio.css'
import '../figma-sds/src/ui/layout/Flex/flex.css'
import '../figma-sds/src/ui/layout/Section/section.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
) 