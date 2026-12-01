import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-olive border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!session) return <Navigate to="/login" replace />

  // Esconde todo o conteúdo do app nas gravações do Microsoft Clarity (valores, descrições e nomes).
  // "contents" faz a div não criar caixa, então o layout não muda.
  return (
    <div data-clarity-mask="true" className="contents">
      {children}
    </div>
  )
}
