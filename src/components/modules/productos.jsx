import React from 'react'

export default function ModProductos() {
  return (
    <>
      <header className="content-tabs">
        <button className="tab active">Listado (0)</button>
      </header>

      <section className="cards">
        <div className="order-card" style={{background:'#ffa645'}}>
          <div className="order-head"><h3 className="order-title">Productos</h3></div>
          <p className="muted" style={{color:'#111'}}>Aquí va el listado/gestión de productos.</p>
        </div>
      </section>
    </>
  )
}
