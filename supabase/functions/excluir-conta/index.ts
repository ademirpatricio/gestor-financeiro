// Exclui a conta de quem está logado: apaga o usuário (lançamentos, categorias e aceites saem em cascata)
// e remove o contato no Resend. Só aceita o próprio usuário, identificado pelo token de login.
import { createClient } from 'npm:@supabase/supabase-js@2'

const ORIGENS_PERMITIDAS = ['https://grana.malabares.com.br', 'http://localhost:5173']

function cabecalhos(req: Request) {
  const origem = req.headers.get('origin') ?? ''
  return {
    'Access-Control-Allow-Origin': ORIGENS_PERMITIDAS.includes(origem) ? origem : ORIGENS_PERMITIDAS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
    'Content-Type': 'application/json',
  }
}

function resposta(req: Request, corpo: unknown, status = 200) {
  return new Response(JSON.stringify(corpo), { status, headers: cabecalhos(req) })
}

async function removerContatoResend(email: string): Promise<'removido' | 'ausente' | 'pulado' | 'falhou'> {
  const chave = Deno.env.get('RESEND_API_KEY')
  if (!chave) return 'pulado'
  try {
    const r = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${chave}` },
    })
    if (r.ok) return 'removido'
    if (r.status === 404) return 'ausente'
    console.error('Resend recusou a remoção do contato. Status:', r.status)
    return 'falhou'
  } catch {
    console.error('Não foi possível falar com o Resend.')
    return 'falhou'
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cabecalhos(req) })
  if (req.method !== 'POST') return resposta(req, { erro: 'Método não permitido.' }, 405)

  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '')
  if (!token) return resposta(req, { erro: 'Não autorizado.' }, 401)

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await admin.auth.getUser(token)
  if (error || !data.user) return resposta(req, { erro: 'Não autorizado.' }, 401)

  const { id, email } = data.user

  const { error: erroExclusao } = await admin.auth.admin.deleteUser(id)
  if (erroExclusao) {
    console.error('Falha ao excluir usuário.')
    return resposta(req, { erro: 'Não deu para excluir a conta agora. Tente de novo em instantes.' }, 500)
  }

  const resend = email ? await removerContatoResend(email) : 'pulado'
  return resposta(req, { ok: true, resend })
})
