const sheet = document.querySelector('#menu');
const menuButton = document.querySelector('.toggle');
menuButton.addEventListener('click', () => {
  sheet.showModal();
  menuButton.setAttribute('aria-expanded', 'true');
});
sheet.querySelector('.dismiss').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', event => {
  if(event.target === sheet && event.clientX < sheet.getBoundingClientRect().left) sheet.close();
});
sheet.addEventListener('close', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.focus();
});
sheet.addEventListener('keydown', event => {
  if(event.key !== 'Tab') return;
  const items = sheet.querySelectorAll('a,button');
  const first=items[0], last=items[items.length-1];
  if(event.shiftKey && document.activeElement === first){event.preventDefault();last.focus();}
  if(!event.shiftKey && document.activeElement === last){event.preventDefault();first.focus();}
});

const hero=document.querySelector('.hero');
const float=document.querySelector('.float');
const primary=document.querySelector('.closing .primary');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const stems=[...document.querySelectorAll('.stem path')];
let queued=false;
function paint(){
  queued=false;
  const box=primary.getBoundingClientRect();
  const active=hero.getBoundingClientRect().bottom<=0 && (box.top>=innerHeight || box.bottom<=0);
  float.inert=!active;
  float.tabIndex=active?0:-1;
  float.classList.toggle('visible',active);
  for(const path of stems){
    const section=path.closest('section').getBoundingClientRect();
    const progress=Math.max(0, Math.min(1,(innerHeight*.68-section.top)/section.height));
    path.style.strokeDasharray='1';
    path.style.strokeDashoffset=motion.matches?0:1-progress;
  }
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint);}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
motion.addEventListener('change',schedule);
paint();
const heroImage=hero.querySelector('[data-wide-alt]');
if(heroImage){
  const wide=matchMedia('(min-width:850px)');
  const label=()=>{heroImage.alt=wide.matches?heroImage.dataset.wideAlt:heroImage.dataset.mobileAlt;};
  label();wide.addEventListener('change',label);
}
const lightbox=document.querySelector('#lightbox');
if(lightbox){
  let opener;
  for(const link of document.querySelectorAll('.enlarge')){
    link.addEventListener('click',event=>{
      event.preventDefault();
      opener=link;
      const image=new Image();
      image.src=link.href;image.alt=link.querySelector('img').alt;
      lightbox.querySelector('div').replaceChildren(image);
      lightbox.showModal();
    });
  }
  lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('close',()=>opener.focus());
}
