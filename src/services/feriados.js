const API = 'https://brasilapi.com.br/api/feriados/v1'
const PREFIXO = 'voltaqui:feriados:'
const pedidos = new Map()

function lerDoNavegador(ano) {
  try {
    const salvo = JSON.parse(localStorage.getItem(PREFIXO + ano))
    return Array.isArray(salvo) ? salvo : null
  } catch {
    return null
  }
}

function salvarNoNavegador(ano, datas) {
  try {
    localStorage.setItem(PREFIXO + ano, JSON.stringify(datas))
  } catch {
    // sem espaço no navegador: segue só com o que está na memória
  }
}

export function feriadosSalvos(anos) {
  const listas = anos.map(lerDoNavegador)
  return listas.every(Boolean) ? listas.flat() : null
}

async function buscarDaApi(ano) {
  const resposta = await fetch(`${API}/${ano}`)
  if (!resposta.ok) throw new Error(`BrasilAPI respondeu ${resposta.status}`)
  const feriados = await resposta.json()
  return feriados.map((feriado) => feriado.date)
}

export function carregarFeriados(ano) {
  const salvo = lerDoNavegador(ano)
  if (salvo) return Promise.resolve(salvo)

  if (!pedidos.has(ano)) {
    const pedido = buscarDaApi(ano)
      .then((datas) => {
        salvarNoNavegador(ano, datas)
        return datas
      })
      .catch(() => {
        pedidos.delete(ano)
        return []
      })
    pedidos.set(ano, pedido)
  }
  return pedidos.get(ano)
}
