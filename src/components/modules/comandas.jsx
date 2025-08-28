import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/apiclient.js'

export default function ModComandas() {
  const [comandas, setComandas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        setError(null)

        
        const { data } = await api.get('/comandas/')
        

        if (!mounted) return

        if (Array.isArray(data)) {
          // Para cada comanda, obtener su total -> /comanda-productos/{id}/total-precio
          const withTotales = await Promise.all(
            data.map(async (c, idx) => {
              const id = c?.id
              const url = `/comanda-productos/${id}/total-precio`
             

              try {
                const { data: precioData } = await api.get(url)
                
                // El backend devuelve { "total_precio": number }
                const total = precioData?.total_precio ?? 0
                return { ...c, total }
              } catch (e) {
                
                return { ...c, total: 0 }
              }
            })
          )

          
          setComandas(withTotales)
        } else {
          
          setComandas([])
        }
      } catch (e) {
        
        if (mounted) setError('No fue posible cargar las comandas')
      } finally {
        if (mounted) setLoading(false)
      }
    })()

    return () => {
      mounted = false
    }
  }, [])

  const openDetalle = (id) => navigate(`/comandas/${id}`)

  return (
    <>
      <header className="content-tabs">
        <button className="tab active">Mesa ({comandas.length})</button>
        <button className="tab" disabled>Mostrador (0)</button>
        <button className="tab" disabled>Domicilio (0)</button>
      </header>

      {loading && (
        <section className="cards">
          <div className="order-card" style={{ background: '#e5e7eb', color: '#111' }}>
            Cargando…
          </div>
        </section>
      )}

      {error && !loading && (
        <section className="cards">
          <div className="order-card" style={{ background: '#fee2e2', color: '#991b1b' }}>
            {error}
          </div>
        </section>
      )}

      {!loading && !error && (
        <section className="cards">
          {comandas.length === 0 ? (
            <div className="order-card" style={{ background: '#fff', color: '#111' }}>
              Aún no hay comandas.
            </div>
          ) : (
            comandas.map((c) => (
              <button
                key={c.id}
                className="order-card order-card--btn"
                data-id={c.id}               // id guardado en la card
                onClick={() => openDetalle(c.id)}
                aria-label={`Abrir comanda ${c.nombre}`}
              >
                <div className="order-head">
                  <div>
                    <h3 className="order-title">{c.nombre}</h3>
                    <span hidden>{c.id}</span> {/* id oculto */}
                  </div>
                  <span className="order-topright" title="Ver detalle">
                    <ClockDashedIcon />
                  </span>
                </div>

                <div className="order-body">
                  <p className="muted" style={{ color: 'rgba(255,255,255,.95)' }}>
                    {c.descripcion}
                  </p>
                </div>

                <footer className="order-foot">
                  <strong>Total: {formatMoney(c.total)}</strong>
                </footer>
              </button>
            ))
          )}
        </section>
      )}
    </>
  )
}

function formatMoney(v) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(v || 0)
}

/* Icono */
function ClockDashedIcon(){
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 3"/>
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  )
}
