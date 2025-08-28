import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/apiclient.js'
import '../styles/login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!e.target.checkValidity()) return

    setError(null)
    setLoading(true)
    try {
      // ⚠️ Tu API espera { "correo": "...", "contraseña": "..." }
      const { data } = await api.post('/auth/login', {
        correo: email,
        // para la clave con ñ, manténla entre comillas:
        ['contraseña']: pwd
      })

      // Ejemplo de respuesta (según tu captura):
      // { "mensaje": "Inicio de sesión exitoso", "token": "<jwt>" }
      if (data?.token) localStorage.setItem('token', data.token)

      navigate('/home')
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.detail ||
        err?.message ||
        'No fue posible iniciar sesión'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-bg">
        <div className="login-decos" aria-hidden="true">
          <span className="d d1"></span>
          <span className="d d2"></span>
          <span className="d d3"></span>
          <span className="d d4"></span>
        </div>

        <main className="login-wrapper">
          <section className="login-card" role="dialog" aria-labelledby="login-title">
            <div className="login-badge">
              <ChefIcon />
            </div>

            <header className="login-header">
              <h1 id="login-title">Bienvenido de Vuelta</h1>
              <p>Inicia sesión para gestionar comandas y reservaciones</p>
            </header>

            <form className="login-form" onSubmit={onSubmit}>
              <label className="login-label" htmlFor="email">Correo del Personal</label>
              <div className="login-input">
                <span className="login-input-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <input
                  id="email"
                  type="email"
                  placeholder="tu-email@restaurante.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label className="login-label" htmlFor="pwd">Contraseña</label>
              <div className="login-input">
                <span className="login-input-icon" aria-hidden="true">
                  <LockIcon />
                </span>
                <input
                  id="pwd"
                  type={showPwd ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="login-eye"
                  aria-label={showPwd ? 'ocultar contraseña' : 'mostrar contraseña'}
                  onClick={() => setShowPwd(s => !s)}
                >
                  {showPwd ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>

              {error && <div className="login-error" role="alert">{error}</div>}

              <button className="login-btn" type="submit" disabled={loading}>
                {loading ? 'Ingresando…' : 'Iniciar Sesión'}
              </button>
            </form>

            <footer className="login-footer">
              <Link to="/recuperar" className="login-help">¿Necesitas ayuda para iniciar sesión?</Link>
            </footer>
          </section>
        </main>
      </div>
    </div>
  )
}

/* ==== iconos ==== */
function ChefIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 10h10v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7Z" stroke="white" strokeWidth="1.6" />
      <path d="M5 9a4 4 0 0 1 3-3.87A5 5 0 0 1 12 3a5 5 0 0 1 4 2.13A4 4 0 0 1 19 9" stroke="white" strokeWidth="1.6" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10V8a4 4 0 1 1 8 0v2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.6"/>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  )
}
function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  )
}
