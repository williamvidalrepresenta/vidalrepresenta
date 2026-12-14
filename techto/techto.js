(()=>{
'use strict';
const data = window.TECHTO_DATA;
const compressors = data.filter(x => x.category === 'Compressores');
const app = document.querySelector('#app');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const uniq = a => [...new Set(a)];
const by = id => data.find(x => x.id === String(id));
const fmt = n => n == null ? 'Sob consulta' : String(n).replace('.', ',');
const $ = id => document.getElementById(id);
const val = id => $(id).value;
const numeric = id => val(id) === '' ? null : Number(val(id));

const transmission = x => x.transmission || ({
  TB:'Correia', TBI:'Direct Coupling', SC:'Correia', SD:'Direct Drive', SDI:'Direct Drive', AT:'Direct Drive', ATI:'Direct Coupling'
}[x.model] || 'Sob consulta');
const inverter = x => ['TBI','SDI','ATI'].includes(x.model) ? 'Sim' : 'Não';
const cartIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="19" cy="20" r="1"/></svg>';

const hpOptions = uniq(compressors.map(x => x.hp)).sort((a,b)=>a-b);
const barOptions = uniq(compressors.map(x => x.bar).filter(x => x != null)).sort((a,b)=>a-b);
const accessoryCategories = uniq(data.filter(x => x.category !== 'Compressores').map(x => x.category)).sort((a,b)=>a.localeCompare(b,'pt-BR'));
const groups = Object.values(compressors.reduce((o,x)=>{
  const key = [x.line, x.model, x.hp].join('-');
  (o[key] ??= []).push(x);
  return o;
},{})).sort((a,b)=>a[0].hp-b[0].hp || a[0].line.localeCompare(b[0].line,'pt-BR'));

const selected = { hp:new Set(), bar:new Set(), category:new Set() };
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem('techto-v13-cart') || '[]').filter(x => by(x.id) && Number.isInteger(x.qty) && x.qty > 0);
} catch {}
let compare = [];
let tab = 'Compressores';
let limit = 60;
let detailState = null;

const chips = (id, label, arr, unit = '') => `
  <fieldset class="tc-chipset">
    <legend>${label}</legend>
    <div class="tc-chips">${arr.map(v => `<button type="button" data-chip="${id}" data-value="${esc(v)}" aria-pressed="false">${esc(fmt(v))}${unit}</button>`).join('')}</div>
  </fieldset>`;

const options = (arr, unit='') => '<option value="">Todos</option>' + arr.map(x => `<option value="${esc(x)}">${esc(fmt(x))}${unit}</option>`).join('');
const select = (id,label,arr,unit='') => `<label>${label}<select id="${id}">${options(arr,unit)}</select></label>`;

app.innerHTML = `
<div class="tc">
  <section class="tc-hero">
    <div class="tc-wrap">
      <div class="tc-crumb"><a href="../index.html">Início</a> / Techto</div>
      <img class="tc-logo" src="imagens/techto.png" alt="Techto Brasil">
      <h1>Ar comprimido, do seu jeito.</h1>
    </div>
  </section>
  <div class="tc-wrap tc-body">
    <div class="tc-tabs" aria-label="Catálogo">
      <button data-tab="Compressores" aria-pressed="true" class="active">Compressores</button>
      <button data-tab="Complementos" aria-pressed="false">Tratamento de ar e peças</button>
      <button data-action="cart" aria-label="Abrir carrinho" class="tc-carttop">${cartIcon} <span id="cartCount">0</span></button>
    </div>

    <section id="filterPanel" class="tc-panel">
      <div class="tc-heading">
        <div>
          <small>CONSULTOR TECHTO</small>
          <h2>Encontre seu compressor</h2>
        </div>
        <button data-action="clear" class="tc-link">Limpar filtros</button>
      </div>
      <p>Selecione uma ou mais opções, ou explore todos os equipamentos.</p>
      <div class="tc-mainfilters">
        ${chips('hp','Potência',hpOptions,' HP')}
        ${chips('bar','Pressão nominal',barOptions,' bar')}
      </div>
      <div class="tc-filters tc-searchrow">
        <label class="tc-wide">Buscar por código, modelo ou descrição<input id="csearch" type="search" placeholder="Ex.: SDI 40, 006724, Supreme"></label>
      </div>
      <details>
        <summary>Mais filtros <span id="advancedCount"></span></summary>
        <div class="tc-filters">
          <label>Vazão mínima (PCM)<input id="pcm" type="number" min="0" step="any" placeholder="Ex.: 200"></label>
          ${select('line','Linha',uniq(compressors.map(x => x.line)))}
          ${select('volt','Tensão',uniq([...compressors.map(x => x.volt).filter(Boolean),440]).sort((a,b)=>a-b),' V')}
          ${select('tank','Reservatório',['Com','Sem'])}
          ${select('trans','Transmissão',['Correia','Direct Drive','Direct Coupling'])}
          ${select('inv','Inversor de frequência',['Sim','Não'])}
          ${select('tech','Motor',['Convencional','Ímã permanente'])}
        </div>
      </details>
      <label class="tc-check"><input id="near" type="checkbox" checked> Mostrar alternativas próximas e configurações sob consulta</label>
    </section>

    <section id="otherPanel" class="tc-panel" hidden>
      <div class="tc-heading">
        <div><small>LINHAS E ITENS</small><h2>Tratamento de ar e peças</h2></div>
        <button data-action="clearother" class="tc-link">Limpar filtros</button>
      </div>
      <p>Escolha uma ou mais categorias, ou explore todos os itens.</p>
      <div class="tc-mainfilters tc-onecol">${chips('category','Categorias',accessoryCategories,'')}</div>
      <div class="tc-filters tc-searchrow">
        <label class="tc-wide">Buscar por código, descrição ou aplicação<input id="search" type="search" placeholder="Ex.: filtro, 240 PCM, 000685"></label>
      </div>
    </section>

    <div id="results" aria-live="polite"></div>

    <section class="tc-special">
      <div>
        <h2>Precisa de algo especial?</h2>
        <p>Outra tensão, configuração ou aplicação? Podemos avaliar a possibilidade junto à fábrica.</p>
        <label>Observações (opcional)<textarea id="notes" rows="2" placeholder="Conte o que sua operação precisa"></textarea></label>
      </div>
      <button data-action="contact">Consultar</button>
    </section>
  </div>

  <div class="tc-dock">
    <button data-action="compare">Comparação <span id="compareCount">0/3</span></button>
    <button data-action="cart" aria-label="Abrir carrinho" class="tc-primary">${cartIcon} <span id="dockCount">0</span></button>
  </div>

  <dialog id="modal" class="tc-modal"><div id="modalBody"></div></dialog>
  <div id="toast" role="status" class="tc-toast" hidden></div>
</div>`;

function compressorSearchMatch(x, q) {
  if (!q) return true;
  const text = `${x.code} ${x.desc} ${x.line} ${x.model} ${x.hp} ${x.bar ?? ''} ${x.volt ?? ''}`.toLocaleLowerCase('pt-BR');
  return text.includes(q);
}

function filters(){
  return {
    hp:[...selected.hp],
    bar:[...selected.bar],
    pcm:numeric('pcm'),
    line:val('line'),
    volt:numeric('volt'),
    tank:val('tank'),
    tech:val('tech'),
    trans:val('trans'),
    inv:val('inv'),
    search:val('csearch').trim().toLocaleLowerCase('pt-BR')
  };
}

function rank(x,f){
  let issues=[], below=false;
  if(f.line && f.line !== x.line) return {level:3,issues:[]};
  if(f.hp.length && !f.hp.includes(x.hp)){ const target=f.hp.reduce((a,b)=>Math.abs(a-x.hp)<=Math.abs(b-x.hp)?a:b); if(x.hp<target || x.hp>target*1.5)return {level:3,issues:[]}; issues.push(`Potência superior: ${fmt(x.hp)} HP (solicitada ${fmt(target)})`); }
  if(f.search && !compressorSearchMatch(x, f.search)) return {level:3,issues:[]};
  if(f.bar.length && !f.bar.includes(x.bar)){
    const target=f.bar.reduce((a,b)=>Math.abs(a-x.bar)<=Math.abs(b-x.bar)?a:b);
    if(x.bar == null || Math.abs(x.bar-target) > 2) return {level:3,issues:[]};
    if(x.bar<target) below=true;
    issues.push(`Pressão ${fmt(x.bar)} bar (solicitada ${fmt(target)})`);
  }
  if(f.pcm !== null && f.pcm > 0){
    if(x.pcm == null){
      issues.push('Vazão não confirmada');
    } else if(x.pcm < f.pcm){
      if(x.pcm < f.pcm * .9) return {level:3,issues:[]};
      below=true;
      issues.push(`Faltam ${fmt(Math.round((f.pcm-x.pcm)*10)/10)} PCM`);
    }
  }
  if(f.volt === 440 && x.hp < 75) return {level:3,issues:[]};
  if(f.volt !== null && f.volt !== x.volt) issues.push(`Tensão ${fmt(f.volt)} V sob consulta; código listado é ${fmt(x.volt)} V`);
  if(f.tank && (x.tank==null || ((f.tank === 'Com') !== Boolean(x.tank)))) issues.push('Reservatório diferente');
  if(f.tech && f.tech !== x.tech) issues.push('Tecnologia diferente');
  if(f.trans && f.trans !== transmission(x)) issues.push('Transmissão diferente');
  if(f.inv && f.inv !== inverter(x)) issues.push('Inversor diferente');
  if(issues.length > 1) return {level:3,issues};
  if(issues.length) return {level:below?2:1,issues};
  if(x.note && f.pcm !== null) return {level:1,issues:[x.note]};
  return {level:0,issues:[]};
}

const photo = x => x.photo || x.officialPhoto || (x.line ? `imagens/${x.line.toLowerCase()}.webp` : '');
const image = x => photo(x) ? `<div class="tc-image"><img loading="lazy" src="${esc(photo(x))}" alt="${esc(x.photo ? x.desc : 'Imagem ilustrativa da linha '+x.line)}"></div>` : '';
const groupName = x => `${x.line} ${x.model} ${fmt(x.hp)} HP`;
const spec = x => `${fmt(x.bar)} bar · ${x.volt==null?'Tensão sob consulta':fmt(x.volt)+' V'} · ${x.tank==null?'reservatório sob consulta':x.tank ? fmt(x.tank)+' L' : 'sem reservatório'}${x.phase === 'Trifásico' ? ' · trifásico' : ''}`;
const variants = (g,f) => g.map(x => ({x,...rank(x,f)})).sort((a,b)=>a.level-b.level||a.x.bar-b.x.bar||a.x.volt-b.x.volt);

const pdfLink = x => x.technicalPdf && /^https:\/\/cdn\.techto\.com\.br\/documents\//.test(x.technicalPdf) ? `<a class="tc-pdf" href="${esc(x.technicalPdf)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ficha técnica oficial em nova aba">Ficha técnica · PDF</a>` : '';
const officialSpecs = x => x.officialAttributes?.length ? `<details class="tc-official"><summary>Características oficiais</summary><div class="tc-spec">${x.officialAttributes.map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div></details>` : '';
function card(g, items, level){
  const x=g[0], v=items[0].x;
  const vals=(key,unit)=> uniq(items.map(a => a.x[key]).filter(a => a != null)).sort((a,b)=>a-b).map(a => fmt(a)+unit).join(' / ') || 'Sob consulta';
  return `<article tabindex="0" aria-label="Abrir ${esc(groupName(x))}" data-card="${v.id}" class="tc-card tc-clickcard ${x.line.toLowerCase()}">
    ${image(v)}
    <div class="tc-cardbody">
      <div class="tc-line">${esc(x.line)}</div>
      <h3>${esc(x.model)} ${fmt(x.hp)} HP</h3>
      <p class="tc-muted">${esc(transmission(x))}${inverter(x)==='Sim'?' + Inversor':''}</p>
      <div class="tc-spec">
        <div><small>Pressão</small><b>${vals('bar',' bar')}</b></div>
        <div><small>Vazão</small><b>${vals('pcm',' PCM')}${items.some(a=>a.x.pcm==null)&&items.some(a=>a.x.pcm!=null)?' / sob consulta':''}</b></div>
        <div class="tc-wide"><small>Tensão</small><b>${vals('volt',' V')}</b></div>
        ${val('tank')==='Com' ? `<div class="tc-wide"><small>Reservatório</small><b>${uniq(items.map(a=>a.x.tank==null?'Sob consulta':a.x.tank?fmt(a.x.tank)+' L':'Sobre base')).join(' / ')}</b></div>` : ''}
      </div>
      ${level>0 ? `<p class="tc-warning">${esc(items[0].issues.join('; '))}. Consulte antes de decidir.</p>` : ''}
      ${pdfLink(v)}<div class="tc-actions"><button class="tc-black" data-action="${items.length===1?'compareadd':'comparepick'}" data-id="${items.length===1?v.id:x.id}">${items.length===1 && compare.includes(v.id)?'✓ Comparação':'Comparação'}</button></div>
    </div>
  </article>`;
}

function counts(){
  const n=cart.reduce((s,x)=>s+x.qty,0);
  $('cartCount').textContent=$('dockCount').textContent=n;
  $('compareCount').textContent=compare.length+'/3';
}
function save(){
  try{localStorage.setItem('techto-v13-cart',JSON.stringify(cart))}catch{}
  counts();
}
function toast(s){
  const t=$('toast');
  ($('modal').open ? $('modal') : app.querySelector('.tc')).append(t);
  t.textContent=s;
  $('toast').hidden=false;
  clearTimeout(toast.t);
  toast.t=setTimeout(()=>$('toast').hidden=true,2400);
}
function add(id){
  const item=cart.find(x=>x.id===id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  save();
  toast('Item adicionado ao carrinho');
}
function modal(html){
  $('modalBody').innerHTML=`<div class="tc-modalhead"><button class="tc-outline" data-action="close" aria-label="Fechar">Fechar ×</button></div><div class="tc-modalcontent">${html}</div>`;
  if(!$('modal').open) $('modal').showModal();
}

const configFields = [['bar','Pressão',x=>fmt(x)+' bar'],['volt','Tensão',x=>fmt(x)+' V'],['tank','Configuração',x=>x==null?'Sob consulta':x?fmt(x)+' L':'Sobre base'],['phase','Fase',x=>x]];
function detail(id,pick=false){
  const x=by(id), g=groups.find(a=>a.includes(x)), vv=variants(g,filters());
  detailState={g,x:rank(x,filters()).level===vv[0].level?x:vv[0].x,pick};
  drawDetail();
}
function drawDetail(){
  const {g,x,pick}=detailState;
  const choices=configFields.map(([key,label,format])=>{
    const values=uniq(g.map(y=>y[key]));
    return values.length>1 ? `<fieldset class="tc-chipset"><legend>${label}</legend><div class="tc-chips">${values.map(v=>`<button data-config="${key}" data-value="${esc(v)}" aria-pressed="${x[key]===v}">${esc(format(v))}</button>`).join('')}</div></fieldset>` : '';
  }).join('');
  const r=rank(x,filters());
  modal(`
    <div class="tc-detailtop">${image(x)}<div><small>${esc(x.line)}</small><h2>${esc(groupName(x))}</h2><p>${esc(transmission(x))} · ${esc(x.tech)} · ${inverter(x)==='Sim'?'Com inversor':'Sem inversor'}</p></div></div>
    <div class="tc-config">${choices}</div>
    <div class="tc-selected">
      <h3>Configuração selecionada</h3>
      <b>${esc(x.code)}</b> · ${esc(spec(x))}<p class="tc-muted">${esc(x.desc)}</p>
      <div class="tc-spec">
        <div><small>Vazão</small><b>${x.pcm==null?'Sob consulta':fmt(x.pcm)+' PCM'}</b></div>
        <div><small>Configuração</small><b>${x.tank==null?'Sob consulta':x.tank?fmt(x.tank)+' L':'Sobre base'}</b></div>
      </div>
      <div class="tc-spec">${[['Potência',fmt(x.hp)+' HP'],['Pressão',fmt(x.bar)+' bar'],['Tensão',x.volt==null?'Sob consulta':fmt(x.volt)+' V'],['Transmissão',transmission(x)],['Motor',x.tech],['Inversor',inverter(x)],['Fase',x.phase],['Potência (kW)',x.kw],['Vazão (m³/min)',x.m3min],['Proteção',x.ip],['Frequência (Hz)',x.hz],['Conexão',x.connection],['Dimensões (C × L × A)',x.dimensions],['Peso (kg)',x.weight],['Aplicação',x.application]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>
      ${r.level!==0 ? `<p class="tc-warning">${esc(r.issues.join('; ') || 'Configuração fora dos filtros atuais')}. Confirme a aplicação.</p>` : ''}
      ${x.note ? `<small>${esc(x.note)}</small>` : ''}
    </div>
    ${officialSpecs(x)}${pdfLink(x)}
    <div class="tc-actions tc-detailactions">
      <button data-action="${pick?'compareadd':'single'}" data-id="${x.id}" class="${pick?'tc-black':''}">${pick?'Adicionar à comparação':x.pending?'Consultar':'Orçamento'}</button>
      <button data-action="add" data-id="${x.id}" aria-label="Adicionar ao carrinho">${cartIcon}</button>
      ${pick ? '' : `<button class="tc-black" data-action="compareadd" data-id="${x.id}">Comparação</button>`}
    </div>
    <button class="tc-link" data-action="specialsingle" data-id="${x.id}">Preciso de outra configuração</button>`);
}

function cartView(show=false){
  modal(`
    <div class="tc-heading"><h2>Carrinho</h2><button class="tc-link" data-action="clearcart" ${cart.length?'':'disabled'}>Limpar tudo</button></div>
    <p>Não é um pedido de compra. Envie sua lista para cotação.</p>
    <div id="printList">${cart.length ? cart.map(a=>{
      const x=by(a.id);
      return `<article class="tc-cartitem"><div><b>${esc(x.code)} · ${esc(x.desc)}</b><p>${x.category==='Compressores' ? esc(spec(x)) : esc(x.application)}</p><span class="tc-printqty">Quantidade: ${a.qty}</span></div><div class="tc-actions"><button class="tc-outline" data-action="minus" data-id="${a.id}">−</button><strong>${a.qty}</strong><button class="tc-outline" data-action="plus" data-id="${a.id}">+</button><button class="tc-link" data-action="remove" data-id="${a.id}">Remover</button></div></article>`;
    }).join('') : '<p>Seu carrinho está vazio.</p>'}</div>
    <button data-action="quote" ${cart.length?'':'disabled'}>Orçamento</button>
    ${show && cart.length ? `<div class="tc-quote"><h3>Como deseja enviar a lista?</h3><div class="tc-actions"><button data-action="sendcart">WhatsApp</button><button class="tc-outline" data-action="copycart">Copiar lista</button><button class="tc-outline" data-action="pdfcart">Salvar PDF</button></div><p class="tc-muted">Você também pode tirar uma foto ou captura de tela da lista e enviá-la à equipe comercial.</p></div>` : ''}`);
}

function compareView(){
  const xs=compare.map(by);
  const fields=[['Potência',x=>fmt(x.hp)+' HP'],['Pressão nominal',x=>fmt(x.bar)+' bar'],['Vazão',x=>x.pcm==null?'Sob consulta':fmt(x.pcm)+' PCM'],['Tensão',x=>x.volt==null?'Sob consulta':fmt(x.volt)+' V'],['Reservatório',x=>x.tank==null?'Sob consulta':x.tank?fmt(x.tank)+' L':'Não'],['Transmissão',transmission],['Motor',x=>x.tech],['Inversor',inverter]];
  modal(`<div class="tc-heading"><h2>Comparação</h2><button class="tc-link" data-action="clearcompare" ${xs.length?'':'disabled'}>Limpar tudo</button></div>${xs.length?`<div class="tc-tablewrap"><div class="tc-comparison" style="--cols:${xs.length}"><table><colgroup><col>${xs.map(()=>'<col>').join('')}</colgroup><thead><tr><th>Característica</th>${xs.map(x=>`<th>${esc(groupName(x))}<br><small>${esc(x.code)}</small><br><button class="tc-link" data-action="comparerm" data-id="${x.id}">Remover</button></th>`).join('')}</tr></thead><tbody>${fields.map(([k,fn])=>{const values=xs.map(fn);const known=values.filter(v=>v!=='Sob consulta'&&!v.startsWith('Sob consulta '));const diff=uniq(known).length>1;return `<tr><th>${k}</th>${values.map(v=>`<td class="${diff&&known.includes(v)?'tc-diff':''}">${esc(v)}</td>`).join('')}</tr>`}).join('')}</tbody></table><div class="tc-compareactions"><div></div>${xs.map(x=>`<div><button data-action="add" data-id="${x.id}" aria-label="Adicionar ${esc(x.code)} ao carrinho">${cartIcon}</button></div>`).join('')}</div></div></div>`:'<p>Nenhum compressor selecionado.</p>'}`);
}

function message(items=[],special=false){
  const f=filters();
  const lines=['Olá, James! Gostaria de uma consulta/orçamento TECHTO.'];
  const names={hp:'Potência (HP)',bar:'Pressão (bar)',pcm:'Vazão mínima (PCM)',line:'Linha',volt:'Tensão (V)',tank:'Reservatório',tech:'Motor',trans:'Transmissão',inv:'Inversor',search:'Pesquisa'};
  const info=Object.entries(f).filter(([k,v])=>v!==null&&v!==''&&(!Array.isArray(v)||v.length)).map(([k,v])=>`${names[k]}: ${Array.isArray(v)?v.join(', '):v}`);
  if(info.length) lines.push('\nNecessidade informada:',...info);
  if(items.length){
    lines.push('\nProdutos selecionados:');
    items.forEach(a=>{
      const x=by(a.id);
      lines.push(`${a.qty}x | ${x.code} | ${x.desc}${x.category==='Compressores'&&x.pcm!=null?' | '+x.pcm+' PCM':''}`);
    });
  }
  if(val('notes').trim()) lines.push('\nObservações: '+val('notes').trim());
  if(special) lines.push('Gostaria de avaliar outra configuração para este equipamento.');
  return lines.join('\n');
}
function send(items=[],special=false){
  window.open('https://wa.me/551997981115?text='+encodeURIComponent(message(items,special)),'_blank','noopener,noreferrer');
}
async function copyCart(){
  const text=message(cart);
  try { await navigator.clipboard.writeText(text); toast('Lista copiada'); }
  catch {
    const t=document.createElement('textarea');
    t.value=text;
    $('modalBody').append(t);
    t.select();
    try { if(document.execCommand('copy')) { t.remove(); toast('Lista copiada'); return; } }
    catch {}
    t.readOnly=true;
    toast('Selecione e copie o texto exibido');
  }
}
function printCart(){
  const el=document.createElement('section');
  el.id='tc-print';
  el.innerHTML='<h1>TECHTO — Solicitação de cotação</h1><p>Não é um pedido de compra.</p><pre>'+esc(message(cart))+'</pre>';
  document.body.append(el);
  try { window.print(); } finally { el.remove(); }
}

function render(){
  const f=filters();
  const advancedValues=[f.pcm,f.line,f.volt,f.tank,f.tech,f.trans,f.inv].filter(Boolean).length;
  $('advancedCount').textContent=advancedValues ? `(${advancedValues})` : '';
  let html='';

  if(tab === 'Compressores'){
    const exact=[], near=[], lower=[];
    for(const g of groups){
      const vv=variants(g,f), e=vv.filter(x=>x.level===0), n=vv.filter(x=>x.level===1), l=vv.filter(x=>x.level===2);
      if(e.length) exact.push(card(g,e,0));
      else if(n.length) near.push(card(g,n,1)); else if(l.length) lower.push(card(g,l,2));
    }
    html=`<div class="tc-heading tc-resulthead"><h2>${exact.length} modelo(s) compatíveis com os filtros</h2></div><div class="tc-grid">${exact.join('')}</div>`;
    if(!exact.length) html+='<p class="tc-empty">Nenhum modelo atende integralmente aos filtros informados. Tente ajustar a busca ou consulte o James.</p>';
    if($('near').checked && near.length) html+=`<h2 class="tc-nearhead">Alternativas para avaliação (${near.length})</h2><p>Não são equivalentes confirmados. Diferenças de vazão, pressão ou configuração exigem avaliação técnica.</p><div class="tc-grid">${near.join('')}</div>`;
    if($('near').checked && lower.length) html+=`<h2 class="tc-nearhead">Alternativas abaixo do solicitado (${lower.length})</h2><p>Exigem confirmação técnica da aplicação.</p><div class="tc-grid">${lower.join('')}</div>`;
  } else {
    const q=val('search').trim().toLocaleLowerCase('pt-BR');
    const selectedCats=[...selected.category];
    const matches=data.filter(x=>x.category!=='Compressores' && (!selectedCats.length || selectedCats.includes(x.category)) && `${x.code} ${x.desc} ${x.application}`.toLocaleLowerCase('pt-BR').includes(q));
    html=`<h2>${matches.length} item(ns)</h2><div class="tc-grid">${matches.slice(0,limit).map(x=>`<article class="tc-card tc-accessory">${image(x)}<div class="tc-cardbody"><small>${esc(x.category)} · ${esc(x.code)}</small><h3>${esc(x.desc)}</h3>${x.application?`<p>${esc(x.application)}</p>`:''}${officialSpecs(x)}${pdfLink(x)}<div class="tc-actions"><button data-action="add" data-id="${x.id}" aria-label="Adicionar ${esc(x.code)} ao carrinho">${cartIcon}</button></div></div></article>`).join('')}</div>`;
    if(matches.length > limit) html+=`<button class="tc-white" data-action="more">Ver mais</button>`;
    if(!matches.length) html+='<p class="tc-empty">Nenhum item encontrado com os filtros informados.</p>';
  }
  $('results').innerHTML=html;
  counts();
}

app.addEventListener('click', ev => {
  const b=ev.target.closest('button');
  if(!b){
    if(ev.target.closest('a, summary, details')) return;
    const c=ev.target.closest('[data-card]');
    if(c) detail(c.dataset.card);
    return;
  }

  if(b.dataset.chip){
    const key=b.dataset.chip;
    const raw=b.dataset.value;
    const set=selected[key];
    const value = ['hp','bar'].includes(key) ? Number(raw) : raw;
    set.has(value) ? set.delete(value) : set.add(value);
    b.setAttribute('aria-pressed', set.has(value));
    limit=60;
    render();
    return;
  }

  if(b.dataset.config){
    const k=b.dataset.config, v=b.dataset.value, {g,x}=detailState;
    const matches=g.filter(y=>String(y[k])===v);
    matches.sort((a,b)=>configFields.reduce((n,[key])=>n+(b[key]===x[key]?1:0)-(a[key]===x[key]?1:0),0));
    detailState.x=matches[0];
    drawDetail();
    return;
  }

  const id=b.dataset.id, a=b.dataset.action;
  if(b.dataset.tab){
    tab=b.dataset.tab;
    app.querySelectorAll('[data-tab]').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b));});
    $('filterPanel').hidden=tab!=='Compressores';
    $('otherPanel').hidden=tab==='Compressores';
    render();
    return;
  }

  switch(a){
    case 'clear':
      selected.hp.clear();
      selected.bar.clear();
      app.querySelectorAll('[data-chip="hp"],[data-chip="bar"]').forEach(btn=>btn.setAttribute('aria-pressed','false'));
      ['pcm','line','volt','tank','tech','trans','inv','csearch'].forEach(k=>$(k).value='');
      render();
      break;
    case 'clearother':
      selected.category.clear();
      app.querySelectorAll('[data-chip="category"]').forEach(btn=>btn.setAttribute('aria-pressed','false'));
      $('search').value='';
      limit=60;
      render();
      break;
    case 'comparepick': detail(id,true); break;
    case 'clearcompare': compare=[]; render(); compareView(); break;
    case 'clearcart': if(confirm('Limpar todos os itens do carrinho?')){ cart=[]; save(); cartView(); } break;
    case 'quote': cartView(true); break;
    case 'copycart': copyCart(); break;
    case 'pdfcart': printCart(); break;
    case 'specialsingle': send([{id,qty:1}],true); break;
    case 'close': $('modal').close(); break;
    case 'add': add(id); break;
    case 'cart': cartView(); break;
    case 'plus': add(id); cartView(); break;
    case 'minus': cart=cart.map(x=>x.id===id?{...x,qty:x.qty-1}:x).filter(x=>x.qty>0); save(); cartView(); break;
    case 'remove': cart=cart.filter(x=>x.id!==id); save(); cartView(); break;
    case 'compareadd':
      if(compare.includes(id)){ compareView(); break; }
      if(compare.length===3){ toast('Limite de 3 variantes. Remova uma no comparador.'); break; }
      compare.push(id); counts(); render(); toast('Adicionado à comparação'); if($('modal').open && detailState?.pick) compareView();
      break;
    case 'compare': compareView(); break;
    case 'comparerm': compare=compare.filter(x=>x!==id); render(); compareView(); break;
    case 'contact': send(); break;
    case 'single': send([{id,qty:1}]); break;
    case 'sendcart': send(cart); break;
    case 'more': limit+=60; render(); break;
  }
});

['pcm','line','volt','tank','tech','trans','inv','near','search','csearch'].forEach(k => $(k).addEventListener('input',()=>{ limit=60; render(); }));
$('modal').addEventListener('click',e=>{ if(e.target === $('modal')) $('modal').close(); });
app.addEventListener('keydown',e=>{ if(e.target.matches('[data-card]') && ['Enter',' '].includes(e.key)){ e.preventDefault(); detail(e.target.dataset.card); } });
render();
})();
