// Edite aqui os dados da loja
const zap = (msg) => `https://api.whatsapp.com/send?phone=5522998295945&text=${encodeURIComponent(msg)}`
const oi = 'Olá, vim do site e gostaria de conhecer melhor os serviços de '
export const agendar = zap('Olá, vim do site e quero agendar um horário!')
export const instagram = 'https://www.instagram.com/pet_trucci/'
export const endereco = 'R. Rodrigues Peixoto, 30 - Parque Tamandaré / Campos dos Goytacazes - RJ, 28035-060'
export const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('PETrucci ' + endereco)
export const servicos = [
  { nome: 'Hospedagem', texto: 'Para cães de pequeno porte que precisam de um lugar para ficar enquanto a família viaja.', botao: 'Consultar hospedagem', link: zap(oi + 'hospedagem!') },
  { nome: 'Creche', texto: 'Day care e day use: seu cão passa o dia com a gente e volta para casa depois.', botao: 'Consultar creche', link: zap(oi + 'creche!') },
  { nome: 'Banho e tosa', texto: 'Banho e tosa premium na unidade Rodrigues Peixoto.', botao: 'Agendar banho e tosa', link: zap(oi + 'banho e tosa da unidade Rodrigues Peixoto!') },
]
