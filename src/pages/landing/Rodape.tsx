import { container } from './estilos'

export function Rodape() {
  return (
    <footer className={`${container} py-[32px] text-center text-small text-salmon_light`}>
      <p>©{new Date().getFullYear()} Grana • Sua vida financeira mais simples.</p>
      <p className="mt-[8px]">
        Criado com muito{' '}
        <span role="img" aria-label="amor">
          🧡
        </span>{' '}
        por{' '}
        <a
          className="font-bold text-salmon hover:underline"
          href="https://ademirpatricio.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ademir Patrício
        </a>{' '}
        /{' '}
        <a
          className="font-bold text-salmon hover:underline"
          href="https://malabares.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Malabares MKT & TEC
        </a>
      </p>
    </footer>
  )
}
