import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/apiclient.js'
import '../styles/add-product.css'

/* ===== helpers ===== */
function toNumber(v) {
  if (v == null) return 0
  const n = typeof v === 'string' ? Number(v.replace(/[^\d.-]/g, '')) : Number(v)
  return Number.isFinite(n) ? n : 0
}
function formatMoney(v){
  return new Intl.NumberFormat('es-CO',{
    style:'currency',
    currency:'COP',
    maximumFractionDigits:0
  }).format(v||0)
}

export default function ComandaAgregarProducto() {
  const { id } = useParams()        // id de la comanda
  const navigate = useNavigate()

  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)

  const [productos, setProductos] = useState([])  // [{id, nombre, precio:number, categoria_id}]
  const [categorias, setCategorias] = useState([]) // [{id, nombre}]

  const [query, setQuery]         = useState('')
  const [catId, setCatId]         = useState('')  // '' = todas

  const [selected, setSelected]   = useState(null) // producto elegido
  const [qty, setQty]             = useState(1)
  const [submitting, setSubmitting] = useState(false)

  /* Carga inicial: productos + categorías */
  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true); setError(null)

        // 🔧 Ajusta si tus rutas son distintas
        const [prodsRes, catsRes] = await Promise.all([
          api.get('/productos/'),
          api.get('/categorias/')
        ])
        if (!mounted) return

        // Normaliza productos: precio(string) -> number y usa categoria_id plano
        const productosNorm = (Array.isArray(prodsRes.data) ? prodsRes.data : []).map(p => ({
          id: p.id,
          nombre: p.nombre,
          precio: toNumber(p.precio),
          categoria_id: p.categoria_id
        }))

        setProductos(productosNorm)
        setCategorias(Array.isArray(catsRes.data) ? catsRes.data : [])
      } catch (e) {
        console.error('[agregar] error cargando listas', e)
        if (mounted) setError('No fue posible cargar los productos/categorías')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  /* Filtro combinado: categoría + texto */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return productos.filter(p => {
      const passCat  = !catId || String(p.categoria_id) === String(catId)
      const passText = !q || (p.nombre || '').toLowerCase().includes(q)
      return passCat && passText
    })
  }, [productos, query, catId])

  const unitPrice = selected?.precio ?? 0
  const total = unitPrice * qty

  const inc = () => setQty(q => Math.min(999, (q || 1) + 1))
  const dec = () => setQty(q => Math.max(1, (q || 1) - 1))

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!selected) {
      setError('Selecciona un producto')
      return
    }
    if (!qty || qty < 1) {
      setError('La cantidad debe ser al menos 1')
      return
    }

    try {
      setSubmitting(true)
      // 🔧 Ajusta si tu backend usa otra ruta/payload
      // Suponemos: POST /comanda-productos/  { comanda_id, producto_id, cantidad }
      const payload = {
        comanda_id: Number(id),
        producto_id: selected.id,
        cantidad: qty,
      }
      const { data } = await api.post('/comanda-productos/', payload)
      console.log('[agregar] creado =>', data)
      navigate(`/comandas/${id}`)
    } catch (e) {
      console.error('[agregar] error POST', e)
      setError('No fue posible agregar el producto a la comanda')
    } finally {
      setSubmitting(false)
    }
  }

  /* ===== UI ===== */
  if (loading) {
    return (
      <div className="ap-wrap">
        <header className="ap-header">
          <button className="ap-back" onClick={() => navigate(-1)}>← Volver</button>
          <div className="ap-head-text">
            <h1>Agregar producto</h1>
            <p>Mesa {id}</p>
          </div>
        </header>

        <main className="ap-container">
          <div className="ap-card ap-skel">Cargando…</div>
        </main>
      </div>
    )
  }

  if (error && productos.length === 0) {
    return (
      <div className="ap-wrap">
        <header className="ap-header">
          <button className="ap-back" onClick={() => navigate(-1)}>← Volver</button>
          <div className="ap-head-text">
            <h1>Agregar producto</h1>
            <p>Mesa {id}</p>
          </div>
        </header>

        <main className="ap-container">
          <div className="ap-card ap-error">{error}</div>
        </main>
      </div>
    )
  }

  return (
    <div className="ap-wrap">
      {/* Header */}
      <header className="ap-header">
        <button className="ap-back" onClick={() => navigate(-1)}>← Volver</button>
        <div className="ap-head-text">
          <h1>Agregar producto</h1>
          <p>Mesa {id}</p>
        </div>
      </header>

      {/* Formulario */}
      <main className="ap-container">
        <form className="ap-grid" onSubmit={onSubmit} noValidate>
          {/* Buscador + select categoría + lista */}
          <section className="ap-card ap-products">
            <div className="ap-toolbar">
              <div className="ap-search">
                <input
                  type="search"
                  className="ap-input"
                  placeholder="Buscar producto…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Buscar producto por nombre"
                />
              </div>

              <div className="ap-filter">
                <label className="ap-select-wrap" aria-label="Filtrar por categoría">
                  <select
                    className="ap-select"
                    value={catId}
                    onChange={(e) => setCatId(e.target.value)}
                  >
                    <option value="">Todas las categorías</option>
                    {categorias.map(c => (
                      <option key={c.id} value={c.id}>{c.nombre}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <ul className="ap-list">
              {filtered.length === 0 && (
                <li className="ap-empty">No hay productos que coincidan.</li>
              )}

              {filtered.map((p) => {
                const active = selected?.id === p.id
                return (
                  <li
                    key={p.id}
                    className={`ap-item ${active ? 'active' : ''}`}
                    onClick={() => setSelected(p)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && setSelected(p)}
                    aria-label={`Seleccionar ${p.nombre}`}
                  >
                    <div className="ap-item_main">
                      <div className="ap-dot" aria-hidden="true" />
                      <div className="ap-title">
                        <span className="ap-name">{p.nombre}</span>
                      </div>
                    </div>
                    <div className="ap-price">{formatMoney(p.precio)}</div>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Panel de detalle / cantidad / total */}
          <aside className="ap-card ap-editor">
            {!selected ? (
              <div className="ap-empty" style={{ textAlign: 'center' }}>
                Selecciona un producto de la lista
              </div>
            ) : (
              <>
                <div className="ap-selected">
                  <div className="ap-dot" aria-hidden="true" />
                  <div className="ap-selected_info">
                    <div className="ap-selected_name">{selected.nombre}</div>
                    <div className="ap-selected_unit">Unitario: {formatMoney(unitPrice)}</div>
                  </div>
                </div>

                <div className="ap-qty">
                  <span className="ap-qty_label">Cantidad</span>
                  <div className="ap-qty_ctrl">
                    <button type="button" onClick={dec} className="ap-qty_btn" aria-label="Disminuir">−</button>
                    <input
                      className="ap-qty_input"
                      value={qty}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '')
                        setQty(Math.max(1, Math.min(999, Number(v || 1))))
                      }}
                      inputMode="numeric"
                      aria-label="Cantidad"
                    />
                    <button type="button" onClick={inc} className="ap-qty_btn" aria-label="Aumentar">+</button>
                  </div>
                </div>

                <div className="ap-totalbox">
                  <div className="ap-total_label">Total</div>
                  <div className="ap-total_value">{formatMoney(total)}</div>
                </div>
              </>
            )}

            {error && <div className="ap-msg ap-msg--error">{error}</div>}

            <div className="ap-actions">
              <button type="button" className="btn-ghost" onClick={() => navigate(-1)} disabled={submitting}>
                Cancelar
              </button>
              <button
                className="btn-primary"
                type="submit"
                disabled={!selected || submitting}
              >
                {submitting ? 'Agregando…' : 'Agregar a comanda'}
              </button>
            </div>
          </aside>
        </form>
      </main>
    </div>
  )
}
