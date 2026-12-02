// Manda o e-mail de boas-vindas (template do Resend) e registra o contato na lista.
// Quem chama é um gatilho do banco, logo depois que a conta nasce confirmada.
// Esta função é pública de propósito, então ela mesma se protege:
//  - só aceita um user_id, e o e-mail vai sempre para o dono dessa conta, nunca para um endereço enviado de fora;
//  - só vale para contas criadas há poucos minutos;
//  - só envia uma vez por pessoa (tabela emails_enviados).
import { createClient } from 'npm:@supabase/supabase-js@2'

const REMETENTE = 'Grana <suporte@malabares.com.br>'
const TEMPLATE = 'grana-boas-vindas' // alias do template no Resend
const ASSUNTO_PADRAO = 'Que bom ter você no Grana!' // só usado se o template não tiver assunto
const NOME_DA_LISTA = 'Grana / Base de usuários'
const JANELA_MINUTOS = 15
const TIPO = 'boas_vindas'

const json = (corpo: unknown, status = 200) =>
  new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } })

const resend = (caminho: string, init: RequestInit & { headers?: Record<string, string> } = {}) =>
  fetch(`https://api.resend.com${caminho}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  })

async function enviarEmail(userId: string, email: string): Promise<boolean> {
  const corpo = { from: REMETENTE, to: [email], template: { id: TEMPLATE } }
  const headers = { 'Idempotency-Key': `boas-vindas-${userId}` }

  let r = await resend('/emails', { method: 'POST', headers, body: JSON.stringify(corpo) })
  // Se o template não trouxer assunto, o Resend recusa. Tenta de novo com o assunto padrão.
  if (r.status === 422) {
    r = await resend('/emails', { method: 'POST', headers, body: JSON.stringify({ ...corpo, subject: ASSUNTO_PADRAO }) })
  }
  if (!r.ok) console.error('Resend recusou o envio. Status:', r.status)
  return r.ok
}

async function adicionarContato(email: string, nome: string) {
  try {
    const lista = await resend('/segments')
    const dados = lista.ok ? await lista.json() : null
    const segmento = (dados?.data ?? []).find((s: { id: string; name: string }) => s.name === NOME_DA_LISTA)
    const r = await resend('/contacts', {
      method: 'POST',
      body: JSON.stringify({
        email,
        first_name: nome,
        unsubscribed: false,
        ...(segmento ? { segments: [{ id: segmento.id }] } : {}),
      }),
    })
    if (!r.ok && r.status !== 409) console.error('Resend recusou o contato. Status:', r.status)
  } catch {
    console.error('Não foi possível registrar o contato no Resend.')
  }
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ erro: 'Método não permitido.' }, 405)

  const { user_id: userId } = await req.json().catch(() => ({}))
  if (typeof userId !== 'string' || !/^[0-9a-f-]{36}$/i.test(userId)) return json({ erro: 'Pedido inválido.' }, 400)

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await admin.auth.admin.getUserById(userId)
  const usuario = data?.user
  if (error || !usuario) return json({ erro: 'Usuário não encontrado.' }, 404)

  const idadeMin = (Date.now() - new Date(usuario.created_at).getTime()) / 60000
  if (idadeMin > JANELA_MINUTOS) return json({ pulado: 'conta antiga' })
  if (!usuario.email || !usuario.email_confirmed_at) return json({ pulado: 'e-mail não confirmado' })

  // Reserva o envio. Se já existe, a pessoa já recebeu.
  const { error: erroReserva } = await admin.from('emails_enviados').insert({ user_id: userId, tipo: TIPO })
  if (erroReserva) {
    if (erroReserva.code === '23505') return json({ pulado: 'já enviado' })
    console.error('Falha ao reservar o envio.')
    return json({ erro: 'Falha interna.' }, 500)
  }

  if (!(await enviarEmail(userId, usuario.email))) {
    await admin.from('emails_enviados').delete().eq('user_id', userId).eq('tipo', TIPO) // libera nova tentativa
    return json({ erro: 'Não deu para enviar agora.' }, 502)
  }

  const nome = String(usuario.user_metadata?.name ?? '').trim().split(/\s+/)[0] ?? ''
  await adicionarContato(usuario.email, nome)
  return json({ ok: true })
})
