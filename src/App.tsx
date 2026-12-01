import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AvisoAnalise } from './components/AvisoAnalise'
import { Admin } from './pages/Admin'
import { ForgotPassword } from './pages/ForgotPassword'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Privacidade } from './pages/legal/Privacidade'
import { Termos } from './pages/legal/Termos'
import { ResetPassword } from './pages/ResetPassword'
import { Signup } from './pages/Signup'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Signup />} />
        <Route path="/esqueci-senha" element={<ForgotPassword />} />
        <Route path="/redefinir-senha" element={<ResetPassword />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/termos" element={<Termos />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <AvisoAnalise />
    </BrowserRouter>
  )
}
