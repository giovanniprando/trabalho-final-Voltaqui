import { useEffect, useState } from 'react'
import { carregarFeriados, feriadosSalvos } from '../services/feriados'

export function useFeriados(anos) {
  const chave = anos.join(',')
  const [feriados, setFeriados] = useState(() => feriadosSalvos(anos) ?? [])

  useEffect(() => {
    let ativo = true
    const lista = chave.split(',').map(Number)
    Promise.all(lista.map(carregarFeriados)).then((resultados) => {
      if (ativo) setFeriados(resultados.flat())
    })
    return () => {
      ativo = false
    }
  }, [chave])

  return feriados
}
