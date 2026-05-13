import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import "primereact/resources/themes/lara-light-blue/theme.css"
import "primereact/resources/pricereact.min.css"
import "primeflex/primeflex.css"
import "primeicons/primeicons.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
