import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/apiclient.js'
import '../styles/comanda.css'

export default function ComandaDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [items, setItems]       = useState([])
  const [viewMode, setViewMode] = useState('orden') // 'orden' | 'totales'

  // --- normalizador unificado
  function normalizeRow(row, idx, mode) {
    if (mode === 'orden') {
      const nombre   = row?.producto?.nombre ?? 'Producto'
      const cantidad = row?.cantidad ?? 1
      const unit     = row?.producto?.precio ?? 0
      return {
        id: row?.id ?? `${nombre}-${idx}`,
        nombre,
        cantidad,
        precio: unit,                    // mostrar unitario en la pill
        subtotal: unit * cantidad,       // útil para cálculos
      }
    }

    // mode === 'totales'
    const nombre =
      row?.nombre ??
      row?.producto?.nombre ??
      row?.producto_nombre ??
      `Producto ${idx + 1}`

    const cantidad =
      row?.cantidad_total ??
      row?.cantidad ??
      row?.total_cantidad ??
      row?.total ??
      1

    const unit =
      row?.precio ??
      row?.producto?.precio ??
      row?.precio_unit ??
      null

    const total =
      row?.precio_total ??
      row?.total_precio ??
      (unit != null ? unit * cantidad : 0)

    return {
      id: row?.id ?? `${nombre}-${idx}`,
      nombre,
      cantidad,
      precio: total,                    // en totales mostramos el total en la pill
      subtotal: total
    }
  }

  useEffect(() => {
    const ac = new AbortController()

    ;(async () => {
      try {
        setLoading(true)
        setError(null)

        const url =
          viewMode === 'orden'
            ? `/comanda-productos/${id}`
            : `/comanda-productos/${id}/totales`

        const { data } = await api.get(url, { signal: ac.signal })
        const arr = Array.isArray(data) ? data : []

        const normalized = arr.map((row, idx) => normalizeRow(row, idx, viewMode))
        setItems(normalized)
      } catch (e) {
        if (ac.signal.aborted) return
        console.error('[detalle] error GET', e)
        setError('No fue posible cargar los productos de la comanda')
      } finally {
        if (!ac.signal.aborted) setLoading(false)
      }
    })()

    return () => ac.abort()
  }, [id, viewMode])

  const total = useMemo(() => {
    // en orden: sumamos unitario*cantidad; en totales: ya viene subtotal
    return items.reduce((acc, it) => {
      if (viewMode === 'orden') return acc + (it.precio || 0) * (it.cantidad || 1)
      return acc + (it.subtotal || 0)
    }, 0)
  }, [items, viewMode])

  const onAddProduct = () => {
    navigate(`/comandas/${id}/agregar`) // o abre tu modal
  }

  if (loading) {
    return (
      <div className="c-container">
        <div className="c-card c-skel">Cargando…</div>
      </div>
    )
  }
  if (error) {
    return (
      <div className="c-container">
        <div className="c-card c-error">
          {error}
          <div style={{ marginTop: 10 }}>
            <button className="c-back" onClick={() => setViewMode(v => v)}>Reintentar</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="c-wrap">
      <header className="c-header">
        <button className="c-back" onClick={() => navigate(-1)}>← Volver</button>

        <div className="c-head-text">
          <h1>Mesa {id}</h1>
          <p>Productos de la comanda</p>
        </div>

        <div className="c-spacer" />

        <div className="c-header-right">
          <label className="c-select-label">
            <span className="sr-only">Modo de vista</span>
            <select
              className="c-select"
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
            >
              <option value="orden">Orden de productos</option>
              <option value="totales">Productos totales</option>
            </select>
          </label>
        </div>
      </header>

      <main className="c-container c-container--withpaybar">
        {items.length === 0 ? (
          <div className="c-card c-empty">No hay productos en esta comanda.</div>
        ) : (
          <ul className="c-list">
            {items.map((it) => (
              <li key={it.id} className="c-item">
                <div className="c-item_main">
                  <div className="c-dot" aria-hidden="true" />
                  <div className="c-title">
                    <span className="c-name">{it.nombre}</span>
                    <span className="c-qty">x{it.cantidad}</span>
                  </div>
                </div>

                <div className="c-price">
                  {formatMoney(it.precio)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <div className="c-paybar">
        <div className="c-payinfo">
          <div className="c-paylabel">Total</div>
          <div className="c-paytotal">{formatMoney(total)}</div>
        </div>
        <button className="c-fab" onClick={onAddProduct} aria-label="Agregar producto">+</button>
      </div>
    </div>
  )
}

function formatMoney(v){
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(v || 0)
}
