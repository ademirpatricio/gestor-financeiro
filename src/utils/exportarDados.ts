import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { Category, Transaction } from '../types'

const PAGINA = 1000

// O Supabase devolve no máximo 1000 linhas por vez. Busca em páginas até acabar.
async function buscarTudo<T>(tabela: 'transactions' | 'categories'): Promise<T[]> {
  const todos: T[] = []
  for (let inicio = 0; ; inicio += PAGINA) {
    const { data, error } = await supabase
      .from(tabela)
      .select('*')
      .order('created_at', { ascending: true })
      .order('id', { ascending: true })
      .range(inicio, inicio + PAGINA - 1)
    if (error) throw error
    const linhas = (data ?? []) as T[]
    todos.push(...linhas)
    if (linhas.length < PAGINA) break
  }
  return todos
}

function baixar(nome: string, conteudo: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }))
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

const hoje = () => new Date().toISOString().slice(0, 10)

/** Tudo o que o Grana guarda sobre você, em um arquivo JSON. */
export async function baixarDadosJson(user: User) {
  const [categorias, lancamentos, aceites] = await Promise.all([
    buscarTudo<Category>('categories'),
    buscarTudo<Transaction>('transactions'),
    supabase.from('consentimentos').select('tipo, versao, aceito_em').order('aceito_em'),
  ])
  if (aceites.error) throw aceites.error

  const nomeDaCategoria = new Map(categorias.map((c) => [c.id, c.name]))
  const dados = {
    exportado_em: new Date().toISOString(),
    conta: {
      nome: (user.user_metadata?.name as string | undefined) ?? null,
      email: user.email ?? null,
      criada_em: user.created_at,
    },
    aceites: aceites.data,
    categorias: categorias.map(({ name, type, icon, created_at }) => ({ nome: name, tipo: type, icone: icon, criada_em: created_at })),
    lancamentos: lancamentos.map((t) => ({
      data: t.date,
      tipo: t.type,
      valor: t.amount,
      descricao: t.description,
      categoria: t.category_id ? nomeDaCategoria.get(t.category_id) ?? null : null,
      criado_em: t.created_at,
    })),
  }
  baixar(`grana-meus-dados-${hoje()}.json`, JSON.stringify(dados, null, 2), 'application/json')
}

// Protege quem abre o arquivo no Excel: texto que começa com = + - @ vira fórmula.
function celula(valor: string) {
  const seguro = /^[=+\-@\t\r]/.test(valor) ? `'${valor}` : valor
  return `"${seguro.replace(/"/g, '""')}"`
}

/** Seus lançamentos em CSV, para abrir no Excel ou no Google Planilhas. */
export async function baixarLancamentosCsv() {
  const [categorias, lancamentos] = await Promise.all([
    buscarTudo<Category>('categories'),
    buscarTudo<Transaction>('transactions'),
  ])
  const nomeDaCategoria = new Map(categorias.map((c) => [c.id, c.name]))
  const linhas = [
    ['Data', 'Tipo', 'Categoria', 'Descrição', 'Valor'].map(celula).join(';'),
    ...lancamentos.map((t) =>
      [
        t.date,
        t.type === 'income' ? 'Entrada' : 'Saída',
        t.category_id ? nomeDaCategoria.get(t.category_id) ?? '' : '',
        t.description ?? '',
        Number(t.amount).toFixed(2).replace('.', ','),
      ]
        .map(celula)
        .join(';'),
    ),
  ]
  // O BOM no início faz o Excel entender os acentos.
  baixar(`grana-lancamentos-${hoje()}.csv`, `﻿${linhas.join('\r\n')}`, 'text/csv;charset=utf-8')
}
