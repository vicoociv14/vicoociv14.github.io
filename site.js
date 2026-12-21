(function(){
'use strict';
var d=document,H=d.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=matchMedia('(max-width: 820px)');
var wins={},z=10,Z=1;[].forEach.call(d.querySelectorAll('.win'),function(w){wins[w.id.slice(2)]=w;});
var dks=[].slice.call(d.querySelectorAll('[data-tog]'));
function sync(act){dks.forEach(function(b){var id=b.getAttribute('data-tog'),open=!wins[id].classList.contains('hide');b.classList.toggle('open',open);b.classList.toggle('act',open&&id===act);b.setAttribute('aria-pressed',String(open));});}
function focusWin(id){if(mob.matches)Object.keys(wins).forEach(function(k){if(k!==id)wins[k].classList.add('hide');});var w=wins[id];w.classList.remove('hide');w.style.zIndex=++z;sync(id);}
function hideWin(id){wins[id].classList.add('hide');sync();}
dks.forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-tog'),w=wins[id];if(mob.matches||w.classList.contains('hide')||+w.style.zIndex<z){focusWin(id);var t=w.querySelector('.ttl');if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}}else hideWin(id);});});
Object.keys(wins).forEach(function(id){var w=wins[id];
 w.addEventListener('pointerdown',function(){if(+w.style.zIndex<z){w.style.zIndex=++z;sync(id);}});
 [].forEach.call(w.querySelectorAll('.l1,.l2'),function(b){b.addEventListener('click',function(e){e.stopPropagation();hideWin(id);});});
 var zm=w.querySelector('.l3');zm.addEventListener('click',function(e){e.stopPropagation();if(mob.matches)return;var p=w.getAttribute('data-pos').split(',');if(w.dataset.max){w.style.left=p[0]+'px';w.style.top=p[1]+'px';w.style.width=p[2]+'px';w.style.height=p[3]+'px';delete w.dataset.max;}else{w.style.left='16px';w.style.top='12px';w.style.width=(innerWidth/Z-32)+'px';w.style.height=(innerHeight/Z-100)+'px';w.dataset.max='1';}});
 var tb=w.querySelector('.tb'),sx,sy,ox,oy,dr=false;
 tb.addEventListener('pointerdown',function(e){if(mob.matches||e.target.closest('button'))return;dr=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;tb.setPointerCapture(e.pointerId);});
 tb.addEventListener('pointermove',function(e){if(!dr)return;w.dataset.moved='1';w.style.left=Math.max(-300,Math.min(innerWidth/Z-140,ox+(e.clientX-sx)/Z))+'px';w.style.top=Math.max(0,Math.min(innerHeight/Z-90,oy+(e.clientY-sy)/Z))+'px';});
 tb.addEventListener('pointerup',function(){dr=false;});tb.addEventListener('dblclick',function(){zm.click();});});
/* projects */
var pj=d.querySelector('.pj'),dt=d.getElementById('dt'),links=[].slice.call(d.querySelectorAll('.ni')),cases=[].slice.call(d.querySelectorAll('.case'));
function show(slug,how){var ok=cases.some(function(c){return c.id===slug;});if(!ok)slug=cases[0].id;cases.forEach(function(c){c.hidden=c.id!==slug;});links.forEach(function(a){a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+slug));});dt.scrollTop=0;
 if(how==='push')history.pushState({slug:slug,pushed:true},'','#'+slug);else if(how==='replace')history.replaceState({slug:slug},'','#'+slug);requestAnimationFrame(reach);}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var slug=a.getAttribute('href').slice(1);focusWin('projects');show(slug,mob.matches?'push':'replace');if(mob.matches)openDt(a);else setDt(true);var t=d.getElementById(slug).querySelector('.t');t.setAttribute('tabindex','-1');t.focus({preventScroll:true});});});
/* phone: the card grows into the case study, see NOTES.md#phone-layout */
var nav=d.querySelector('.nav'),dock=d.querySelector('.dock'),dbar=d.querySelector('.dbar'),dtt=d.querySelector('.dtt'),EASE='cubic-bezier(.23,1,.32,1)';
function cur(){return cases.filter(function(c){return !c.hidden;})[0];}
function cardOf(slug){return links.filter(function(a){return a.getAttribute('href')==='#'+slug;})[0];}
function setDt(on){pj.classList.toggle('show-dt',on);var m=mob.matches&&on,c=cur();H.classList.toggle('dt-open',m);nav.inert=m;dock.inert=m;if(on&&c){dtt.textContent=c.querySelector('.t').textContent;dbar.classList.remove('stuck');}}
function clipOf(el){var w=pj.getBoundingClientRect(),r=el.getBoundingClientRect();return 'inset('+(r.top-w.top)+'px '+(w.right-r.right)+'px '+(w.bottom-r.bottom)+'px '+(r.left-w.left)+'px round 24px)';}
function openDt(a){setDt(true);if(!reduce&&a&&dt.animate)dt.animate([{clipPath:clipOf(a)},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:460,easing:EASE});}
function closeDt(){var c=cur(),a=c&&cardOf(c.id);function done(){setDt(false);if(a)a.focus({preventScroll:true});}
 if(reduce||!a||!dt.animate){done();return;}a.scrollIntoView({block:'nearest'});dt.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:clipOf(a)}],{duration:380,easing:EASE}).onfinish=done;}
dt.addEventListener('click',function(e){var n=e.target.closest('.next');if(n){e.preventDefault();var slug=n.getAttribute('href').slice(1),c=cur(),st=history.state;function go(){show(slug);history.replaceState({slug:slug,pushed:!!(st&&st.pushed)},'','#'+slug);setDt(true);var t=d.getElementById(slug).querySelector('.t');t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}
  if(reduce||!c){go();return;}c.style.opacity=0;setTimeout(function(){c.style.opacity='';go();},200);return;}
 if(e.target.closest('.x')){if(history.state&&history.state.pushed)history.back();else{closeDt();history.replaceState(null,'',location.pathname+location.search);}}});
dt.addEventListener('scroll',function(){if(mob.matches)dbar.classList.toggle('stuck',dt.scrollTop>90);},{passive:true});
var lastY=new WeakMap();[nav].concat([].slice.call(d.querySelectorAll('.wbody'))).forEach(function(sc){sc.addEventListener('scroll',function(){if(!mob.matches)return;var y=sc.scrollTop,p=lastY.get(sc)||0;if(Math.abs(y-p)>6){dock.classList.toggle('min',y>p&&y>80);lastY.set(sc,y);}},{passive:true});});
dks.forEach(function(b){b.addEventListener('click',function(){dock.classList.remove('min');});});
addEventListener('keydown',function(e){if(e.key==='Escape'&&mob.matches&&pj.classList.contains('show-dt'))d.querySelector('.x').click();});
addEventListener('popstate',function(){var h=location.hash.slice(1);if(mob.matches){if(h){focusWin('projects');show(h);setDt(true);}else if(pj.classList.contains('show-dt'))closeDt();}else show(h||cases[0].id);});
/* skills tabs */
var tabs=[].slice.call(d.querySelectorAll('.tabs button'));
function pick(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;d.getElementById(b.getAttribute('aria-controls')).hidden=!on;});reach();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t);});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;e.preventDefault();var n=tabs[(i+k+tabs.length)%tabs.length];pick(n);n.focus();});});
if(tabs.length)pick(tabs[0]);
/* layout: designed at 1440x900, scaled to the screen (see NOTES.md#layout-scaling) */
function fit(){if(mob.matches){d.body.style.zoom='';d.body.style.height='';Z=1;reach();return;}var W=innerWidth,Hh=innerHeight;Z=Math.min(1.6,Math.max(.85,Math.min(W/1440,Hh/900)));d.body.style.zoom=Z;d.body.style.height=Math.floor(Hh/Z)+'px';
 var Wv=W/Z,Hv=Hh/Z,cw=Math.min(Wv,1520),ox=Math.round((Wv-cw)/2),m=20,g=16,top=20,bot=98,aw=cw-2*m-g,ah=Hv-top-bot,pw=Math.round(aw*0.72),rw=aw-pw,x1=ox+m,x2=x1+pw+g;
 function set(id,x,y,w,h){var e=wins[id];if(e.dataset.max||e.dataset.moved)return;e.style.left=x+'px';e.style.top=y+'px';e.style.width=w+'px';e.style.height=h+'px';e.setAttribute('data-pos',[x,y,w,h].join(','));}
 set('projects',x1,top,pw,ah);set('about',x2,top,rw,160);var aH=Math.min(Math.round(ah*0.55),wins.about.querySelector('.wbody').scrollHeight+42);set('about',x2,top,rw,aH);
 set('certs',x2,top+aH+g,rw,160);var room=ah-aH-g,cH=wins.certs.querySelector('.wbody').scrollHeight+42;set('certs',x2,top+aH+g,rw,room-cH<60?room:cH);
 var sx=x1+238,sw=pw-238-28;set('skills',sx,top+48,sw,200);var sb=wins.skills.querySelector('.wbody'),ps=[].slice.call(sb.querySelectorAll('.skp')),was=ps.map(function(p){return p.hidden;}),tall=0;ps.forEach(function(p){ps.forEach(function(q){q.hidden=q!==p;});tall=Math.max(tall,sb.scrollHeight);});ps.forEach(function(p,i){p.hidden=was[i];});set('skills',sx,top+48,sw,Math.min(ah-96,tall+42));reach();}
function atEnd(b){b.classList.toggle('end',b.scrollTop+b.clientHeight>=b.scrollHeight-2);}
[].forEach.call(d.querySelectorAll('.wbody,.nav,.dt'),function(b){b.addEventListener('scroll',function(){atEnd(b);},{passive:true});});
function reach(){d.documentElement.style.setProperty('--ring',Math.max(2,2/Z)+'px');[].forEach.call(d.querySelectorAll('.wbody,.nav,.dt'),function(b){b.classList.toggle('sc',b.scrollHeight>b.clientHeight+1);atEnd(b);});[].forEach.call(d.querySelectorAll('.wbody'),function(b){if(b.querySelector('#dt'))return;if(b.scrollHeight>b.clientHeight+1){b.tabIndex=0;b.setAttribute('role','region');b.setAttribute('aria-label',b.parentNode.querySelector('.ttl').textContent+' content');}else{b.removeAttribute('tabindex');b.removeAttribute('role');b.removeAttribute('aria-label');}});}
function layout(){setDt(false);dock.classList.remove('min');var h=location.hash.slice(1);show(h);if(mob.matches){focusWin('projects');if(h&&d.getElementById(h)){setDt(true);}}else{['projects','about','certs'].forEach(function(k){wins[k].classList.remove('hide');});wins.skills.classList.add('hide');focusWin('projects');}fit();}
mob.addEventListener('change',layout);addEventListener('resize',fit);layout();d.querySelector('.desk').classList.add('ready');
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);addEventListener('load',fit);
})();
