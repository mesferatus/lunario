import { mudarDaqui } from '../lib/aparelho'
import { VERSAO } from '../lib/versao'
import { useState } from 'react'
import { Luma } from '../pecas/Luma'
import { Paisagem } from '../pecas/Ceu'
import { Campo, CampoNumero } from '../pecas/Ui'
import { hoje } from '../lib/datas'
import { esquecerPassos, mudar } from '../lib/estado'
import { useTema } from '../lib/tema'

export function BoasVindas() {
  const t = useTema(), [p, setP] = useState(0), [nome, setN] = useState(''), [c, setC] = useState<{ altura?: number; peso?: number; meta?: number }>({})
  const fim = (guarda: boolean) => { mudarDaqui({ viu: VERSAO }); mudar(x => { x.boasVindas = hoje(); if (nome.trim()) x.config.nome = nome.trim(); if (guarda) { if (c.altura) x.corpo.altura = c.altura < 3 ? c.altura * 100 : c.altura; if (c.meta) x.corpo.meta = c.meta; if (c.peso) x.corpo.pesos = [{ data: hoje(), kg: c.peso }] } }); esquecerPassos() }
  return <main className="boas"><div className="boas-ceu"><Paisagem cena={t.cena} escuro={t.escuro} /><Luma roupa={t.roupa} tamanho={190} cheia={p ? 1 : .55} /></div>
    {p === 0 ? <section><h1>Lunário</h1><p>Oi, eu sou a Luma. Aqui moram os seus dias, os seus estudos e o seu treino. Já deixei tudo arrumado.</p><Campo nome="Como te chamo?"><input value={nome} maxLength={24} onChange={x => setN(x.target.value)} placeholder="Se quiser dizer" /></Campo><button type="button" className="botao cheio" onClick={() => setP(1)}>Começar</button></section>
      : <section><h1>Só para o treino</h1><p>Estes números ficam só neste aparelho. Dá para pular e preencher depois.</p><div className="tres"><Campo nome="Altura"><CampoNumero nome="Altura em cm" sufixo="cm" valor={c.altura} aoMudar={n => setC(x => ({ ...x, altura: n }))} /></Campo><Campo nome="Peso atual"><CampoNumero nome="Peso atual em kg" sufixo="kg" valor={c.peso} aoMudar={n => setC(x => ({ ...x, peso: n }))} /></Campo><Campo nome="Meta"><CampoNumero nome="Meta em kg" sufixo="kg" valor={c.meta} aoMudar={n => setC(x => ({ ...x, meta: n }))} /></Campo></div><button type="button" className="botao cheio" onClick={() => fim(true)}>Guardar e abrir</button><button type="button" className="texto-botao" onClick={() => fim(false)}>Pular</button></section>}</main>
}
