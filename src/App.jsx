import { agendar, instagram, endereco, mapa, servicos } from './dados.js'
import Carrossel from './components/Carrossel.jsx'

const Botao = ({ href, children, className = 'bg-tinta text-white' }) => (
  <a href={href} target="_blank" rel="noreferrer" className={`inline-block rounded-full px-6 py-3 font-bold hover:opacity-85 ${className}`}>{children}</a>
)
const h2 = 'font-display text-3xl font-bold md:text-4xl'

export default function App() {
  return (
    <div className="bg-white font-corpo text-tinta">
      <header className="sticky top-0 z-10 border-b bg-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-2">
          <a href="#inicio"><img src="/logo.jpeg" alt="PETrucci" className="h-16 w-16" /></a>
          <div className="hidden gap-8 font-bold sm:flex">
            <a href="#servicos">Serviços</a><a href="#transparencia">Como funciona</a><a href="#contato">Onde estamos</a>
          </div>
          <Botao href={agendar}>Agendar</Botao>
        </nav>
      </header>

      <main>
        <section id="inicio" className="bg-sol">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
            <div>
              <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">Especialistas em Spitz Alemão</h1>
              <p className="my-6 max-w-md text-lg">Hotel, creche, banho e tosa para o seu pequeno, com agendamento direto pelo WhatsApp.</p>
              <Botao href={agendar}>Agendar agora</Botao>
            </div>
            {/* A casinha do logo, em destaque */}
            <div className="mx-auto w-full max-w-xs bg-white px-6 pb-6 pt-24 text-center [clip-path:polygon(50%_0,100%_30%,100%_100%,0_100%,0_30%)]">
              <img src="/logo.jpeg" alt="Logo PETrucci com um Spitz Alemão" className="w-full" />
            </div>
          </div>
        </section>

        <Carrossel />
        
        <section id="servicos" className="mx-auto max-w-5xl px-5 py-16">
          <h2 className={h2}>Serviços</h2>
          {servicos.map((s) => (
            <article key={s.nome} className="grid items-center gap-4 border-b py-8 md:grid-cols-[1fr_2fr_auto]">
              <h3 className="font-display text-2xl font-bold">{s.nome}</h3>
              <p className="max-w-md">{s.texto}</p>
              <div><Botao href={s.link} className="bg-sol">{s.botao}</Botao></div>
            </article>
          ))}
        </section>


        <section id="transparencia" className="bg-creme">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className={h2}>Como funciona</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {[['Chame no WhatsApp', 'Conte o nome, o porte e o que seu cão precisa.'],
              ['Combine os detalhes', 'Confirme data, horário, valor e cuidados especiais antes de levar.'],
              ['Leve seu pet', 'Entregue na loja e tire suas dúvidas com a equipe.']].map(([t, d], i) => (
                <li key={t}><span className="grid h-10 w-10 place-items-center rounded-full bg-sol font-display font-bold">{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl">{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-5xl px-5 py-16">
          <h2 className={h2}>Onde estamos</h2>
          <p className="my-4 text-lg">{endereco}</p>
          <div className="flex flex-wrap gap-3">
            <Botao href={mapa}>Ver no mapa</Botao>
            <Botao href={instagram} className="border-2 border-tinta">Ver o Instagram</Botao>
          </div>
        </section>
      </main>

      <footer className="bg-tinta px-5 py-8 text-center text-white">PETrucci: hotel, creche, banho e tosa</footer>
    </div>
  )
}
