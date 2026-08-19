import imagemPortfolio from "../assets/ImagemPortifolio.png"
import BotaoLink from "../components/BotaoLink"

function Inicio() {
  return (
    <section
      id="inicio"
      className="relative mx-auto grid min-h-[100svh] max-w-6xl place-items-center gap-10 overflow-hidden px-6 pb-12 pt-28 text-center lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-8 lg:py-24"
    >
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <p className="mb-4 font-mono text-sm uppercase tracking-[0.25em] text-cyan-400">
          Olá, eu sou
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Ismael Hister Oliveira
        </h1>
        <h2 className="mt-5 max-w-2xl text-xl font-medium text-slate-400 sm:text-2xl lg:text-3xl">
          Estudante de Engenharia de Software | Desenvolvedor Full Stack
        </h2>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <BotaoLink texto="Ver projetos" destino="#projetos" destaque />
          <BotaoLink texto="Entrar em contato" destino="#contato" />
        </div>
      </div>

      <div className="relative order-first grid w-full place-items-center lg:order-none">
        <div
          aria-hidden="true"
          className="absolute h-56 w-56 rounded-full bg-violet-600/25 blur-3xl sm:h-80 sm:w-80"
        />
        <img
          className="animate-float relative aspect-square w-56 rounded-full border border-white/10 object-cover shadow-2xl shadow-violet-950/50 sm:w-72 lg:w-full lg:max-w-sm"
          src={imagemPortfolio}
          alt="Foto de Ismael Hister Oliveira"
        />
      </div>
    </section>
  )
}

export default Inicio
