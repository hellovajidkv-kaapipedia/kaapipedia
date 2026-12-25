"use strict";
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const $ = q => document.querySelector(q);
const all = q => [...document.querySelectorAll(q)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const ml = document.documentElement.lang.startsWith('ml');
const t = (english, malayalam) => ml ? malayalam : english;
const nav=$('#navigation'), toggle=$('#toggle');
function menu(open){
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?t('Close menu','മെനു അടയ്ക്കുക'):t('Menu','മെനു'));
}

nav.onclick=()=>menu(false);
document.addEventListener('click',e=>{if(!e.target.closest('.head')) menu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){menu(false);toggle.focus();}});
document.addEventListener('focusin',e=>{if(!e.target.closest('.head'))menu(false);});
matchMedia('(max-width:1120px)').addEventListener('change',()=>menu(false));

toggle.onclick=e=>{
 const opening=!nav.classList.contains('open');
 menu(opening);
 if(opening&&e.detail===0)nav.querySelector('a').focus();
};
const language=$('#lang');
function setLanguageLink(){
 const page=ml?'/':'/ml/';
 language.setAttribute('href',page+location.hash);
}
window.addEventListener('hashchange',setLanguageLink);
setLanguageLink();
const art=$('.lead-art'), carrier=$('.tray');
art.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduce.matches)return;
  const r=art.getBoundingClientRect();
  carrier.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');
  carrier.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*6+'deg');
});
art.addEventListener('pointerleave',()=>{carrier.style.removeProperty('--ry');carrier.style.removeProperty('--rx');});

const milkText=$('#brew-copy').textContent;
const blackText=t('A splash of hot water opens up the decoction. Take a sip while it’s hot, then another as it cools. Notice what changes.', 'ഡിക്കോക്ഷനിൽ ചൂടുവെള്ളം ചേർത്താൽ കട്ടൻ കാപ്പിയായി. ചൂടോടെ ഒരു കവിൾ കുടിക്കൂ. ചൂടാറുമ്പോൾ വീണ്ടും കുടിച്ചുനോക്കൂ. രുചിയിൽ വ്യത്യാസമുണ്ടോ?');
function pour(mode){
 const art=$('.brew-art'), milk=mode==='milk';
 if(art.dataset.pour===mode)return;
 art.dataset.pour=mode;
 all('[data-drink]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.drink===mode)));
 $('#brew-copy').textContent=milk?milkText:blackText;
 $('.cup-name').textContent=milk?t('പാൽക്കാപ്പി','Paal kaapi'):t('കട്ടൻ കാപ്പി','Kattan kaapi');
 if(!reduce.matches) $('.portrait').animate([{transform:'translateY(0)'},{transform:'translateY(-9px) rotate(3deg)'},{transform:'none'}],{duration:420,easing:'ease-out'});
}
all('[data-drink]').forEach(button=>button.addEventListener('click',()=>pour(button.dataset.drink)));
function showPhase(index){
 all('[data-phase-art]').forEach(g=>g.hidden=+g.dataset.phaseArt!==index);
 all('[data-phase]').forEach(button=>{
  const active=+button.dataset.phase===index;
  button.setAttribute('aria-pressed',String(active));
  document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
 });
}
all('[data-phase]').forEach(button=>button.onclick=()=>showPhase(+button.dataset.phase));
showPhase(0);
const dictionary=[
 ['Kaapi','കാപ്പി','Coffee','ഒരു കാപ്പി കുടിച്ചാലോ?','Shall we get a coffee?'],
 ['Kattan','കട്ടൻ','Without milk','എനിക്കൊരു കട്ടൻ കാപ്പി മതി.','Just a black coffee for me.'],
 ['Kaduppam','കടുപ്പം','Strength','കുറച്ച് കടുപ്പം കൂട്ടാമോ?','Could you make it a little stronger?'],
 ['Madhuram','മധുരം','Sweetness','മധുരം കുറച്ചു മതി.','Just a little sugar, please.'],
 ['Kadha','കഥ','Story','ബാക്കി കഥ കാപ്പി കുടിച്ചിട്ട് പറയാം.','I’ll tell you the rest over coffee.'],
 ['Koottam','കൂട്ടം','A group of people','നമ്മുടെ കൂട്ടം മുഴുവൻ എത്തിയോ?','Is everyone in our gang here?'],
 ['Paal','പാൽ','Milk','പാൽ കുറച്ച് മതി.','Just a little milk, please.'],
 ['Chood','ചൂട്','Heat','കാപ്പി നല്ല ചൂടിൽ വേണം.','I’d like the coffee hot.'],
 ['Manam','മണം','Aroma','കാപ്പിയുടെ മണം എന്തു രസമാണ്!','What a lovely coffee aroma!'],
 ['Kayppu','കയ്പ്','Bitterness','കാപ്പിക്ക് ചെറിയ കയ്പുണ്ട്.','There’s a little bitterness in the coffee.'],
 ['Ruchi','രുചി','Flavour','ഈ കാപ്പിയുടെ രുചി ഇഷ്ടമായി.','I liked the flavour of this coffee.'],
 ['Veendum','വീണ്ടും','Again','വീണ്ടും ഒരു കാപ്പിക്ക് കാണാം.','See you over coffee again.']
];
let selected=0;
function showWord(i){
 selected=i;
 const [name,word,meaning,phrase,translation]=dictionary[i];
 all('.lexicon button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
 $('#word').textContent=word;
 $('#meaning').textContent=name+' · '+meaning;
 $('#phrase').textContent='“'+phrase+'”';
 $('#translation').textContent=translation;
 if(!reduce.matches)$('.entry-content').animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280});
}
dictionary.forEach((row,i)=>{
 const btn=document.createElement('button');
 btn.textContent=row[ml?1:0];btn.hidden=i>=4;btn.addEventListener('click',()=>showWord(i));
 $('.lexicon').append(btn);
});

const more=$('#more-words');
function expandWords(expand){
 all('.lexicon button').forEach((b,i)=>b.hidden=!expand && i>=4);
 more.setAttribute('aria-expanded',String(expand));
 more.querySelector('span').textContent=expand?t('Show fewer words','ചുരുക്കാം'):t('All 12 words','12 വാക്കുകളും കാണാം');
 if(!expand&&selected>=4)showWord(0);
}
more.onclick=()=>expandWords(more.getAttribute('aria-expanded')!=='true');
$('#another').onclick=()=>{
 const next=(selected+1+Math.floor(Math.random()*(dictionary.length-1)))%dictionary.length;
 if(next>=4)expandWords(true);
 showWord(next);
};
showWord(0);
const dialog=$('#quiz'), quizBody=$('.quiz-body'), back=$('#back');
const questions=[
 {title:['Milk or black?','പാലോ കട്ടനോ?'],hint:['Start with the way you usually like your coffee.','സാധാരണ എങ്ങനെയാണ് കാപ്പി കുടിക്കാറ്?'],options:[['With milk','പാൽക്കാപ്പി'],['Black','കട്ടൻ കാപ്പി']]},
 {title:['How strong?','കടുപ്പം എങ്ങനെ?'],hint:['How much kick do you like in your cup?','നിങ്ങൾക്ക് എത്ര കടുപ്പമാണ് ഇഷ്ടം?'],options:[['Mild','കടുപ്പം കുറച്ച്'],['Medium','ഇടത്തരം'],['Strong','നല്ല കടുപ്പത്തിൽ']]},
 {title:['How sweet?','മധുരം എത്ര വേണം?'],hint:['One last detail for your usual.','ഇനി പഞ്ചസാരയുടെ കാര്യം മാത്രം.'],options:[['No sugar','പഞ്ചസാര വേണ്ട'],['A little sugar','കുറച്ച് മതി'],['Sweet','നല്ല മധുരത്തിൽ']]},
 {title:['Your favourite moment?','കാപ്പി എപ്പോൾ?'],hint:['Every cup has a little story.','ഓരോ കപ്പിനും ഒരു കഥയുണ്ട്.'],options:[['Early mornings','രാവിലെ'],['Between busy moments','തിരക്കിനിടയിൽ'],['A long conversation','നീണ്ട വർത്തമാനത്തിനൊപ്പം'],['A little time alone','സ്വന്തമായി അല്പസമയം']]}
];
let picks=[];
function outcome(){
 const [type,strength,sweet]=picks;
 const name=type?'കട്ടൻ കാപ്പി':'പാൽക്കാപ്പി';
 const mlStrength=['കടുപ്പം കുറച്ച്','ഇടത്തരം കടുപ്പത്തിൽ','നല്ല കടുപ്പത്തിൽ'][strength];
 const mlSugar=['പഞ്ചസാര വേണ്ട.','പഞ്ചസാര കുറച്ച് മതി.','നല്ല മധുരം വേണം.'][sweet];
 const engStrength=['mild','medium-strength','strong'][strength];
 const engSugar=['no sugar','a little sugar','extra sugar'][sweet];
 return ['ഒരു '+name+', '+mlStrength+'. '+mlSugar, 'One '+engStrength+(type?' black coffee':' coffee with milk')+', '+engSugar+' please.'];
}
async function copyPhrase(button,phrase){
 let ok=false;
 try{await navigator.clipboard.writeText(phrase);ok=true;}
 catch{
  const holder=button.closest('dialog');
  const field=document.createElement('textarea');
  field.value=phrase;field.setAttribute('readonly','');field.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';holder.append(field);
  field.select();field.setSelectionRange(0,field.value.length);
  try{ok=document.execCommand('copy');}catch{}
  field.remove();button.focus({preventScroll:true});
  if(!ok){
    const range=document.createRange();
    const block=holder.querySelector('.answer')||$('#card-caption');
    if(block.id==='card-caption'){$('#card-image').hidden=true;block.hidden=false;}
    range.selectNodeContents(block);
    const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
  }
 }
 if(!button.isConnected)return;
 button.querySelector('span').textContent=ok?t('Copied!','പകർത്തി!'):t('Select the text to copy','വാക്കുകൾ തിരഞ്ഞെടുത്ത് പകർത്തൂ');
}
function renderQuiz(){
 const step=picks.length,question=questions[step];
 back.style.visibility=step?'visible':'hidden';
 all('.progress b').forEach((it,i)=>it.classList.toggle('on',i<=step));
 if(question){
  quizBody.innerHTML='<h2 id="quiz-title" tabindex="-1">'+t(...question.title)+'</h2><p>'+t(...question.hint)+'</p><div class="options"></div>';
  question.options.forEach((opt,i)=>{
    const btn=document.createElement('button');
    const art = step===0 ? icon(i?'black':'milk') : step===2 ? icon(['unsweetened','sugar-one','sugar'][i]) : step===3 ? icon(['sun','spark','friends','cup'][i]) :
     '<span class="strength" aria-hidden="true">'+[0,1,2].map(j=>'<i class="'+(i>=j?'on':'')+'"></i>').join('')+'</span>';
    btn.innerHTML=art+'<span>'+t(...opt)+'</span>';
    btn.onclick=()=>{picks.push(i);renderQuiz();};
    $('.options').append(btn);
  });
 }else{
  const [a,b]=outcome();
  const names=[['The Early Riser','പുലർകാല കാപ്പി'],['The Straight Talker','തിരക്കിനിടയിലെ കാപ്പി'],['The Storyteller','കഥകളുടെ കാപ്പി'],['The Slow Sipper','സാവധാനമുള്ള കാപ്പി']];
  const personality=picks[2]===2?['The Sweet Tooth','മധുരത്തിന്റെ കൂട്ടുകാരൻ']:names[picks[3]];
  quizBody.innerHTML='<div class="quiz-art">'+icon(picks[0]?'black':'cup')+'</div><h2 id="quiz-title" tabindex="-1">'+t(...personality)+'</h2><p>'+t('Here’s how to ask for it in Kerala.','ഇങ്ങനെ ചോദിക്കാം.')+'</p><div class="answer"><p lang="ml">'+a+'</p><p lang="en">'+b+'</p></div><button class="pill" id="copy-phrase">'+icon('copy')+'<span>'+t('Copy my phrase','പകർത്തുക')+'</span></button><button id="save-result" class="underlink" type="button">'+icon('share')+'<span>'+t('Save my kaapi card','എന്റെ കാർഡ് സേവ് ചെയ്യാം')+'</span></button><button id="again">'+t('Start again','വീണ്ടും തുടങ്ങാം')+'</button>';
  $('#again').onclick=()=>{picks=[];renderQuiz();};
  $('#save-result').onclick=async e=>{
    let btn=e.currentTarget;btn.disabled=true;
    try {
      const blob=await makePostcard([[personality[0]],personality[1]],{to:'',from:'',note:b,footer:a,result:true});
      const url=URL.createObjectURL(blob), link=document.createElement('a');link.href=url;link.download='my-kaapi.png';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
    }catch{btn.querySelector('span').textContent=t('Card unavailable – copy your phrase','വാക്കുകൾ പകർത്താം');}
    finally{btn.disabled=false;}
  };
  $('#copy-phrase').onclick=e=>copyPhrase(e.currentTarget,a+'\n'+b);
 }
 dialog.scrollTop=0;
 if(dialog.open)$('#quiz-title').focus({preventScroll:true});
}
back.onclick=()=>{picks.pop();renderQuiz();};
function openQuiz(){
 picks=[];renderQuiz();dialog.showModal();$('#quiz-title').focus({preventScroll:true});
}
all('.quiz-btn').forEach(button=>button.addEventListener('click',openQuiz));
all('[data-dialog]').forEach(button=>button.onclick=()=>{
 const key=button.dataset.dialog;
 if(key==='quiz')openQuiz();
 else $('#'+key).showModal();
});
all('dialog').forEach(box=>{
 box.querySelector('.close').onclick=()=>box.close();
 box.addEventListener('click',e=>{
  const r=box.getBoundingClientRect();
  if(e.target===box && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))box.close();
 });
});
$('#beans a').onclick=()=>$('#beans').close();

// Touch and keyboard users can explore every cup without hover.
all('.spot').forEach(spot=>{
 const release=()=>spot.classList.remove('show');
 spot.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')spot.classList.add('show');});
 spot.addEventListener('pointercancel',release);
 spot.addEventListener('pointerup',()=>window.setTimeout(release,240));
 spot.addEventListener('pointerleave',release);
});
const lines=[
 [['Two coffees.', 'One long story.'], 'രണ്ട് കാപ്പി. ഒരു നീണ്ട കഥ.'],
 [['It’s been a while.', 'Kaapi today?'], 'കണ്ടിട്ട് കുറേയായല്ലോ. ഇന്ന് കാപ്പി കുടിച്ചാലോ?'],
 [['I have news.', 'You pick the time.'], 'ഒരു കാര്യം പറയാനുണ്ട്. എപ്പോഴാ സമയം?'],
 [['My treat.', 'Your stories.'], 'കാപ്പി എന്റെ വക. കഥ നിന്റെ വക.']
];
let lineIndex=0;
const card=$('#invitation'), save=$('#save'), copyInvite=$('#copy-invite'), share=$('#share');
const cardImage=$('#card-image'), caption=$('#card-caption');
let imageUrl='', inviteFile=null, captionText='', job=0;
$('#next-invite').onclick=()=>{
 lineIndex=(lineIndex+1)%lines.length;
 const [en,mal]=lines[lineIndex];
 $('#invite-heading').textContent=en.join(' ');
 $('#invite-ml').textContent=mal;
 if(!reduce.matches) $('.invite-copy').animate([{opacity:.1,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320});
};

// Draw the card locally. No contacts, messages or images leave the browser.
async function makePostcard(message,personal={}){
 const [en,mal]=message;
 // Use eager, independent image instances so the quiz can save a card even before the
 // lazy-loaded invitation section has entered the viewport.
 const loadCardImage=src=>new Promise((resolve,reject)=>{
  const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;
 });
 const [pair,logo]=await Promise.all([loadCardImage('/assets/two-cups.webp'),loadCardImage('/assets/kaapipedia.svg')]);
 if(document.fonts)await Promise.allSettled([document.fonts.load('700 86px Counter'),document.fonts.load('700 44px ML',mal),document.fonts.load('700 35px DM')]);
 const canvas=document.createElement('canvas');
 canvas.width=1080;canvas.height=1350;
 const c=canvas.getContext('2d');
 c.fillStyle='#4cb3e9';c.fillRect(0,0,1080,1350);
 c.fillStyle='#fffaef';
 c.beginPath();c.moveTo(0,1112);
 for(let n=0;n<6;n++)c.quadraticCurveTo(90+180*n,n%2?1146:1078,180+180*n,1112);
 c.lineTo(1080,1350);c.lineTo(0,1350);c.closePath();c.fill();
 c.drawImage(logo,450,58,180,119);
 c.fillStyle='#14284a';c.textAlign='center';c.textBaseline='middle';
 const textLine=(value,y,family,size,width=955)=>{
  c.font='700 '+size+'px '+family;
  if(c.measureText(value).width>width)c.font='700 '+Math.floor(size*width/c.measureText(value).width)+'px '+family;
  c.fillText(value,540,y);
 };
 const display=en.map(line=>line.toUpperCase());
 c.font='700 94px Counter';
 const fontSize=Math.floor(Math.min(94,...display.map(line=>94*945/c.measureText(line).width)));
 display.forEach((line,i)=>textLine(line,278+(i-.5)*fontSize*1.16+53,'Counter',fontSize));
 textLine(mal,490,'ML',45);
 const personalized=personal.to||personal.from||personal.note||personal.result;
 c.drawImage(pair,personalized?212:118,personalized?522:510,personalized?656:844,personalized?437:563);
 if(personal.to||personal.from)textLine([personal.to&&('To '+personal.to),personal.from&&('From '+personal.from)].filter(Boolean).join('  ·  '),993,'ML, DM',39);
 if(personal.note)textLine(personal.note,personal.result?1036:1048,'ML, DM',34);
 textLine(personal.footer||'ഒരു കാപ്പി കുടിച്ചാലോ?',1209,'ML, DM',personal.result?33:52);
 textLine(personal.result?'KAAPIPEDIA  ·  PEOPLE’S COFFEE':'Shall we get a coffee?',1275,'DM',34);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
 if(!blob)throw new Error('PNG export failed');
 return blob;
}
function resetCard(){
 job++;inviteFile=null;
 if(imageUrl){ URL.revokeObjectURL(imageUrl);imageUrl=''; }
 cardImage.removeAttribute('src');cardImage.hidden=true;
 caption.hidden=false;save.hidden=true;save.removeAttribute('href');
 share.hidden=true;
}
const invitationEditor=$('#invite-fields');
const personalInvite=()=>({to:$('#invite-to').value.trim(),from:$('#invite-from').value.trim(),note:$('#invite-note').value.trim()});
function updateInviteText(){
 const message=lines[lineIndex],p=personalInvite();
 captionText=[p.to&&('To '+p.to), message[1],message[0].join(' '),p.note,p.from&&('From '+p.from),'ഒരു കാപ്പി കുടിച്ചാലോ?','Shall we get a coffee?'].filter(Boolean).join('\n');
 caption.textContent=captionText;
 $('#whatsapp-invite').href='https://wa.me/?text='+encodeURIComponent(captionText);
}
async function renderInvite(){
 resetCard();
 const number=job,message=lines[lineIndex];
 updateInviteText();
 copyInvite.querySelector('span').textContent=t('Copy text','പകർത്തുക');
 $('#card-view').setAttribute('aria-busy','true');
 if(!card.open){card.showModal();card.scrollTop=0;}
 try{
  const blob=await makePostcard(message,personalInvite());
  if(number!==job||!card.open)return;
  imageUrl=URL.createObjectURL(blob);
  cardImage.alt=captionText;
  cardImage.src=imageUrl;cardImage.hidden=false;caption.hidden=true;
  save.href=imageUrl;save.hidden=false;
  if(typeof File==='function')inviteFile=new File([blob],save.download,{type:'image/png'});
 }catch{
  // Some local file viewers block canvas export. Text sharing still works.
 }finally{
  if(number===job){
   $('#card-view').setAttribute('aria-busy','false');
   share.hidden=!navigator.share;
  }
 }
}
$('#open-invite').onclick=()=>renderInvite();
let renderDelay;
invitationEditor.onsubmit=e=>{e.preventDefault();clearTimeout(renderDelay);renderInvite();};
invitationEditor.oninput=()=>{
 clearTimeout(renderDelay);job++;updateInviteText();
 save.hidden=true;share.hidden=true;
 $('#card-view').setAttribute('aria-busy','true');
 renderDelay=setTimeout(()=>{if(card.open)renderInvite();},280);
};
card.addEventListener('close',()=>{clearTimeout(renderDelay);resetCard();});
copyInvite.onclick=()=>copyPhrase(copyInvite,captionText);
share.onclick=async()=>{
 let payload={title:'Kaapipedia',text:captionText};
 const imageOnly={files:[inviteFile]};
 if(inviteFile&&navigator.canShare?.(imageOnly))payload=imageOnly;
 try{await navigator.share(payload);}
 catch(error){if(error.name!=='AbortError')await copyPhrase(copyInvite,captionText);}
};


const destinations=$('#destinations');
all('.cup-list a').forEach(a=>a.addEventListener('click',()=>destinations.close()));
all('.cup-list [data-open]').forEach(b=>b.addEventListener('click',()=>{
 destinations.close();
 if(b.dataset.open==='quiz')openQuiz();
 else $('#beans').showModal();
}));
// Give each cup the same response to touch, keyboard activation and mouse clicks.
all('.spot').forEach(spot=>{
 const action=spot.onclick;
 spot.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  if(spot.dataset.dialog)e.preventDefault();
  if(!reduce.matches){
    spot.classList.add('selected-cup');
    setTimeout(()=>spot.classList.remove('selected-cup'),340);
  }
  if(action)action(e);
 };
});
