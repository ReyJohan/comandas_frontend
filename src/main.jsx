import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.jsx'

// importa tus estilos globales
// si usas el index.css del template:
import './index.css'
// o si moviste todo a styles, usa esta en su lugar:
// import './styles/global.css'

// registro del service worker (vite-plugin-pwa)
import { registerSW } from 'virtual:pwa-register'
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    if (confirm('Hay una actualización disponible. ¿Actualizar ahora?')) {
      updateSW(true)
    }
  },
  onOfflineReady() {
    console.log('La app está lista para usarse offline')
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
