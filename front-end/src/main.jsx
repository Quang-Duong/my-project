import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'primereact/resources/themes/lara-light-indigo/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import './style.css'
import App from './App.jsx'
import AuthProvider from './contexts/AuthProvider'
import CartCountProvider from './contexts/CartCountProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartCountProvider>
        <App />
      </CartCountProvider>
    </AuthProvider>
  </StrictMode>,
)
