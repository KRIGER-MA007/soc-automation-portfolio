// Scroll animations shared by every page. Without this script everything is simply visible.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const all=q=>[...document.querySelectorAll(q)];

// progress bar on the project pages (the home page draws its own)
const bar=document.querySelector('.prog[data-own]');
if(bar){const f=()=>bar.style.transform='scaleX('+scrollY/Math.max(1,root.scrollHeight-innerHeight)+')';addEventListener('scroll',f,{passive:true});f()}

// picture wheel: turns the lab screenshots into a ring you can spin through in one place
document.querySelectorAll('.wheel').forEach(W=>{
  const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  const sv=(t,a,p)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
  const P=[...W.querySelectorAll('figure')].map(f=>{const i=f.querySelector('img');return{...f.dataset,src:i.getAttribute('src'),alt:i.alt,w:+i.getAttribute('width'),h:+i.getAttribute('height'),b:f.dataset.b.split(',').map(Number)}});
  const icons=['M-15-9h9v9h-9zM6-13h9v9h-9zM6 5h9v9h-9zM-6-4H0V-8H6M0-4V9H6','M0-15L16 13H-16ZM0-4V4M0 8.6V9','M-13-11l3 3 5-6M-13 6l3 3 5-6M1-9H15M1 8H15','M-10-15H4L11-8V15H-10ZM4-15V-8H11M-4 1H5M-4 7H5','M15 0A15 15 0 1 1 0-15M-6-1L0 5 14-10'];
  const circle='M14 0A14 14 0 1 1-14 0 14 14 0 1 1 14 0',extra={search:'M6-4A10 10 0 1 1-14-4 10 10 0 1 1 6-4M3.5 3.5L14 14',term:'M-15-12H15V12H-15ZM-9-5l5 5-5 5M1 5H9',user:'M6-8A6 6 0 1 1-6-8 6 6 0 1 1 6-8M-12 14C-12 0 12 0 12 14',shield:'M0-15L13-10V0C13 8 6 13 0 16-6 13-13 8-13 0V-10ZM-5 0l4 4 7-8',clock:circle+'M0-8V0L6 4',lock:'M-11-2H11V14H-11ZM-6-2V-8A6 6 0 0 1 6-8V-2',bars:'M-12 13V2M-4 13V-6M4 13V-1M12 13V-13',none:circle+'M-10 10L10-10',link:icons[0],list:icons[2],doc:icons[3],ok:icons[4]};
  const N=P.length,A=360/N,C=320,R1=306,R0=208,pt=(r,d)=>{const a=d*Math.PI/180;return[(C+r*Math.cos(a)).toFixed(1),(C+r*Math.sin(a)).toFixed(1)]};
  const arc=(r,a,b)=>`M${pt(r,a)}A${r} ${r} 0 0 1 ${pt(r,b)}`;
  const info=mk('div','info'),ring=mk('div','ring'),svg=sv('svg',{viewBox:'0 0 640 640',role:'group','aria-label':'Choose a picture'}),face=mk('button','face');face.type='button';
  let cur=0,timer=0,auto=false,started=false,full=null;
  const slices=P.map((p,i)=>{
    const m=-90+i*A,a=m-A/2+.9,b=m+A/2-.9,g=sv('g',{class:'slice',tabindex:0,role:'button','aria-label':p.t},svg),[tx,ty]=pt((R0+R1)/2-9*Math.sin(m*Math.PI/180),m),r=m*Math.PI/180;
    g.style.cssText=`--x:${(9*Math.cos(r)).toFixed(1)}px;--y:${(9*Math.sin(r)).toFixed(1)}px;--d:${i*.11}s`;
    sv('path',{class:'w',d:arc(R1,a,b)+`L${pt(R0,b)}A${R0} ${R0} 0 0 0 ${pt(R0,a)}Z`},g);sv('path',{class:'edge',d:arc(R1-2,a+.6,b-.6)},g);
    sv('path',{class:'ic',d:extra[p.i]||icons[i],transform:`translate(${tx} ${ty-14})`},g);sv('text',{x:tx,y:+ty+27},g).textContent=p.s;if(p.s.length>7)g.classList.add('long');
    g.addEventListener('click',()=>{stop();pick(i)});
    g.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(e.key==='Enter'||e.key===' '){e.preventDefault();stop();pick(i)}else if(d){e.preventDefault();stop();pick((i+d+N)%N);slices[cur].focus()}});
    return g});
  const box=(p,x,y,w,h)=>{const k=mk('span','key'),[l,t,bw,bh]=p.b;k.style.cssText=`left:${(l/100*p.w-x)/w*100}%;top:${(t/100*p.h-y)/h*100}%;width:${bw/100*p.w/w*100}%;height:${bh/100*p.h/h*100}%`;return k};
  function pick(i){
    cur=i;const p=P[i];slices.forEach((g,k)=>g.setAttribute('aria-pressed',k===i));
    // the card shows a close-up of the part that matters
    const [l,t,bw,bh]=p.b,need=Math.max(p.w*bw/100*1.12,p.h*bh/100*1.1*1.44),w=Math.min(p.w,Math.max(need,Math.min(p.w*.38,p.h*1.44,620))),h=w/1.44,clamp=(v,m)=>m<0?m/2:Math.max(0,Math.min(m,v));
    const x=clamp((l+bw/2)/100*p.w-w/2,p.w-w),y=clamp((t+bh/2)/100*p.h-h/2,p.h-h),im=mk('img');
    im.src=p.src;im.alt=p.alt;im.style.cssText=`width:${p.w/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%`;
    face.replaceChildren(im,box(p,x,y,w,h),mk('span','hint'+((t+bh/2)/100*p.h-y>h*.55?' up':''),'Enlarge'));face.setAttribute('aria-label','Enlarge picture: '+p.alt);
    if(!calm){face.classList.remove('flip');void face.offsetWidth;face.classList.add('flip')}
    const acts=mk('div','acts'),big=mk('button','btn main','See full picture'),go=mk('button','',auto?'Pause':'Play');big.type=go.type='button';
    big.onclick=open;go.onclick=()=>{auto?stop():play();pick(cur)};acts.append(big);if(!calm)acts.append(go);
    info.replaceChildren(mk('p','kind',`Picture ${i+1} of ${N}`),mk('h3','',p.t),mk('p','txt',p.x),acts);
    clearTimeout(timer);if(auto)timer=setTimeout(()=>{if(cur===N-1){auto=false;pick(0)}else pick(cur+1)},4600);
  }
  function play(){auto=true}
  function stop(){auto=false;clearTimeout(timer)}
  function open(){
    stop();const back=full?null:document.activeElement;full&&full.remove();pick(cur);
    const p=P[cur],t=mk('div','top2'),pic=mk('div','pic'),hold=mk('div'),im=mk('img');full=mk('div','full');full.setAttribute('role','dialog');full.setAttribute('aria-label',p.t);
    const b=(x,l,f)=>{const e=mk('button','',x);e.type='button';e.setAttribute('aria-label',l);e.onclick=f;t.append(e);return e};
    t.append(mk('b','',p.s));b('Back','Previous picture',()=>{cur=(cur+N-1)%N;open()});b('Next','Next picture',()=>{cur=(cur+1)%N;open()});
    const shut=()=>{full&&full.remove();full=null;face.focus({preventScroll:true})},x=b('Close','Close picture',shut);
    full.onkeydown=e=>{if(e.key==='Escape')shut()};
    im.src=p.src;im.alt=p.alt;hold.append(im,box(p,0,0,p.w,p.h));pic.append(hold);
    const note=mk('div','note');note.append(mk('p','kind',`Picture ${cur+1} of ${N}`),mk('h3','',p.t),mk('p','',p.x),mk('p','see',p.m));full.append(t,pic,note);W.append(full);
    const fit=Math.min(pic.clientWidth/p.w,pic.clientHeight/p.h,1),zoom=fit<.62&&p.w>p.h;im.style.width=p.w*(zoom?(innerWidth<=760?.7:.8):fit)+'px';
    pic.style.flex='0 1 auto'; // the information sits right under the picture
    if(zoom){const w=im.offsetWidth,q=w*p.h/p.w;pic.tabIndex=0;pic.scrollLeft=Math.min(p.b[0]/100*w-16,(p.b[0]+p.b[2]/2)/100*w-pic.clientWidth/2);pic.scrollTop=(p.b[1]+p.b[3]/2)/100*q-pic.clientHeight/2}
    x.focus({preventScroll:true});
  }
  face.onclick=open;ring.append(svg,face);W.replaceChildren(info,ring);W.classList.add('live');pick(0);
  const begin=()=>{if(started)return;started=true;W.classList.add('in');setTimeout(()=>W.classList.add('ready'),1100);if(!calm){play();pick(0)}};
  if('IntersectionObserver' in window)new IntersectionObserver(l=>{const on=l[0].isIntersecting;if(on)begin();else if(started&&auto&&!full){stop();pick(cur)}},{threshold:.3}).observe(W);else begin();
});

if(!calm&&'IntersectionObserver' in window){
  root.classList.add('anim');
  // rows and list items arrive one after another
  all('tbody,.case ol,.case ul,.shots,#next ul,#learned ul').forEach(g=>[...g.children].forEach((e,i)=>e.style.setProperty('--n',Math.min(i,9))));
  all('.steps li').forEach((e,i)=>e.style.setProperty('--n',i));

  // Splunk searches type themselves
  const type=p=>{
    const full=p.textContent;p.style.minHeight=p.offsetHeight+'px';let n=0;const size=Math.max(2,Math.ceil(full.length/75));
    p.textContent='';const id=setInterval(()=>{n+=size;p.textContent=full.slice(0,n);if(n>=full.length){clearInterval(id);p.style.minHeight=''}},18);
  };
  const enter=e=>{
    if(e.classList.contains('seen'))return;
    e.classList.add('seen');
    if(e.tagName==='PRE')type(e);
    if(e.dataset.play)setTimeout(()=>{e.dataset.k=e.dataset.play;e.classList.add('go')},250);
  };
  const eye=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting||x.boundingClientRect.top<0){enter(x.target);eye.unobserve(x.target)}}),{rootMargin:'0px 0px -14% 0px'});
  all('section>h2,.case h3,.verdict,.case pre,figure,.scroll,.steps,.case ol,.case ul,.shots,#next ul,#learned ul,mark,.solo,.skills a,.time li').forEach(e=>{
    if(e.dataset.k){e.dataset.play=e.dataset.k;delete e.dataset.k}
    eye.observe(e);
  });
}

// opening on the project pages
const boot=document.querySelector('.boot.quick');
if(boot){
  if(calm)boot.remove();
  else{let over=false;const end=()=>{if(over)return;over=true;boot.classList.add('gone');root.classList.add('opened');setTimeout(()=>boot.remove(),600)};
    setTimeout(end,1250);boot.onclick=end;addEventListener('keydown',end,{once:true})}
}
}
