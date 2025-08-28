// src/pages/comanda-nueva.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/apiclient.js'
import '../styles/form-comanda.css'

export default function NuevaComanda() {
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const onSubmit = async (e) => {
  e.preventDefault()
  setError(null)

  if (!e.target.checkValidity()) {
    e.target.reportValidity() // muestra el mensaje nativo "Rellene este campo."
    return
  }

  try {
    setSubmitting(true)
    const payload = { nombre: nombre.trim(), descripcion: descripcion.trim() }
    const { data } = await api.post('/comandas/', payload)
    console.log('[nueva comanda] creada =>', data)
    navigate('/home')
  } catch (e) {
    console.error('[nueva comanda] error', e)
    setError('No fue posible crear la comanda')
  } finally {
    setSubmitting(false)
  }
}


  return (
    <div className="f-wrap">
      <header className="f-header">
        <button className="f-back" onClick={() => navigate(-1)}>← Volver</button>
        <div className="f-head-text">
          <h1>Nueva Comanda</h1>
          <p>Completa los datos para crear una comanda</p>
        </div>
      </header>

      <main className="f-container">
        <form className="f-card" onSubmit={onSubmit} noValidate>
          {/* Nombre obligatorio */}
          <div className="f-group">
            <label htmlFor="nombre" className="f-label">Nombre *</label>
            <input
              id="nombre"
              type="text"
              className="f-input"
              placeholder="Ej: Mesa 1 - Pareja"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required   // 🔸 HTML5 valida este campo
            />
          </div>

          {/* Descripción opcional */}
          <div className="f-group">
            <label htmlFor="descripcion" className="f-label">Descripción (opcional)</label>
            <textarea
              id="descripcion"
              className="f-input f-textarea"
              placeholder="Ej: Entrada y bebida"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={4}
            />
          </div>

          {error && <div className="f-error" role="alert">{error}</div>}

          <div className="f-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => navigate(-1)}
              disabled={submitting}
            >
              Cancelar
            </button>

            <button className="btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Creando…' : 'Crear comanda'}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
