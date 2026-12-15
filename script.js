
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
  const pageNav=document.querySelector('.nav-controls');
  if(pageNav && screens[current] && pageNav.parentElement!==screens[current]) screens[current].appendChild(pageNav);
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
 school:{title:'The days of uniforms, friends & dreams',text:'From school corridors to college adventures, these years gave you friendships, laughter and stories that will always make us smile. Through every little drama, last-minute plan and big dream, you were becoming the wonderful woman and sister we are so proud of today.'},
 before:{title:'The beautiful days before forever',text:'Before the wedding bells, there were family moments, dear friendships, silly laughs and dreams for the future. Those memories are precious pieces of your journey, and they will always be part of the story we love celebrating.'},
 marriage:{title:'A lovely new beginning',text:'Marriage opened a new chapter of shared dreams, little traditions and a life built together. May the everyday moments, the celebrations and the challenges all keep bringing you closer and filling your home with warmth.'},
 mother:{title:'A whole new meaning to love',text:'Motherhood brought a love bigger than words and showed just how much tenderness and strength your heart holds. In every cuddle, milestone, late night and little smile, there is a beautiful reminder of the loving mother you are.'},
 strong:{title:'Strong, brave and unstoppable',text:'You have taken on so many roles, faced changes with courage and kept showing up with love. You care deeply, keep learning and give so much of yourself. I hope you see even a little of the strength and goodness everyone who loves you sees.'},
 funnyA:{title:'Exhibit A — caught in the moment!',text:'A little proof that the best family memories are the ones that make us laugh until our cheeks hurt. This one deserves a place in our hall of fame. 😂'},
 funnyB:{title:'Exhibit B — no explanation needed!',text:'Some memories need no explanation. We will treasure this one forever and promise to tease you about it only a little. ❤️'},
 funnyC:{title:'Exhibit C — a legendary moment!',text:'The most unexpected photos often become the most loved memories. Keep laughing, sis — your smile makes every room brighter.'},
 funnyD:{title:'Exhibit D — forever iconic!',text:'One more priceless memory for our album. Every pose, every expression and every silly moment is part of the sister we adore. 💗'}
};

/* Photo popup navigation stays within the page where the photo was opened.
   The final Next action returns to that page instead of jumping to another page. */
let popupItems=[];
let popupIndex=0;
let popupReturnPage=0;
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lightboxImage');
const lbCaption=document.getElementById('lightboxCaption');
const popupTitle=document.getElementById('popupTitle');
const popupPrev=document.getElementById('popupPrev');
const popupNext=document.getElementById('popupNext');



function renderPopup(){
  const item=popupItems[popupIndex];
  lbImg.src=item.src;
  lbImg.alt=item.alt;
  popupTitle.textContent=item.title;
  lbCaption.textContent=item.text;
  popupPrev.disabled=popupIndex===0;
  popupPrev.style.visibility=popupIndex===0?'hidden':'visible';
  popupNext.textContent=popupIndex===popupItems.length-1?'Back to page ↩':'Next photo →';
}
function openPopup(items,index,returnPage){
  if(!items.length)return;
  popupItems=items;
  popupIndex=index;
  popupReturnPage=returnPage;
  renderPopup();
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
function nextPopup(){
  if(popupIndex>=popupItems.length-1){
    closeBox();
    showPage(popupReturnPage);
    return;
  }
  popupIndex++;
  renderPopup();
}
function prevPopup(){
  if(popupIndex<=0)return;
  popupIndex--;
  renderPopup();
}
function pagePhotoItems(page){
  const items=[];
  page.querySelectorAll('.photo-tile img').forEach(img=>{
    const key=img.closest('.photo-tile')?.dataset.story||'school';
    const story=stories[key]||stories.school;
    items.push({src:img.getAttribute('src'),alt:img.alt,title:story.title,text:story.text});
  });
  page.querySelectorAll('.strength-photo img').forEach(img=>{
    items.push({src:img.getAttribute('src'),alt:img.alt,title:stories.strong.title,text:stories.strong.text});
  });
  page.querySelectorAll('.funny-tile img').forEach((img,i)=>{
    const story=stories[['funnyA','funnyB','funnyC','funnyD'][i]]||stories.funnyA;
    items.push({src:img.getAttribute('src'),alt:img.alt,title:story.title,text:story.text});
  });
  return items;
}
screens.forEach(page=>{
  page.querySelectorAll('.photo-tile,.strength-photo,.funny-tile').forEach(tile=>{
    tile.addEventListener('click',e=>{
      e.preventDefault();
      const items=pagePhotoItems(page);
      const image=tile.matches('img')?tile:tile.querySelector('img');
      const clickedSrc=image?.getAttribute('src');
      const index=Math.max(0,items.findIndex(item=>item.src===clickedSrc));
      openPopup(items,index,Number(page.dataset.page)-1);
    });
  });
});
popupPrev.addEventListener('click',prevPopup);
popupNext.addEventListener('click',nextPopup);
document.getElementById('closeLightbox').addEventListener('click',closeBox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeBox();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeBox();
  if(lightbox.classList.contains('open')&&e.key==='ArrowLeft')prevPopup();
  if(lightbox.classList.contains('open')&&e.key==='ArrowRight')nextPopup();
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
