import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'ghost' | 'outline'
type Size = 'sm' | 'lg' | 'hero'

type Props = {
  variant?: Variant
  size?: Size
  /** No celular, lg e hero ocupam a largura toda. Use false para o botão ter só a largura do texto. */
  fullMobile?: boolean
  /** Classes extras, só para posição e largura (margem, w-full). */
  className?: string
  children: ReactNode
  'aria-label'?: string
} & (
  | { to: string; href?: never; onClick?: never }
  | { href: string; to?: never; onClick?: never }
  | { onClick: () => void; to?: never; href?: never }
)

// Medidas em px. Sem valores do Figma, escolhi estes. Ajuste aqui se o design pedir outros.
const base =
  'inline-flex items-center justify-center gap-[8px] rounded text-body font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust'

const variants: Record<Variant, string> = {
  primary: 'bg-olive text-white hover:brightness-90',
  ghost: 'border border-rust text-white hover:bg-white/10',
  outline: 'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white',
}

const sizes: Record<Size, string> = {
  sm: 'whitespace-nowrap px-[16px] py-[10px] sm:px-[20px]',
  lg: 'px-[28px] py-[14px]',
  hero: 'px-[24px] py-[18px]',
}

/**
 * Botão em forma de link. Com `to` vai para uma página do app.
 * Com `href` abre um endereço de fora em outra aba.
 * Com `onClick` vira um botão que executa uma ação, sem sair da página.
 */
export function Button({
  variant = 'primary',
  size = 'lg',
  fullMobile = true,
  className = '',
  children,
  to,
  href,
  onClick,
  ...rest
}: Props) {
  const largura = fullMobile && size !== 'sm' ? 'w-full sm:w-auto' : ''
  const classes = `${base} ${sizes[size]} ${largura} ${variants[variant]} ${className}`.trim()

  if (onClick !== undefined) {
    return (
      <button type="button" onClick={onClick} className={classes} {...rest}>
        {children}
      </button>
    )
  }

  if (to !== undefined) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
      {children}
    </a>
  )
}
