import { useFeriados } from '../hooks/useFeriados'
import { textoDosDias, tomDosDias } from '../utils/dias'
import { anosDesde, diasDesde, diasLetivosDesde } from '../utils/datas'
import { Icone } from './Icone'

export function DiasParado({ data }) {
  const feriados = useFeriados(anosDesde(data))
  const dias = diasDesde(data)
  const letivos = diasLetivosDesde(data, feriados)
  return (
    <span
      className={`dias-parado dias-tom-${tomDosDias(dias)}`}
      title="Dias letivos: sem fins de semana e feriados nacionais (BrasilAPI)"
    >
      <Icone nome="relogio" tamanho={14} />
      {textoDosDias(dias)}
      {dias > 0 && <span className="dias-letivos">· {letivos === 1 ? '1 letivo' : `${letivos} letivos`}</span>}
    </span>
  )
}
