// Tamanho mínimo da senha. Vale para cadastro, redefinição e troca de senha.
// O login não confere o tamanho, para quem já tem senha antiga conseguir entrar.
export const SENHA_MINIMA = 8

export const erroSenhaCurta = `A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`
export const dicaSenha = `Mínimo de ${SENHA_MINIMA} caracteres`
