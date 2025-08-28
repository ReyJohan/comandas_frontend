import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/login.css'

export default function Forgot() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!e.target.checkValidity()) return
    // TODO: aquí llamas a tu endpoint real de recuperación
    // await api.auth.requestPasswordReset(email)
    setSent(true)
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
          <section className="login-card" role="dialog" aria-labelledby="forgot-title">
            <div className="login-badge">
              <MailIcon />
            </div>

            <header className="login-header">
              <h1 id="forgot-title">Recuperar Contraseña</h1>
              <p>Ingresa tu correo y te enviaremos un enlace para restablecerla.</p>
            </header>

            {!sent ? (
              <form className="login-form" onSubmit={onSubmit}>
                <label className="login-label" htmlFor="email">Correo del Personal</label>
                <div className="login-input">
                  <span className="login-input-icon" aria-hidden="true"><MailIcon /></span>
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

                <button className="login-btn" type="submit">Enviar Enlace</button>
              </form>
            ) : (
              <div className="login-success" role="status">
                <strong>¡Listo!</strong> Si el correo existe, recibirás un enlace para restablecer tu contraseña.
              </div>
            )}

            <footer className="login-footer">
              <Link to="/" className="login-help">← Volver al inicio de sesión</Link>
            </footer>
          </section>
        </main>
      </div>
    </div>
  )
}

/* icono reutilizado del login */
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
