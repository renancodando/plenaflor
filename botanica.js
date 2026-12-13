// RNCWEB • desenho botânico em coordenadas locais, com variação reproduzível
const {sin,cos,PI,pow}=Math, volta=PI*2
export function pincel(c,semente=154) {
 const sorte=()=>((semente=Math.imul(semente,1664525)+1013904223>>>0)/4294967296)
 function local(x,y,angulo,sx,sy,pintar){
 c.save();c.translate(x,y);c.rotate(angulo);c.scale(sx,sy);pintar();c.restore()
 }
 function degradar(g,cores){cores.forEach((cor,i)=>g.addColorStop(i/(cores.length-1),cor));return g}
 const linear=(x,y,a,b,...cores)=>degradar(c.createLinearGradient(x,y,a,b),cores)
 const radial=(x,y,r,...cores)=>degradar(c.createRadialGradient(x,y,0,x,y,r),cores)
 function curva(d,cor,largura=0){
  const caminho=new Path2D(d)
  if(largura){c.strokeStyle=cor;c.lineWidth=largura;c.stroke(caminho)}
  else{c.fillStyle=cor;c.fill(caminho)}
  return caminho
 }
 function ponto(x,y,r,cor,altura=r,a=0){c.fillStyle=cor;c.beginPath();c.ellipse(x,y,r,altura,a,0,volta);c.fill()}
 function haste(d,r=10){
 for (const [k,cor] of [[1,'#392110'],[.91,'#68601d'],[.68,'#8d8526'],[.5,'#454610'],[.2,'#6e681e']])curva(d,cor,r*k)
 c.save();c.translate(-r*.27,0);curva(d,'#fff8af99',r*.12);c.restore()
 }
 function folha(x,y,a,s){
 local(x,y,a,s,s,()=>{
 const forma=curva('M0 0Q38 -90 120 -6Q146 19 154 43C112 -13 86 40 0 0',linear(5,-30,132,15,'#282510','#666922','#b9bb52','#40420f','#737307','#242500'))
 c.clip(forma)
 for(let i=-25;i<28;i+=.42+sorte())curva('M0 0 Q88 '+(-34+i*1.7)+' 151 39',sorte()>.56?'#20170760':'#faffaf66',sorte()*.85)
 curva('M0 0 Q88 -34 151 39','#efe78a',1.2)
 })
 }
 function miolo(r,tom='#f7b812'){
 c.save();c.scale(r/32,r/32)
 ponto(0,0,39,radial(-2,-5,40,'#43340a','#241505','#54140000'))
 for(let i=0;i<315;i++){
 const a=sorte()*volta,l=13+sorte()*24,x=l*cos(a),y=l*sin(a)
 curva('M0 0Q'+(x*.56+4)+' '+(y*.5)+' '+x+' '+y,i%2?'#6d400a':'#f5b322',.52)
 ponto(x,y,.48+sorte()*.82,i%4?tom:'#943507',1.9+sorte(),a+.85)
 }
 ponto(0,0,14,radial(-4,-4,16,'#9b9931','#4d4e12','#242205'))
 for(let i=0;i<14;i++)local(0,0,i*.45,1,1,()=>curva('M0 0Q-3 -6 0 -13','#d6b03b',1.15))
 c.restore()
 }
 function papoula(x,y,a,s,h,cores){
 local(x,y,a,s,h,()=>{
 for(let i=0;i<7;i++)local(0,0,i*.9+.12,1,1,()=>{
 const raio=101+sorte()*19
 const inclinacao=sorte()-.5
 // A borda ondulada e o brilho das pregas seguem a mesma direção radial.
 function perfil(t){
 const onda=sin(t*17+i)+.48*sin(t*39)+.25*cos(t*78+i)+.09*sin(t*170)
 return raio*(1-.27*pow(Math.abs(t),4)+.043*onda+.062*cos(t*6+i)+.11*inclinacao*t)
 }
 const p=new Path2D();p.moveTo(0,0)
 for(let n=-160;n<=160;n++){
 const t=n/160,l=perfil(t)
 p.lineTo(l*sin(t*.79),-l*cos(t*.79))
 }
 p.closePath()
 c.shadowColor='#3e090697';c.shadowBlur=6
 c.fillStyle=radial(-3,2,raio*1.1,...cores);c.fill(p);c.shadowBlur=0
 c.clip(p)
 for(let j=-235;j<236;j++){
 const t=j/235,b=t*.79,l=perfil(t)+2,x=l*sin(b),y=-l*cos(b)
 const brilho=.48*cos(t*17+i)+.29*cos(t*39)+.18*sin(78*t+i)+.09*cos(170*t)+.43*sin(t*6+i)+sorte()*.38-.24
 c.globalAlpha=Math.min(.8,Math.abs(brilho)*.56)
 curva('M0 0 Q'+(x*.46+inclinacao*24)+' '+(y*.58)+' '+x+' '+y,brilho>0?'#ffcd87':'#260009',.72)
 }
 c.globalAlpha=1;c.lineWidth=1.2;c.strokeStyle='#fff4c779';c.stroke(p)
 })
 miolo(34)
 })
 }
 function tulipa(x,y,a,s){
 local(x,y,a,s,s,()=>{
 for(let i=0;i<5;i++)local((i%2?1:-1)*(23-i*5),-9+i*4,(i%2?1:-1)*(.53-i*.12),1,1,()=>{
 let p=curva('M0 43 C-38 30 -38 -39 -14 -55 Q-2 -62 10 -54 C39 -48 38 25 0 43',linear(-30,4,29,-5,'#57121a','#ffecd2','#fff6df','#f1a569','#98041a'))
 c.clip(p)
 for(let j=-24;j<=24;j+=.55){
 const len=35+27*cos(j*.32+i)+sorte()*26
 const punta=(43-len)
 curva('M0 43 Q'+(j*1.45+16)+' 12 '+j+' '+punta,Math.abs(j)<17?linear(5,38,-10,-47,'#4a1713','#ae0018','#df0807','#fff0bb'):'#fef1ba88',sorte()*1.85)
 }
 curva('M-18 -53Q-41 -1 -1 42','#fff2cf',2)
 })
 })
 }
 function anturio(x,y,a,s){
 local(x,y,a,s,s,()=>{
 c.shadowColor='#3403066b';c.shadowBlur=9
 const forma=curva('M0 1C-16 -63 -99 -25 -65 18C-52 42 4 45 21 95C28 69 88 18 62 -15C43 -48 9 -37 0 1',linear(-53,22,54,5,'#ffaf88','#c72916','#f77757','#f74e3b','#ad2518','#ff8f69'))
 c.shadowBlur=0
 c.save();c.clip(forma)
 for (let i=0;i<450;i++){
 const a=i/450*volta,t=cos(13*a+sin(a*6))+.32*cos(54*a)+.15*sin(117*a)+sorte()*.2
 c.globalAlpha=Math.abs(t)*.38
 curva('M0 0 Q'+(54*cos(a)-14)+' '+(40*sin(a)-15)+' '+112*cos(a)+' '+112*sin(a),t>0?'#ffedc3':'#ab1006',1.4)
 }
 c.restore();c.strokeStyle='#ffccac';c.lineWidth=1.3;c.stroke(forma)
 curva('M0 0Q9 35 21 94','#ffc392',1.5)
 local(0,0,.45,1,1,()=>{
 curva('M-7 0Q-6 -85 1 -80Q8 -78 7 0Q0 8 -7 0',linear(-7,0,7,0,'#b4580c','#ffee7a','#e69909','#bc4f0b'))
 for(let i=0;i<320;i++){const y=sorte()*76;pontoPolen(y)}
 function pontoPolen(y){ponto((sorte()-.5)*(12-y*.08),-y,.67,sorte()>.55?'#ffed87':'#80330098')}
 })
 })
 }
 return {ponto,local,curva,linear,radial,sorte,haste,folha,miolo,papoula,tulipa,anturio}
}
