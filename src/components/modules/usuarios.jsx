import React from 'react'

export default function ModUsuarios() {
  return (
    <>
      <header className="content-tabs">
        <button className="tab active">Usuarios (0)</button>
      </header>

      <section className="cards">
        <div className="order-card" style={{background:'#22c55e'}}>
          <div className="order-head"><h3 className="order-title">Usuarios</h3></div>
          <p className="muted" style={{color:'#111'}}>Aquí va la administración de usuarios.</p>
        </div>
      </section>
    </>
  )
}
