import { erroSenhaCurta } from './senha'

/** Erro com texto já em português, pensado para a pessoa ler. Passa direto para a tela. */
export class ErroAmigavel extends Error {}

// Textos que o Supabase e o navegador devolvem em inglês, e como eles aparecem para a pessoa.
// A ordem importa: o primeiro que combinar vence.
const traducoes: Array<[RegExp, string]> = [
  [/networkerror|failed to fetch|load failed|network request failed|fetch resource|retryablefetch/i, 'Sem conexão com a internet. Confira sua rede e tente de novo.'],
  [/invalid login credentials/i, 'E-mail ou senha incorretos.'],
  [/email not confirmed/i, 'Confirme seu e-mail antes de entrar. O link está na sua caixa de entrada.'],
  [/already registered|already been registered|user_already_exists/i, 'Esse e-mail já tem conta. Tente entrar.'],
  [/password should be at least|weak_password|at least \d+ characters/i, erroSenhaCurta],
  [/should be different from the old password|same_password/i, 'A nova senha precisa ser diferente da atual.'],
  [/known to be weak|pwned|compromised/i, 'Essa senha apareceu em vazamentos. Escolha outra.'],
  [/rate limit|only request this after|too many requests/i, 'Muitas tentativas seguidas. Espere um pouco e tente de novo.'],
  [/unable to validate email|invalid format|email_address_invalid|invalid email/i, 'Esse e-mail não parece válido.'],
  [/signups? not allowed|signup_disabled/i, 'Os cadastros estão fechados no momento.'],
  [/session missing|jwt expired|invalid jwt|session_not_found|refresh token/i, 'Sua sessão expirou. Entre de novo.'],
  [/database error saving new user/i, 'Não deu para criar a conta agora. Tente de novo em instantes.'],
]

/**
 * Devolve sempre um texto em português para mostrar na tela.
 * Mensagens conhecidas são traduzidas. As demais viram o texto padrão do lugar onde o erro aconteceu.
 */
export function mensagemDeErro(erro: unknown, padrao: string): string {
  if (erro instanceof ErroAmigavel) return erro.message
  const texto = erro instanceof Error ? erro.message : typeof erro === 'string' ? erro : ''
  const achada = traducoes.find(([padraoDoErro]) => padraoDoErro.test(texto))
  return achada ? achada[1] : padrao
}
