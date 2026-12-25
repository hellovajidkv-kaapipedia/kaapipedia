"use strict";
const ml=document.documentElement.lang==='ml';
const t=(en,mal)=>ml?mal:en;
const q=document.querySelector.bind(document),all=s=>[...document.querySelectorAll(s)];
const search=q('#story-search');
if(search){
 const cards=all('.feed-grid .story-card'),more=q('#more-stories'),count=q('#feed-count'),empty=q('.empty');
 let limit=12;
 const match=(card,query)=>query.split(/\s+/).every(word=>(card.innerText+' '+card.dataset.search).toLocaleLowerCase().includes(word));
 function filter(reset=false){
  if(reset)limit=12;
  let term=search.value.toLocaleLowerCase().trim();
  const found=cards.filter(c=>match(c,term)),visible=new Set(found.slice(0,limit));
  cards.forEach(c=>c.hidden=!visible.has(c));
  count.textContent=t(found.length+' stories',found.length+' കഥകൾ');
  empty.hidden=found.length!==0;more.hidden=found.length<=limit;
  more.textContent=t('Read more stories','കൂടുതൽ കഥകൾ');
 }
 more.onclick=()=>{limit+=12;filter();};
 search.addEventListener('input',()=>filter(true));filter();
}
all('.knowledge').forEach(widget=>{
 const btns=[...widget.querySelectorAll('[data-answer]')],feedback=widget.querySelector('.feedback'),status=feedback.querySelector('strong');
 btns.forEach(b=>b.onclick=()=>{
  const correct=b.dataset.answer===widget.dataset.correct;
  btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  status.textContent=correct?t('That’s right.','ശരിയാണ്.'):t('Have another look.','ഒന്നുകൂടി നോക്കാം.');
  feedback.hidden=false;
 });
});
const prog=q('.reading-progress'),body=q('.article-text');
if(prog&&body){
 let scheduled=false;function update(){
  const rect=body.getBoundingClientRect(),denom=Math.max(1,rect.height-window.innerHeight*.55),ratio=Math.max(0,Math.min(1,(window.innerHeight*.35-rect.top)/denom));
  prog.style.width=ratio*100+'%';scheduled=false;
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
 if('IntersectionObserver'in window){
  const toc=all('.toc a[href^="#"]');
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){toc.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+e.target.id));}},{rootMargin:'-15% 0px -65% 0px'});
  all('.article-text section[id]').forEach(s=>observer.observe(s));
 }
}
all('[data-copy-link]').forEach(b=>b.onclick=async()=>{
 const value=location.origin+location.pathname;let copied=false;
 try{await navigator.clipboard.writeText(value);copied=true;}catch{
  let temp=document.createElement('textarea');temp.value=value;temp.style.cssText='position:fixed;opacity:0';document.body.append(temp);temp.select();try{copied=document.execCommand('copy');}catch{}temp.remove();b.focus();
 }
 b.querySelector('span').textContent=copied?t('Copied!','പകർത്തി!'):t('Copy from address bar','അഡ്രസ് ബാറിൽ നിന്ന് പകർത്തൂ');
});
