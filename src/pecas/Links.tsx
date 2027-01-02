import { ExternalLink } from 'lucide-react'
import { linha, nomeLink, pedacos, Pedacos, type Pedaco } from '../lib/texto'

export interface LinkDe { nome: string; url: string }
const URL_ = /https?:\/\/[^\s)\]]*[^\s)\].,;:]/g
/** "Nome https://site · Outro https://site" vira uma lista; o que não tem link, ou tem mais de um, volta como texto */
export function separarLinks(s: string): { texto: string[]; links: LinkDe[] } {
  const texto: string[] = [], links: LinkDe[] = []
  for (const p of s.split(/ · |\n/)) { const us = p.match(URL_) ?? [], nome = p.replace(URL_, '').replace(/\*\*/g, '').replace(/\(\s*\)/g, '').replace(/\s+/g, ' ').replace(/[\s:,.]+$/, '').trim(); if (us.length === 1 && nome) links.push({ nome, url: us[0] }); else if (p.trim()) texto.push(p.trim()) }
  return { texto, links }
}
/** Links em linhas grandes, fáceis de acertar com o dedo: o nome em cima e o site embaixo. */
export const ListaLinks = ({ itens }: { itens: LinkDe[] }) => itens.length ? <ul className="links">{itens.map((l, i) => <li key={`${l.url}${i}`}><a href={l.url} target="_blank" rel="noopener noreferrer"><span><b>{l.nome[0].toUpperCase() + l.nome.slice(1)}</b><small>{nomeLink(l.url).replace('/…', '')}</small></span><ExternalLink size={17} aria-hidden="true" /></a></li>)}</ul> : null
/** O texto fica corrido e os links dele saem para uma lista logo abaixo. */
export function TextoELinks({ md }: { md: string }) {
  const fica: Pedaco[] = [], links: LinkDe[] = []
  for (const p of pedacos(md)) {
    if (p.t === 'p') { const r = separarLinks(p.s); links.push(...r.links); if (r.texto.length) fica.push({ t: 'p', s: r.texto.join('\n') }) }
    else if (p.t === 'lista' && !p.ordem) { const itens = p.itens.filter(x => { const r = separarLinks(x.s); if (x.sub.length || r.texto.length || !r.links.length) return true; links.push(...r.links); return false }); if (itens.length) fica.push({ ...p, itens }) }
    else fica.push(p)
  }
  return <>{fica.length > 0 && <div className="guias"><Pedacos ps={fica} /></div>}<ListaLinks itens={links} /></>
}
/** quantos links um texto traz, para o resumo de quem está fechado */
export const contaLinks = (s: string) => s.match(URL_)?.length ?? 0
export const Fontes = ({ s }: { s: string }) => { const { texto, links } = separarLinks(s); return <>{texto.length > 0 && <p className="nota-p">{linha(texto.join(' · '))}</p>}<ListaLinks itens={links} /></> }
