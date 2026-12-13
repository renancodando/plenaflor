import {loja,produtos} from './catalogo.js'
const dinheiro=n=>'R$ '+n.toLocaleString('pt-BR')
export function vitrine(p,destaque=false){
return `<button class="item" data-id="${p.id}" aria-label="Ver ${p.nome} por ${dinheiro(p.preco)}"><span class="foto" style="--fundo:${p.fundo}"><img width="418" height="418" src="produtos/${p.id}.webp" alt="${p.flores}" loading="${destaque?'eager':'lazy'}"></span><span class="legenda"><strong>${p.nome}</strong><span>${dinheiro(p.preco)}</span><span class="mais" aria-hidden="true">+</span></span></button>`
}
export function iniciar(){
const filtros=document.querySelector('.filtros')
function filtrar(grupo){
filtros.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===grupo))
document.querySelector('.grade').innerHTML=produtos.filter(p=>grupo==='Todos'||p.grupo===grupo).map(p=>vitrine(p)).join('')
}
for(const nome of new Set(['Todos',...produtos.map(p=>p.grupo)])){
const botao=document.createElement('button')
botao.textContent=nome;botao.onclick=()=>filtrar(nome);filtros.append(botao)
}
filtrar('Todos')
}
