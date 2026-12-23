// Fotos em public/spitz/1.jpg até 6.jpg
const fotos = [1, 2, 3, 4, 5, 6]

export default function Carrossel() {
  return (
    <div className="overflow-hidden bg-white py-6 motion-reduce:overflow-x-auto">
      <style>{`
        @keyframes passar { to { transform: translateX(-50%) } }
        .faixa { animation: passar 30s linear infinite }
        .faixa:hover { animation-play-state: paused }
        @media (prefers-reduced-motion: reduce) { .faixa { animation: none } }
      `}</style>
      {/* lista duplicada para o movimento não ter emenda */}
      <div className="faixa flex w-max">
        {[...fotos, ...fotos].map((n, i) => (
          <div key={i} className="mr-4 grid h-56 w-72 shrink-0 place-items-center overflow-hidden rounded-2xl bg-creme">
            <span className="col-start-1 row-start-1 font-bold">Foto {n}</span>
            <img
              src={`./spitz/${n}.jpg`}
              alt={`Spitz Alemão, foto ${n}`}
              className="col-start-1 row-start-1 h-56 w-72 object-cover"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
        ))}
      </div>
    </div>
  )
}