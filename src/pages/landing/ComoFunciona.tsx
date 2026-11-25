import { Reveal } from '../../components/Reveal'
import { container } from './estilos'
import { passos } from './conteudo'

// Um tom por cartão: claro, médio e o de destaque, com o texto na cor que lê melhor em cada um.
const estilos = [
  { fundo: 'bg-salmon_light', titulo: 'text-brown_dark', texto: 'text-brown/80', numero: 'text-brown_dark' },
  { fundo: 'bg-salmon/60', titulo: 'text-brown_dark', texto: 'text-brown/80', numero: 'text-brown_dark' },
  { fundo: 'bg-rust', titulo: 'text-white', texto: 'text-white/85', numero: 'text-white' },
]

export function ComoFunciona() {
  return (
    <section aria-labelledby="titulo-passos" className="bg-white pt-10 pb-20">
      <div className={container}>
        <Reveal
          as="h2"
          id="titulo-passos"
          className="mb-8 text-center text-h3 font-bold text-brown_dark"
        >
          São apenas <span className="text-terracotta">três passos</span>, sem termo difícil.
        </Reveal>
        <ol className="grid gap-[16px] lg:grid-cols-3 lg:gap-[24px]">
          {passos.map(({ titulo, texto, foto }, i) => (
            <Reveal
              as="li"
              delay={i * 120}
              key={titulo}
              className={`flex flex-col overflow-hidden rounded-[24px] ${estilos[i].fundo}`}
            >
              {foto && (
                <img
                  src={foto}
                  alt=""
                  width={720}
                  height={360}
                  loading="lazy"
                  className="aspect-[2/1] w-full object-cover"
                />
              )}
              <div className="flex min-h-[220px] flex-1 flex-col p-[28px]">
                <h3 className={`text-h5 font-bold ${estilos[i].titulo}`}>{titulo}</h3>
                <p className={`mt-[8px] max-w-[280px] text-body ${estilos[i].texto}`}>{texto}</p>
                <span
                  aria-hidden="true"
                  className={`mt-auto pt-[32px] text-h1 font-bold leading-none ${estilos[i].numero}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
