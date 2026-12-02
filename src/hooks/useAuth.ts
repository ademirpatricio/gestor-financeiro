import { useEffect, useState } from 'react'
import { FunctionsHttpError } from '@supabase/supabase-js'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { versaoTermos } from '../pages/legal/controlador'
import { ErroAmigavel } from '../utils/erros'

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  // O banco registra o aceite (com a hora do servidor) a partir de termos_versao.
  // Devolve true se já entrou direto, false se o projeto pede confirmação por e-mail.
  async function signUp(name: string, email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, termos_versao: versaoTermos }, emailRedirectTo: window.location.origin },
    })
    if (error) throw error
    return Boolean(data.session)
  }

  async function updateName(name: string) {
    const { error } = await supabase.auth.updateUser({ data: { name } })
    if (error) throw error
  }

  async function updatePassword(password: string) {
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw error
  }

  // Manda o e-mail de recuperação. O link leva para /redefinir-senha.
  async function sendPasswordReset(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    })
    if (error) throw error
  }

  // Apaga a conta e todos os dados, pelo servidor. Depois sai do app.
  async function deleteAccount() {
    const { error } = await supabase.functions.invoke('excluir-conta', { method: 'POST' })
    if (error) {
      if (error instanceof FunctionsHttpError) {
        const corpo = await error.context.json().catch(() => null)
        throw new ErroAmigavel(corpo?.erro ?? 'Não deu para excluir a conta agora.')
      }
      throw new ErroAmigavel('Não deu para excluir a conta agora.')
    }
    await supabase.auth.signOut({ scope: 'local' })
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  return { session, loading, signIn, signUp, signOut, updateName, updatePassword, sendPasswordReset, deleteAccount }
}
