import { Routes, Route } from 'react-router-dom'
import Layout from './Components/layout/Layout'
import Home from './Pages/Home'
import Productos from './Pages/Productos'
import ProductoDetalle from './Pages/ProductoDetalle'
import Carrito from './Pages/Carrito'
import Login from './Pages/Login'
import Registro from './Pages/Registro'
import Panel from './Pages/Panel'
import RutaProtegida from './Components/RutaProtegida'
import { CarritoProvider } from './Context/CarritoContext'
import { AuthProvider } from './Context/AuthContext'
import RecuperarPassword from './Pages/RecuperarPassword'

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="productos" element={<Productos />} />
            <Route path="producto/:id" element={<ProductoDetalle />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="login" element={<Login />} />
            <Route path="registro" element={<Registro />} />
            <Route path="recuperar" element={<RecuperarPassword />} />
            <Route
              path="panel"
              element={
                <RutaProtegida soloAdmin>
                  <Panel />
                </RutaProtegida>
              }
            />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </CarritoProvider>
    </AuthProvider>
  )
}