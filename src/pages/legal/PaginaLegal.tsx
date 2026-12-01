import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { atualizadoEm } from './controlador'

export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-brown_dark">
      <div className="mx-auto w-full max-w-[760px] px-[24px] py-[40px] sm:py-[64px]">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Grana, página inicial">
            <img src="/logo-primary.svg" alt="Grana" className="h-[48px] w-auto" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-[8px] font-medium text-terracotta hover:underline"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Voltar
          </Link>
        </div>
        <h1 className="mt-[40px] text-h2 font-bold text-terracotta">{titulo}</h1>
        <p className="mt-[8px] text-small text-brown">Atualizado em {atualizadoEm}</p>
        <div className="mt-[32px] space-y-[32px]">{children}</div>
        <nav className="mt-[56px] flex gap-[24px] border-t border-brown/20 pt-[24px] text-small">
          <Link to="/privacidade" className="font-medium text-terracotta hover:underline">
            Política de Privacidade
          </Link>
          <Link to="/termos" className="font-medium text-terracotta hover:underline">
            Termos de Uso
          </Link>
        </nav>
      </div>
    </div>
  )
}

export function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-h4 font-bold text-brown_dark">{titulo}</h2>
      <div className="mt-[12px] space-y-[12px] leading-relaxed [&_a]:font-medium [&_a]:text-terracotta [&_a:hover]:underline [&_ul]:list-disc [&_ul]:space-y-[6px] [&_ul]:pl-[24px]">
        {children}
      </div>
    </section>
  )
}
