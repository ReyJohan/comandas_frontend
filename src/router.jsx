import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Login from './pages/login.jsx'
import Home from './pages/home.jsx'
import Forgot from './pages/forgot.jsx'
import ComandaDetalle from './pages/comanda.jsx'
import NuevaComanda from './pages/comanda-nueva.jsx'   
import ComandaAgregarProducto from './pages/comanda-agregar.jsx'

const router = createBrowserRouter([
  { path: '/', element: <Login /> },      // login por defecto
  { path: '/home', element: <Home /> },   // tu home
  { path: '/recuperar', element: <Forgot /> }, // nueva vista
  { path: '/comandas/:id', element: <ComandaDetalle /> },
  { path: '/comandas/nueva', element: <NuevaComanda /> }, 
  { path: '/comandas/:id/agregar', element: <ComandaAgregarProducto /> }, 
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
