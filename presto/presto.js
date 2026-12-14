(()=>{
const app=document.querySelector('#app'), marcas=window.catalogo.marcas, q=new URLSearchParams(location.search);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root='../';
const url=(m,p)=>{const folder=['bak','sievert'].includes(m)?'rothenberger':m;return root+folder+'/index.html'+(['bak','sievert'].includes(m)||p?'?marca='+encodeURIComponent(m)+(p?'&produto='+encodeURIComponent(p):''):'');};
const pub=m=>m.produtos.filter(p=>p.publicado===true&&p.nome);
const image=(src,alt)=>src?`<img loading="lazy" src="${e(src)}" alt="${e(alt)}">`:'';
const cardStyle=m=>{
  const c=m.card||{};
  return [
    `--card-top:${e(c.top||m.cor||'#ffffff')}`,
    `--card-bottom:${e(c.bottom||m.cor||'#222222')}`,
    `--grad-start:${Number.isFinite(c.start)?c.start:58}%`,
    `--grad-end:${Number.isFinite(c.end)?c.end:70}%`,
    `--logo-x:${Number.isFinite(c.x)?c.x:10}%`,
    `--logo-y:${Number.isFinite(c.y)?c.y:18}%`,
    `--logo-w:${Number.isFinite(c.w)?c.w:70}%`,
    `--text-x:${Number.isFinite(c.tx)?c.tx:50}%`,
    `--text-y:${Number.isFinite(c.ty)?c.ty:80}%`,
    `--text-size:${Number.isFinite(c.fs)?c.fs:4}cqw`,
    `--card-height:${Number.isFinite(c.height)?c.height:56}`,
    `--card-radius:${Number.isFinite(c.radius)?c.radius:12}px`
  ].join(';');
};
const brandCard=m=>`<a class="tile brand-card ${m.logo?'has-logo':''} brand-${e(m.id)}" style="${cardStyle(m)}" href="${url(m.id)}">${m.logo?`<div class="brand-logo"><img src="${e(m.logo)}" alt="${e(m.nome)}"></div><div class="brand-gradient" aria-hidden="true"></div><div class="brand-description"><p>${e(m.card_desc||m.descricao)}</p></div>`:`<div class="eyebrow">${e(m.segmento)}</div><h3>${e(m.nome)}</h3><p>${e(m.descricao)}</p>`}</a>`;
const productCard=(m,p)=>`<a class="tile product-card" href="${url(m.id,p.id)}">${image(p.imagem,p.nome)}<h3>${e(p.nome)}</h3>${p.descricao?`<p>${e(p.descricao)}</p>`:''}</a>`;

const todas=marcas.flatMap(x=>[x,...(x.linhas||[])]), m=todas.find(x=>x.id===(q.get('marca')||'presto')), parent=marcas.find(x=>x.linhas?.some(l=>l.id===m?.id)), p=m&&pub(m).find(x=>x.id===q.get('produto'));
if(p){
  document.title=p.nome+' | Vidal Representações';
  app.innerHTML=`<section class="section wrap"><div class="crumb"><a href="../index.html">Início</a> / <a href="${url(m.id)}">${e(m.nome)}</a> / ${e(p.nome)}</div><div class="product-layout">${p.imagem?`<div>${image(p.imagem,p.nome)}</div>`:''}<div><div class="eyebrow">${e(p.categoria)}</div><h2>${e(p.nome)}</h2>${p.descricao?`<p class="lead">${e(p.descricao)}</p>`:''}${p.diferenciais?.length?`<div class="detail"><h3>Principais diferenciais</h3><ul>${p.diferenciais.map(d=>`<li>${e(d)}</li>`).join('')}</ul></div>`:''}${p.ficha?`<a class="btn" href="${e(p.ficha)}">Ficha técnica</a>`:''}</div></div></section>`;
}else if(m?.id==='presto'&&!q.has('produto')){
  document.title='Presto | Vidal Representações';
  app.innerHTML=window.renderPresto();
}else if(m&&!q.has('produto')){
  document.title=m.nome+' | Vidal Representações';
  const ps=pub(m), cats=[...new Set(ps.map(p=>p.categoria||'Produtos'))];
  app.innerHTML=`<section class="hero"><div class="wrap"><div class="crumb"><a href="../index.html">Início</a> / ${parent?`<a href="${url(parent.id)}">${e(parent.nome)}</a> / `:''}${e(m.nome)}</div><div class="eyebrow">${e(m.segmento)}</div><h1>${m.logo?`<img class="page-brand-logo" src="${e(m.logo)}" alt="${e(m.nome)}">`:e(m.nome)}</h1><p class="lead">${e(m.descricao)}</p><a class="btn" href="${parent?url(parent.id):'../index.html#marcas'}">${parent?'Voltar à Rothenberger':'Todas as marcas'}</a></div></section>${m.linhas?.length?`<section class="section wrap"><div class="section-head"><h2>Marcas do grupo</h2></div><div class="grid">${m.linhas.map(brandCard).join('')}</div></section>`:''}${cats.map(c=>`<section class="section wrap"><div class="section-head"><h2>${e(c)}</h2></div><div class="grid product-grid">${ps.filter(p=>(p.categoria||'Produtos')===c).map(p=>productCard(m,p)).join('')}</div></section>`).join('')}`;
}else{
  app.innerHTML='<section class="section wrap"><h2>Página não encontrada</h2><p class="lead">Explore nossas marcas.</p><a class="btn" href="../index.html">Voltar ao início</a></section>';

}

if(m&&(p||!q.has('produto'))){
  const area=document.createElement('div');
  area.className='brand-page brand-'+m.id;
  area.style.setProperty('--brand-bg',m.cor);
  while(app.firstChild)area.appendChild(app.firstChild);
  app.appendChild(area);
}

if(m?.id==='presto')window.initPresto();
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();
