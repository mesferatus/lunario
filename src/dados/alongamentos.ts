export interface Alonga { desenho: string; nome: string; seg: number; /** faz um lado e depois o outro */ lados?: true }
export interface Rotina { id: string; nome: string; quando: string; itens: Alonga[] }
const a = (desenho: string, nome: string, seg: number, lados?: true): Alonga => ({ desenho, nome, seg, ...(lados ? { lados } : {}) })
export const ROTINAS: Rotina[] = [
  { id: 'antes', nome: 'Soltar antes do treino', quando: 'Em movimento, sem segurar muito tempo', itens: [a('tornozelo', 'Tornozelo, para cima e para baixo', 20, true), a('crianca', 'De quatro ao calcanhar', 30), a('flexorquadril', 'Frente do quadril', 20, true), a('ponte', 'Ponte de glúteo, devagar', 30), a('abrirpeito', 'Abrir o peito', 20)] },
  { id: 'depois', nome: 'Alongar depois do treino', quando: 'Com o corpo quente, respirando fundo', itens: [a('flexorquadril', 'Frente do quadril', 30, true), a('posteriorchao', 'Atrás da coxa, sentada', 40), a('joelhopeito', 'Joelho ao peito', 30, true), a('quadricepspe', 'Frente da coxa, em pé', 30, true), a('crianca', 'Costas, de joelhos', 40)] },
  { id: 'pes', nome: 'Pés e panturrilhas', quando: 'Ao acordar ou depois de um dia em pé', itens: [a('sola', 'Sola do pé', 30, true), a('tornozelo', 'Tornozelo, para cima e para baixo', 30, true), a('parede', 'Panturrilha na parede', 30, true)] },
  { id: 'estudo', nome: 'Pausa do estudo', quando: 'Na cadeira, entre uma questão e outra', itens: [a('pescoco', 'Pescoço', 30), a('abrirpeito', 'Abrir o peito', 30), a('costascadeira', 'Costas, na cadeira', 30), a('tornozelo', 'Tornozelo, para cima e para baixo', 20, true)] },
  { id: 'dormir', nome: 'Antes de dormir', quando: 'Devagar, com pouca luz', itens: [a('costascadeira', 'Costas, na cadeira', 40), a('crianca', 'Costas, de joelhos', 45), a('joelhopeito', 'Joelho ao peito', 40, true), a('posteriorchao', 'Atrás da coxa, sentada', 40)] },
]
export const TROCA = 6
/** cada lado vira um passo */
export const passosDe = (r: Rotina) => r.itens.flatMap(x => x.lados ? [{ ...x, lado: 'Primeiro lado' }, { ...x, lado: 'Outro lado' }] : [{ ...x, lado: '' }])
export const minutosDaRotina = (r: Rotina) => Math.max(1, Math.round(passosDe(r).reduce((n, x) => n + x.seg + TROCA, 0) / 60))
