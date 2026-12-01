import { Link } from 'react-router-dom'
import { Button } from './Button'
import { escolher, useEscolha } from '../lib/consentimento'

// Aviso fixo no rodapé da tela. Aceitar e recusar têm o mesmo peso visual, de propósito.
export function AvisoAnalise() {
  const escolha = useEscolha()
  if (escolha !== null) return null

  return (
    <section
      aria-label="Privacidade e análise de uso"
      className="fixed inset-x-[16px] bottom-[16px] z-50 mx-auto max-w-[720px] rounded-lg border border-brown/10 bg-white p-[20px] text-brown_dark shadow-lg"
    >
      <p className="leading-relaxed">
        Usamos o Microsoft Clarity para entender como o site é usado e melhorá-lo. Ele registra
        cliques e rolagem, sem mostrar o conteúdo do seu painel. Só liga se você aceitar. Saiba
        mais na{' '}
        <Link to="/privacidade" className="font-medium text-terracotta underline">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-[16px] flex flex-col gap-[12px] sm:flex-row sm:justify-end">
        <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={() => escolher('recusado')}>
          Recusar
        </Button>
        <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={() => escolher('aceito')}>
          Aceitar
        </Button>
      </div>
    </section>
  )
}
