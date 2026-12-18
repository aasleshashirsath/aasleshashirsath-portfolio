(function(){
var root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,dot=document.getElementById('dot');
var tx=innerWidth*.72,ty=innerHeight*.18,gx=tx,gy=ty,cx=tx,cy=ty;
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cx=tx;cy=ty;root.style.setProperty('--cx',cx+'px');root.style.setProperty('--cy',cy+'px');
 if(fine){dot.style.opacity=1;dot.style.transform='translate('+tx+'px,'+ty+'px)'}});
(function loop(){gx+=(tx-gx)*.06;gy+=(ty-gy)*.06;root.style.setProperty('--mx',gx+'px');root.style.setProperty('--my',gy+'px');requestAnimationFrame(loop)})();
if(fine){document.body.classList.add('cur');
 document.querySelectorAll('a,button,[data-m]').forEach(function(el){el.addEventListener('mouseenter',function(){dot.classList.add('big')});el.addEventListener('mouseleave',function(){dot.classList.remove('big')})});
 document.querySelectorAll('.btn.r').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})})}
document.querySelectorAll('.tile').forEach(function(t){
 t.addEventListener('mouseenter',function(){dot.style.setProperty('--dc',getComputedStyle(t).getPropertyValue('--c'))});
 t.addEventListener('mouseleave',function(){dot.style.removeProperty('--dc')})});
var tip=document.getElementById('tip');
function pos(x,y){tip.style.left=Math.min(Math.max(x,135),innerWidth-135)+'px';tip.style.top=y+'px';tip.classList.toggle('below',y<110)}
function show(el,x,y){tip.innerHTML='<em>'+el.dataset.p+'</em>'+el.dataset.m;pos(x,y);tip.classList.add('on')}
document.querySelectorAll('[data-m]').forEach(function(el){
 if(!el.hasAttribute('href'))el.setAttribute('tabindex','0');
 el.addEventListener('mouseenter',function(e){show(el,e.clientX,e.clientY)});
 el.addEventListener('mousemove',function(e){pos(e.clientX,e.clientY)});
 el.addEventListener('mouseleave',function(){tip.classList.remove('on')});
 el.addEventListener('focus',function(){var b=el.getBoundingClientRect();show(el,b.left+b.width/2,b.top)});
 el.addEventListener('blur',function(){tip.classList.remove('on')});
 el.addEventListener('click',function(){if(!fine){var b=el.getBoundingClientRect();show(el,b.left+b.width/2,b.top);setTimeout(function(){tip.classList.remove('on')},2600)}})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)});
})();


(function(){var fs=document.querySelectorAll('.fb'),ts=document.querySelectorAll('#p-work .tile'),ct=document.getElementById('count');
fs.forEach(function(b){b.addEventListener('click',function(){fs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f,n=0;
ts.forEach(function(t){var m=f==='all'||t.dataset.cat===f;t.classList.toggle('off',!m);if(m){n++;t.classList.add('in');t.classList.remove('pp');void t.offsetWidth;t.classList.add('pp')}});
ct.textContent=n+(n===1?' project':' projects')})})})();


var PR={},IMG={},VID="",ORD=[];
(function(){var P={home:'p-home',work:'p-work',about:'p-about'},toast=document.getElementById('toast'),dot=document.getElementById('dot'),tt;
function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}
function render(k){var p=PR[k],nk=ORD[(ORD.indexOf(k)+1)%ORD.length],n=PR[nk],h='<div class="pj"><div class="phead" style="padding-top:150px"><div class="wrap"><p class="lbl" style="color:var(--mu);margin-bottom:18px">'+p.k+'</p><h1 class="pg">'+p.t+'</h1><p class="lead">'+p.d+'</p><div class="pf">';
 p.f.forEach(function(x){h+='<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'});
 h+='</div><img class="pimg" src="'+IMG[p.hero]+'" alt="'+p.t+' cover">';
 var x=p.s[0];h+='<div class="ps"><h2>'+x[0]+'</h2><p>'+x[1]+'</p></div>';
 h+='<div class="cstack">';if(p.v)h+='<video src="'+VID+'" controls muted loop playsinline poster="'+IMG.uc2+'"></video>';p.g.forEach(function(g){h+='<img class="pimg" src="'+IMG[g[0]]+'" alt="'+g[1]+'" loading="lazy">'});h+='</div>';h+='<a class="nx" href="#'+nk+'" style="--nc:'+n.c+'"><small>Next project</small><h3>'+n.t+' →</h3></a></div></div></div>';
 var el=document.getElementById('proj');el.innerHTML=h;document.getElementById('p-project').style.setProperty('--cc',p.c)}
function route(top){var h=(location.hash||'#home').slice(1),pr=PR[h];if(!pr&&!P[h])h='home';
 document.querySelectorAll('.page').forEach(function(x){x.classList.remove('on')});
 document.getElementById(pr?'p-project':P[h]).classList.add('on');
 if(pr){render(h);dot.style.setProperty('--dc',pr.c)}else dot.style.removeProperty('--dc');document.body.classList.toggle('onp',!!pr);
 var cur=pr?'work':h;document.querySelectorAll('nav [data-r]').forEach(function(a){if(a.dataset.r===cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(top!==false)window.scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',function(){var w=document.getElementById('wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');setTimeout(route,330);setTimeout(function(){w.classList.remove('go')},850)});
var TH={oncofolio:"oncofolio-thumbnail.jpg",uncovered:"uncovered-thumbnail.jpg",koshvi:"koshvi-thumbnail.jpg",gokkoland:"gokkoland-thumbnail.jpg"};
document.querySelectorAll('.tile').forEach(function(t){var k=t.dataset.k,im=t.querySelector('.im');if(TH[k]){im.style.backgroundImage='url('+TH[k]+')';im.classList.add('has');if(k==='uncovered')im.classList.add('fit')}});
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;
 if(a.dataset.r){e.preventDefault();if(location.hash!=='#'+a.dataset.r)location.hash=a.dataset.r;else window.scrollTo({top:0,behavior:'smooth'});return}
 if(a.dataset.sc){e.preventDefault();var t=a.dataset.sc==='contact'?document.querySelector('.page.on .contact'):document.getElementById(a.dataset.sc);if(t)t.scrollIntoView({behavior:'smooth'});return}
 if(a.hasAttribute('data-resume')){e.preventDefault();say('Resume coming soon.');return}
 if(a.getAttribute('href')==='#'){e.preventDefault();say('Add your link here.')}});
route(false)})();
(function(){var dot=document.getElementById('dot'),prog=document.getElementById('prog'),lb=document.getElementById('lb');
document.addEventListener('mouseover',function(e){var t=e.target.closest('#up,.tile,.back,.navback,.nx,.pgal img,.pgal video,.pimg'),big=e.target.closest('a,button,[data-m],.pgal img,.pgal video,.pimg');
 dot.classList.toggle('big',!!big);dot.textContent=t?(t.matches('.tile')?'View':t.matches('.back,.navback')?'Back':t.matches('.nx')?'Next':t.matches('video')?'Play':t.matches('#up')?'Top':'Zoom'):''});
document.addEventListener('mousemove',function(e){var t=e.target.closest('.tile');if(!t)return;var im=t.querySelector('.im'),r=t.getBoundingClientRect();im.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');im.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg')});
document.addEventListener('mouseout',function(e){var t=e.target.closest('.tile');if(t&&!t.contains(e.relatedTarget)){var im=t.querySelector('.im');im.style.setProperty('--rx','0deg');im.style.setProperty('--ry','0deg')}});
var E=['🐶','🎧','📚','🔍','☁️','🪷','🍜','✈️'];
document.addEventListener('click',function(e){
 if(e.target.closest('.ini'))E.forEach(function(c,i){var s=document.createElement('span'),a=i/E.length*6.283+Math.random()*.5,d=90+Math.random()*90;s.className='bs';s.textContent=c;s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.setProperty('--r',(Math.random()*80-40)+'deg');document.body.appendChild(s);setTimeout(function(){s.remove()},1200)});
 var i=e.target.closest('.pgal img,.pimg');if(i&&window.__drag)return;if(i){lb.querySelector('img').src=i.src;lb.classList.add('on')}else if(e.target.closest('#lb'))lb.classList.remove('on')});
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
var ly=scrollY,v=0;
(function loop(){var dy=scrollY-ly;ly=scrollY;v+=(Math.abs(dy)-v)*.12;var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
 var rate=1+Math.min(v/6,5);document.querySelectorAll('.banner div,.mqt').forEach(function(el){var a=el.getAnimations&&el.getAnimations()[0];if(a)a.playbackRate+=(rate-a.playbackRate)*.15});
 requestAnimationFrame(loop)})();
})();

(function(){var gd=null;document.addEventListener('pointerdown',function(e){var g=e.target.closest('.pgal');if(g&&e.pointerType==='mouse')gd={g:g,x:e.clientX,l:g.scrollLeft,m:0}});
addEventListener('pointermove',function(e){if(!gd)return;var dx=e.clientX-gd.x;gd.m=Math.max(gd.m,Math.abs(dx));gd.g.scrollLeft=gd.l-dx});
addEventListener('pointerup',function(){if(gd){window.__drag=gd.m>6;gd=null;setTimeout(function(){window.__drag=false},60)}})})();

(function(){var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var ICON={'🐶':'<g fill="#f1e9da" stroke="none"><ellipse cx="50" cy="66" rx="18" ry="14"/><circle cx="25" cy="44" r="8"/><circle cx="41" cy="30" r="8"/><circle cx="59" cy="30" r="8"/><circle cx="75" cy="44" r="8"/></g>','🎧':'<path d="M20 62V50a30 30 0 0 1 60 0v12"/><rect x="14" y="58" width="14" height="26" rx="6"/><rect x="72" y="58" width="14" height="26" rx="6"/>','🔍':'<circle cx="43" cy="43" r="24"/><path d="M61 61l24 24"/>','📚':'<path d="M50 30c-9-7-23-9-36-6v52c13-3 27-1 36 6 9-7 23-9 36-6V24c-13-3-27-1-36 6zM50 30v52"/>','☁️':'<path d="M26 70a15 15 0 0 1 2-30 22 22 0 0 1 42-4 17 17 0 0 1 4 34z"/>','🍜':'<path d="M14 52h72a36 32 0 0 1-72 0zM36 38c-5-7 5-9 0-17M52 38c-5-7 5-9 0-17M68 38c-5-7 5-9 0-17"/>','🪷':'<path d="M50 80C30 72 20 54 28 36c11 6 19 17 22 44zM50 80c20-8 30-26 22-44-11 6-19 17-22 44zM50 80C41 60 41 40 50 22c9 18 9 38 0 58zM14 64c10 14 24 18 36 16M86 64C76 78 62 82 50 80"/>','✈️':'<path d="M12 52L88 20 62 82 47 60zM47 60L88 20"/>','📷':'<rect x="14" y="34" width="72" height="46" rx="9"/><circle cx="50" cy="57" r="15"/><path d="M36 34l5-10h18l5 10"/>'};
function stamp(e,c,l,i){var m='',k;for(k=0;k<8;k++)m+='<circle cx="'+(10+20*k)+'" cy="0" r="6"/><circle cx="'+(10+20*k)+'" cy="200" r="6"/>';for(k=0;k<10;k++)m+='<circle cx="0" cy="'+(10+20*k)+'" r="6"/><circle cx="160" cy="'+(10+20*k)+'" r="6"/>';
 var t=e==='Aa'?'<text x="80" y="106" font-size="62" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="700" fill="#f1e9da">Aa</text>':'<g transform="translate(34 42) scale(.92)" fill="none" stroke="#f1e9da" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+(ICON[e]||'')+'</g>';
 return '<svg viewBox="0 0 160 200" aria-hidden="true"><defs><mask id="sm'+i+'"><rect width="160" height="200" fill="#fff"/><g fill="#000">'+m+'</g></mask></defs><rect width="160" height="200" fill="#f1e9da" mask="url(#sm'+i+')"/><rect x="14" y="14" width="132" height="148" fill="'+c+'"/>'+t+'<text x="80" y="182" font-size="14" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="700" fill="#1c1a1b">'+l+'</text></svg>'}
var SET={hero:{w:124,l:[['🐶','#8a6a4a','Dogs',.04,.04,-7],['🎧','#a80f1f','Playlists',.55,0,6],['🔍','#2a2a2d','Thrillers',.16,.5,5],['☁️','#3d6fd6','Skies',.6,.48,-6]]},
about:{w:150,l:[['🐶','#8a6a4a','Dogs',.03,.04,-6],['🎧','#a80f1f','Playlists',.2,.38,5],['🔍','#2a2a2d','Thrillers',.38,.02,-4],['📚','#6b2352','Books',.55,.4,7],['☁️','#3d6fd6','Skies',.72,.03,-8],['🍜','#b5532a','Street food',.86,.42,4],['🪷','#d2406a','Culture',.05,.62,6],['✈️','#2c8a55','Places',.36,.66,-5],['Aa','#1c1a1b','Type',.68,.68,3]]}};
var wst=document.querySelector('.wst');if(wst)wst.innerHTML=stamp('','#3a3a3e','at work',777).replace('<text x="80" y="182"','<image href="at-work.jpg" x="14" y="14" width="132" height="148" preserveAspectRatio="xMidYMin slice"/><text x="80" y="182"');
// skills playground
var play=document.getElementById('play');
if(play){var fig='<svg viewBox="0 0 38 57" width="26" height="38"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff"/></svg>';
 var ic=function(a,bg,fg,n,x,y){return{h:'<span class="ib"><span class="ic" style="background:'+bg+';color:'+fg+'">'+a+'</span></span>',a:n,fx:x,fy:y}},pp=function(t,x,y){return{h:'<span class="ib pp">'+t+'</span>',fx:x,fy:y}};
 var IT=[ic('Ai','#330000','#ff9a00','Illustrator',.12,.3),ic('Ps','#001e36','#31a8ff','Photoshop',.3,.64),ic('Ae','#00005b','#9999ff','After Effects',.5,.28),ic('Id','#49021f','#ff3366','InDesign',.68,.62),ic(fig,'#1e1e1e','#fff','Figma',.86,.3)];
 var mx=-9999,my=-9999;
 IT.forEach(function(it,i){var el=document.createElement('div');el.className='pl';el.innerHTML=it.h;el.style.setProperty('--dl',-i*.45+'s');if(it.a){el.setAttribute('role','img');el.setAttribute('aria-label',it.a)}it.el=el;it.r=Math.random()*10-5;el._it=it;play.appendChild(el)});
 function place(it){it.el.style.transform='translate('+it.x+'px,'+it.y+'px) translate(-50%,-50%) rotate('+it.r+'deg)'}
 function lay(){var w=play.clientWidth,h=play.clientHeight;if(!w)return;IT.forEach(function(it){it.hx=it.fx*w;it.hy=it.fy*h;if(it.x===undefined){it.x=it.hx;it.y=it.hy;it.vx=it.vy=0}if(reduce){it.x=it.hx;it.y=it.hy}place(it)})}
 new ResizeObserver(lay).observe(play);
 play.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=play.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
 play.addEventListener('pointerleave',function(){mx=-9999});
 play.addEventListener('pointerdown',function(e){var el=e.target.closest('.pl');if(!el)return;var it=el._it,r=play.getBoundingClientRect();it.drag=true;el.setPointerCapture(e.pointerId);
  function mv(ev){it.x=Math.max(0,Math.min(r.width,ev.clientX-r.left));it.y=Math.max(0,Math.min(r.height,ev.clientY-r.top));it.vx=it.vy=0;place(it)}
  function up(){it.drag=false;it.hx=it.x;it.hy=it.y;it.fx=it.x/play.clientWidth;it.fy=it.y/play.clientHeight;el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up)}
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up)});
 if(!reduce)(function tick(){if(play.clientWidth)IT.forEach(function(it){if(it.drag||it.x===undefined)return;var dx=it.x-mx,dy=it.y-my,d=Math.hypot(dx,dy)||1;if(d<150){var f=(150-d)/150*2.6;it.vx+=dx/d*f;it.vy+=dy/d*f}it.vx+=(it.hx-it.x)*.035;it.vy+=(it.hy-it.y)*.035;it.vx*=.83;it.vy*=.83;it.x+=it.vx;it.y+=it.vy;place(it)});requestAnimationFrame(tick)})()}
// notes deck
var dk=document.getElementById('deck');
if(dk){var N=[['Last 2 a.m. Google search','Add yours here. The stranger, the better.'],['Rabbit hole of the month','Where did curiosity take you this time?'],['A random fact I can’t stop sharing','The one you tell everyone at dinner.'],['On repeat right now','A song, an album or a questionable playlist.'],['Design hot take','Something you’d say out loud and stand by.']],cs=[],dn=document.getElementById('dn'),busy=false;
 N.forEach(function(n,i){var c=document.createElement('div');c.className='nc';c.innerHTML='<h4>'+n[0]+'</h4><p>'+n[1]+'</p>';c._i=i;dk.appendChild(c);cs.push(c)});
 function lo(){cs.forEach(function(c,i){c.style.zIndex=N.length-i;c.style.transform='translate('+i*12+'px,'+i*9+'px) rotate('+((i%2?1:-1)*i*2.2)+'deg)';c.style.opacity=i<4?1:0});dn.textContent=cs[0]._i+1}
 lo();dk.addEventListener('click',function(){if(busy)return;busy=true;var t=cs.shift();t.style.zIndex=99;t.style.transform='translate(130%,-20px) rotate(14deg)';lo();setTimeout(function(){cs.push(t);lo();busy=false},380)})}
// back to top
var up=document.getElementById('up');addEventListener('scroll',function(){up.classList.toggle('on',scrollY>500)},{passive:true});up.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
})();


(function(){var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.tile').forEach(function(t){var im=t.querySelector('.im');t.addEventListener('mousemove',function(e){var r=im.getBoundingClientRect();im.style.setProperty('--gx',(e.clientX-r.left)+'px');im.style.setProperty('--gy',(e.clientY-r.top)+'px')})});
var f=document.querySelector('.tile.feat .im');
if(f&&!calm)addEventListener('scroll',function(){var r=f.getBoundingClientRect(),p=(r.top+r.height/2-innerHeight/2)/innerHeight*-40;f.style.backgroundPosition='center calc(50% + '+Math.max(-30,Math.min(30,p))+'px)'},{passive:true});
})();