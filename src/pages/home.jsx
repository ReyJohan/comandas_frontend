// src/pages/home.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'     // ⬅️ importa navigate
import ModComandas from '../components/modules/comandas.jsx'
import ModProductos from '../components/modules/productos.jsx'
import ModUsuarios from '../components/modules/usuarios.jsx'
import '../styles/home.css'

export default function Home() {
  const [active, setActive] = useState('comandas')
  const [navOpen, setNavOpen] = useState(false)
  const navigate = useNavigate()                   // ⬅️ instancia

  return (
    <div className={`home-wrap ${navOpen ? 'nav-open' : ''}`}>
      {/* Sidebar */}
      <aside className="side">
        <div className="side-header">
          <button
            className="icon-btn show-on-mobile"
            aria-label="Cerrar menú"
            onClick={() => setNavOpen(false)}
          >
            ✖
          </button>
          <span className="side-title">Panel</span>
        </div>
        <nav className="side-nav">
          <button
            className={`side-item ${active === 'comandas' ? 'active' : ''}`}
            onClick={() => { setActive('comandas'); setNavOpen(false) }}
          >
            <span className="side-icon">🍽</span>
            Comandas
          </button>
          <button
            className={`side-item ${active === 'productos' ? 'active' : ''}`}
            onClick={() => { setActive('productos'); setNavOpen(false) }}
          >
            <span className="side-icon">📦</span>
            Productos
          </button>
          <button
            className={`side-item ${active === 'usuarios' ? 'active' : ''}`}
            onClick={() => { setActive('usuarios'); setNavOpen(false) }}
          >
            <span className="side-icon">👤</span>
            Usuarios
          </button>
        </nav>
      </aside>

      {/* Contenido */}
      <main className="content">
        <header className="content-topbar">
          <button
            className="icon-btn show-on-mobile"
            aria-label="Abrir menú"
            onClick={() => setNavOpen(true)}
          >
            ☰
          </button>
          <h2>{active.charAt(0).toUpperCase() + active.slice(1)}</h2>
        </header>

        {active === 'comandas' && <ModComandas />}
        {active === 'productos' && <ModProductos />}
        {active === 'usuarios' && <ModUsuarios />}
      </main>

      {/* Barra inferior */}
      <footer className="bottom-bar">
        {active === 'comandas' && (
          <button className="add-btn" onClick={() => navigate('/comandas/nueva')}>
            Agregar comanda
          </button>
        )}
        {active === 'productos' && <button className="add-btn">Agregar producto</button>}
        {active === 'usuarios' && <button className="add-btn">Agregar usuario</button>}
      </footer>
    </div>
  )
}
