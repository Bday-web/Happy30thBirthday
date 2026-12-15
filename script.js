
const screens=[...document.querySelectorAll('.screen')];
let current=0;
const dots=document.getElementById('dots'),count=document.getElementById('pageCount');
screens.forEach((_,i)=>{
  const b=document.createElement('button');
  b.className='dot'+(i===0?' active':'');
  b.setAttribute('aria-label','Go to page '+(i+1));
  b.addEventListener('click',()=>showPage(i));
  dots.appendChild(b);
});
function showPage(index){
  current=Math.max(0,Math.min(screens.length-1,index));
  screens.forEach((s,i)=>{
    const active=i===current;
    s.classList.toggle('active',active);
    s.setAttribute('aria-hidden',active?'false':'true');
    if(!active) s.scrollTop=0;
  });
  [...dots.children].forEach((d,i)=>{
    d.classList.toggle('active',i===current);
    d.setAttribute('aria-current',i===current?'page':'false');
  });
  count.textContent=String(current+1).padStart(2,'0')+' / '+String(screens.length).padStart(2,'0');
  document.getElementById('prevBtn').disabled=current===0;
  document.getElementById('nextBtn').disabled=current===screens.length-1;
  document.getElementById('prevBtn').style.opacity=current===0?'.4':'1';
  document.getElementById('nextBtn').style.opacity=current===screens.length-1?'.4':'1';
  document.getElementById('prevBtn').style.pointerEvents=current===0?'none':'auto';
  document.getElementById('nextBtn').style.pointerEvents=current===screens.length-1?'none':'auto';
  window.scrollTo({top:0,behavior:'instant'});
  const activeScreen=screens[current];
  if(activeScreen) activeScreen.scrollTop=0;
}

document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>showPage(current+1)));
document.getElementById('prevBtn').addEventListener('click',()=>showPage(current-1));
document.getElementById('nextBtn').addEventListener('click',()=>showPage(current+1));
document.getElementById('restart').addEventListener('click',()=>showPage(0));

function imageFallback(img,label){
  const box=document.createElement('div');
  box.className='placeholder';
  box.textContent=label;
  img.replaceWith(box);
}
const stories={
 school:{title:'The days of uniforms, friends & dreams',text:'From school corridors to college adventures, every chapter gave you memories, friendships and lessons to carry forever. The laughter, the little dramas, the last-minute plans and the dreams you were building — they all helped shape the amazing woman you are today.'},
 before:{title:'The beautiful days before forever',text:'Before marriage, there were so many little moments that made life special — family time, friendships, laughter and dreams for what was ahead. Those days are a beautiful part of your story, and every memory deserves a place in this little book.'},
 marriage:{title:'A lovely new beginning',text:'Marriage brought a new chapter filled with shared dreams, new responsibilities and countless memories. Through every ordinary day and every special occasion, you keep adding your own colour to the story — one filled with love, patience and togetherness.'},
 mother:{title:'A whole new meaning to love',text:'Then came the beautiful journey of motherhood. You welcomed a little life and discovered a strength and love beyond words. The care, the sleepless nights, the tiny milestones and the endless hugs — every part shows what a wonderful mother you are.'},
 strong:{title:'Strong, brave and unstoppable',text:'You have handled so many roles, faced so many changes and kept moving forward with courage. You show up, you care, you love, you learn — and you do more than you probably give yourself credit for. Never forget how capable and loved you are.'},
 funnyA:{title:'Exhibit A — caught in the moment!',text:'A little evidence that life is best enjoyed with laughter. This moment deserves a place in the family hall of fame. 😂'},
 funnyB:{title:'Exhibit B — no explanation needed!',text:'Some memories are too funny to describe. We will simply treasure this one and promise not to tease you about it… too much. ❤️'},
 funnyC:{title:'Exhibit C — a legendary moment!',text:'A reminder that the best photographs are often the unexpected ones. Keep laughing, because your smile makes every room brighter.'},
 funnyD:{title:'Exhibit D — forever iconic!',text:'One more priceless memory for this little album. You are loved in every pose, every expression and every silly moment. 💗'}
};
const popupItems=[];
document.querySelectorAll('.photo-tile').forEach(tile=>{
  const img=tile.querySelector('img');
  const story=stories[tile.dataset.story]||stories.school;
  popupItems.push({img:img,src:img.getAttribute('src'),alt:img.alt,title:story.title,text:story.text});
});
document.querySelectorAll('.strength-photo img').forEach(img=>{
  popupItems.push({img,src:img.getAttribute('src'),alt:img.alt,title:stories.strong.title,text:stories.strong.text});
});
document.querySelectorAll('.funny-tile').forEach((tile,i)=>{
  const img=tile.querySelector('img');
  const story=stories[['funnyA','funnyB','funnyC','funnyD'][i]];
  popupItems.push({img,src:img.getAttribute('src'),alt:img.alt,title:story.title,text:story.text});
});
let popupIndex=0;
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lightboxImage');
const lbCaption=document.getElementById('lightboxCaption');
const popupTitle=document.getElementById('popupTitle');
function openPopup(index){
  if(!popupItems.length)return;
  popupIndex=(index+popupItems.length)%popupItems.length;
  const item=popupItems[popupIndex];
  lbImg.src=item.src;
  lbImg.alt=item.alt;
  popupTitle.textContent=item.title;
  lbCaption.textContent=item.text;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeBox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src='';
  document.body.style.overflow='';
}
popupItems.forEach((item,i)=>{
  const tile=item.img.closest('.photo-tile,.funny-tile')||item.img.closest('.strength-photo');
  if(tile){tile.addEventListener('click',e=>{e.preventDefault();openPopup(i);});}
  else item.img.addEventListener('click',()=>openPopup(i));
});
document.getElementById('popupPrev').addEventListener('click',()=>openPopup(popupIndex-1));
document.getElementById('popupNext').addEventListener('click',()=>openPopup(popupIndex+1));
document.getElementById('closeLightbox').addEventListener('click',closeBox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeBox();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeBox();
  if(lightbox.classList.contains('open')&&e.key==='ArrowLeft')openPopup(popupIndex-1);
  if(lightbox.classList.contains('open')&&e.key==='ArrowRight')openPopup(popupIndex+1);
});

/* PIN gate: PIN 1612; hint is DDMM. */
const pinInput=document.getElementById('pinInput');
const pinError=document.getElementById('pinError');
function unlock(){
  if(pinInput.value==='1612'){
    document.getElementById('pinGate').classList.add('unlocked');
    document.getElementById('pinGate').style.display='none';
    pinError.textContent='';
    pinInput.blur();
    showPage(0);
  }else{
    pinError.textContent='That PIN is not quite right. Try the birthday date and month (DDMM).';
    pinInput.value='';
    pinInput.focus();
  }
}
document.getElementById('unlockButton').addEventListener('click',unlock);
pinInput.addEventListener('keydown',e=>{if(e.key==='Enter')unlock();});
pinInput.addEventListener('input',()=>{pinInput.value=pinInput.value.replace(/\D/g,'').slice(0,4);});
pinInput.focus();
showPage(0);
