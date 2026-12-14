(()=>{
const app=document.querySelector('#app'), marcas=window.catalogo.marcas, q=new URLSearchParams(location.search);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root='./';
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


if(q.has('marca')){const m=q.get('marca');if(marcas.some(b=>b.id===m||b.linhas?.some(l=>l.id===m))){location.replace(url(m,q.get('produto'))+location.hash);return;}}
app.innerHTML=`<section class="hero"><div class="wrap"><div class="eyebrow">Representação comercial • Soluções profissionais</div><h1>Grandes marcas.<br>Grandes soluções.</h1><p class="lead">Equipamentos e ferramentas para construção, indústria e profissionais.</p><a class="btn" href="#marcas">Explore nosso portfólio</a></div></section><section id="marcas" class="section wrap"><div class="section-head"><div><h2>Portifólio</h2></div></div><div class="grid">${marcas.map(brandCard).join('')}</div></section><section id="sobre" class="section about"><div class="wrap"><div class="eyebrow">Vidal Representações</div><h2>Conectando marcas e negócios.</h2><p>Somos uma representação comercial do interior de São Paulo (SP), especializada em ferramentas e equipamentos profissionais, com foco em soluções para revendas, locadoras e empresas.</p></div></section>`;
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();