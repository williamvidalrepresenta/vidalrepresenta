(()=>{const app=document.querySelector('#app');
const waIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4z"/><path d="M9 8c-2 1 2 7 5 7l1.4-1.4-2.3-1.3-1 1c-1.4-.8-2.3-1.7-2.8-3l.8-1.1L9 8z"/></svg>';
const contacts=[{nome:'William',tel:'(19) 9 8798-6300',wa:'5519987986300'},{nome:'James',tel:'(19) 99798-1115',wa:'5519997981115'}];
app.insertAdjacentHTML('beforeend',`<section id="contatos" class="section contacts"><div class="wrap"><h2>Contato</h2><div class="contact-grid">${contacts.map(c=>`<article class="contact-card"><h3>${c.nome}</h3><button type="button" class="phone" title="Copiar telefone" aria-label="Copiar telefone de ${c.nome}: ${c.tel}" data-phone="${c.tel}">${c.tel}</button><span class="copy-feedback" role="status" aria-live="polite"></span><a class="btn whatsapp" href="https://wa.me/${c.wa}" target="_blank" rel="noopener noreferrer">${waIcon} Conversar no WhatsApp</a></article>`).join('')}</div><a class="social" href="https://www.instagram.com/vidalrepresenta/" target="_blank" rel="noopener noreferrer"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg> @vidalrepresenta</a></div></section>`);

document.querySelectorAll('.phone[data-phone]').forEach(button=>{
 let timer;
 button.addEventListener('click',async()=>{
  const value=button.dataset.phone, feedback=button.nextElementSibling;
  let copied=false;
  try{await navigator.clipboard.writeText(value);copied=true}catch(err){
   const area=document.createElement('textarea');area.value=value;area.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(area);area.select();
   try{copied=document.execCommand('copy')}catch(e){}finally{area.remove();button.focus()}
  }
  feedback.textContent=copied?'Número copiado!':'Não foi possível copiar automaticamente.';
  clearTimeout(timer);timer=setTimeout(()=>feedback.textContent='',2500);
 });
});
})();
