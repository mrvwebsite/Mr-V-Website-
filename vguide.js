/* V Guide: a glowing helper cursor that moves around the page, points at things, and can click and type for you.
   Used by the home page, /ai and /study. window.VGuide.run(steps,opts) */
(function(){
if(window.VGuide)return;
const css='#vg-cur{position:fixed;left:0;top:0;z-index:2147483000;width:34px;height:34px;pointer-events:none;opacity:0;transform:translate(-100px,-100px);transition:transform 1s cubic-bezier(.22,.8,.18,1),opacity .3s;will-change:transform}'+
'#vg-cur.on{opacity:1}#vg-cur svg{width:30px;height:30px;display:block;filter:drop-shadow(0 6px 10px rgba(37,99,235,.55))}'+
'#vg-cur::after{content:"";position:absolute;left:-14px;top:-14px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle,rgba(37,99,235,.35),transparent 68%);animation:vgPulse 1.6s ease-in-out infinite}'+
'@keyframes vgPulse{50%{transform:scale(1.5);opacity:.4}}'+
'#vg-cur .lb{position:absolute;left:22px;top:22px;background:#2563eb;color:#fff;font:800 11px/1 Inter,system-ui,sans-serif;padding:4px 8px;border-radius:999px;white-space:nowrap;box-shadow:0 4px 12px rgba(37,99,235,.4)}'+
'.vg-rip{position:fixed;z-index:2147482999;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:3px solid #2563eb;pointer-events:none;animation:vgRip .6s ease-out forwards}'+
'@keyframes vgRip{to{transform:scale(3.2);opacity:0}}'+
'.vg-hl{position:fixed;z-index:2147482998;pointer-events:none;border-radius:14px;border:2px solid rgba(37,99,235,.9);box-shadow:0 0 0 6px rgba(37,99,235,.16),0 0 30px rgba(37,99,235,.35);transition:all .5s cubic-bezier(.22,.8,.18,1)}'+
'#vg-bub{position:fixed;z-index:2147483001;max-width:min(320px,86vw);padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.88);backdrop-filter:blur(18px) saturate(1.6);-webkit-backdrop-filter:blur(18px) saturate(1.6);border:1px solid rgba(255,255,255,.8);box-shadow:0 16px 44px rgba(15,23,42,.22);color:#0f172a;font:600 .95rem/1.5 Inter,system-ui,sans-serif;opacity:0;transform:translateY(6px) scale(.98);transition:opacity .25s,transform .25s;pointer-events:auto}'+
'#vg-bub.on{opacity:1;transform:none}#vg-bub .st{font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#2563eb;margin-bottom:4px}'+
'#vg-bub .bt{display:flex;gap:8px;margin-top:10px;justify-content:flex-end}#vg-bub button{border:0;border-radius:11px;padding:7px 14px;font:800 .85rem Inter,system-ui,sans-serif;cursor:pointer}'+
'#vg-bub .nx{background:#2563eb;color:#fff}#vg-bub .sk{background:rgba(37,99,235,.1);color:#1e40af}';
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let cur,bub,hl,id=0,finish=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function ensure(){
  if(cur)return;
  cur=document.createElement('div');cur.id='vg-cur';cur.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 2l17 8.2-7.2 2.2L10 20 3 2z" fill="#2563eb" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span class="lb">V</span>';
  bub=document.createElement('div');bub.id='vg-bub';hl=document.createElement('div');hl.className='vg-hl';hl.style.opacity='0';
  document.body.append(hl,cur,bub);
}
function find(s){try{return typeof s==='function'?s():document.querySelector(s)}catch(e){return null}}
async function wait(s){for(let i=0;i<12;i++){const e=find(s);if(e&&e.getClientRects().length)return e;await sleep(120)}return null}
function ripple(x,y){const r=document.createElement('div');r.className='vg-rip';r.style.left=x+'px';r.style.top=y+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),700)}
function typeInto(el,text,my){
  return new Promise(async res=>{
    el.focus();let v='';
    for(const ch of text){if(my!==id)return res();v+=ch;
      const set=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value');if(set&&set.set)set.set.call(el,v);else el.value=v;
      el.dispatchEvent(new Event('input',{bubbles:true}));await sleep(38)}
    res();
  });
}
function place(r){
  const w=bub.offsetWidth||300,h=bub.offsetHeight||110,vw=innerWidth,vh=innerHeight;
  let x=r.left+r.width/2-w/2,y=r.bottom+22;
  if(y+h>vh-12)y=r.top-h-22;if(y<12)y=Math.min(vh-h-12,r.bottom+22);
  x=Math.max(12,Math.min(vw-w-12,x));
  bub.style.left=x+'px';bub.style.top=y+'px';
}
const G=window.VGuide={
  active:()=>!!finish,
  stop(){id++;if(cur){cur.classList.remove('on');bub.classList.remove('on');hl.style.opacity='0'}const f=finish;finish=null;if(f)f()},
  /* steps: [{sel, text, title, click, type, value, auto, ms}] */
  async run(steps,opts){
    opts=opts||{};G.stop();ensure();const my=++id;
    cur.classList.add('on');
    const done=new Promise(r=>{finish=r});
    (async()=>{
      for(let i=0;i<steps.length;i++){
        if(my!==id)return;const s=steps[i];
        const el=s.sel?await wait(s.sel):null;
        if(my!==id)return;
        let r;
        if(el){try{el.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}catch(e){}await sleep(380);r=el.getBoundingClientRect()}
        else r={left:innerWidth/2-20,top:innerHeight/2-20,width:40,height:40,right:innerWidth/2+20,bottom:innerHeight/2+20};
        if(my!==id)return;
        const tx=Math.round(r.left+Math.min(r.width*.5,Math.max(24,r.width*.35))),ty=Math.round(r.top+r.height*.55);
        cur.style.transform='translate('+tx+'px,'+ty+'px)';
        hl.style.opacity=el?'1':'0';if(el){hl.style.left=(r.left-6)+'px';hl.style.top=(r.top-6)+'px';hl.style.width=(r.width+12)+'px';hl.style.height=(r.height+12)+'px'}
        await sleep(1050);if(my!==id)return;
        const last=i===steps.length-1,act=!!(s.click||s.type);
        bub.innerHTML=(s.title?'<div class="st">'+s.title+'</div>':'')+'<div>'+(s.text||'')+'</div>'+(s.auto||act&&opts.hands!==false?'':'<div class="bt">'+(last?'':'<button class="sk" data-a="stop">Stop</button>')+'<button class="nx" data-a="next">'+(last?'Done':'Next →')+'</button></div>');
        bub.classList.add('on');place(r);
        if(act&&opts.hands!==false){
          await sleep(900);if(my!==id)return;
          if(s.type&&el){ripple(tx,ty);await typeInto(el,s.value||'',my)}
          if(s.click&&el){ripple(tx,ty);await sleep(160);el.click()}
          await sleep(s.ms||1300);
        }else if(s.auto){await sleep(s.ms||Math.max(1800,String(s.text||'').length*55))}
        else{
          await new Promise(res=>{
            const k=e=>{const b=e.target.closest('[data-a]');if(!b)return;bub.removeEventListener('click',k);if(b.dataset.a==='stop')G.stop();res()};
            bub.addEventListener('click',k);
            const esc=e=>{if(e.key==='Escape'){document.removeEventListener('keydown',esc);G.stop();res()}};document.addEventListener('keydown',esc);
          });
        }
        if(my!==id)return;
        bub.classList.remove('on');
      }
      if(my===id)G.stop();
    })();
    return done;
  }
};
})();
