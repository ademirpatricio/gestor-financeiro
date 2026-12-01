// Escolha do visitante sobre a análise de uso (Microsoft Clarity).
// O Clarity só é carregado depois de "aceitar". Sem escolha ou com "recusar", nada é enviado.
import { useSyncExternalStore } from 'react'

const CHAVE = 'grana:analise'
const EVENTO = 'grana:consentimento'
const ID_CLARITY = 'z4e0sh70n5'

export type Escolha = 'aceito' | 'recusado' | null

function ler(): Escolha {
  try {
    const valor = localStorage.getItem(CHAVE)
    return valor === 'aceito' || valor === 'recusado' ? valor : null
  } catch {
    return null
  }
}

function carregarClarity() {
  if (document.getElementById('clarity-script')) return
  const w = window as unknown as Record<string, unknown>
  w.clarity =
    w.clarity ||
    function (...args: unknown[]) {
      const f = w.clarity as { q?: unknown[] }
      ;(f.q = f.q || []).push(args)
    }
  const script = document.createElement('script')
  script.id = 'clarity-script'
  script.async = true
  script.src = `https://www.clarity.ms/tag/${ID_CLARITY}`
  document.head.appendChild(script)
}

// Apaga os cookies do Clarity para quem muda de ideia.
function limparClarity() {
  const dominio = location.hostname
  for (const nome of ['_clck', '_clsk', '_cltk', 'CLID', 'ANONCHK', 'MR', 'MUID', 'SM']) {
    document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${dominio}`
    document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${dominio}`
  }
}

/** Liga o Clarity se o visitante já aceitou antes. Chame uma vez ao abrir o site. */
export function iniciarAnalise() {
  if (ler() === 'aceito') carregarClarity()
}

export function escolher(escolha: 'aceito' | 'recusado') {
  const claritySeCarregou = Boolean(document.getElementById('clarity-script'))
  try {
    localStorage.setItem(CHAVE, escolha)
  } catch {
    // Sem armazenamento, a escolha vale só até recarregar. O Clarity não carrega sem "aceito".
  }
  if (escolha === 'aceito') {
    carregarClarity()
  } else if (claritySeCarregou) {
    // O script já rodou nesta página. Limpa os cookies e recarrega para ele sair da memória.
    limparClarity()
    window.dispatchEvent(new Event(EVENTO))
    window.location.reload()
    return
  }
  window.dispatchEvent(new Event(EVENTO))
}

/** Pede para o aviso aparecer de novo, por exemplo pelo link do rodapé. */
export function reabrirAviso() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    // ignora
  }
  window.dispatchEvent(new Event(EVENTO))
}

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO, aoMudar)
  window.addEventListener('storage', aoMudar)
  return () => {
    window.removeEventListener(EVENTO, aoMudar)
    window.removeEventListener('storage', aoMudar)
  }
}

export function useEscolha(): Escolha {
  return useSyncExternalStore(assinar, ler, () => null)
}
