(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var SH={clutch:['Clutch','<rect x="30" y="70" width="180" height="90" rx="8" fill="FILL"/><path d="M30 80l90 40 90-40" stroke="#D4AF6A" stroke-width="3" fill="none"/><circle cx="120" cy="118" r="6" fill="#D4AF6A"/>'],frame:['Frame bag','<path d="M50 80h140l-12 90H62z" fill="FILL"/><path d="M60 80c0-34 120-34 120 0" stroke="#D4AF6A" stroke-width="5" fill="none"/><circle cx="112" cy="58" r="6" fill="#D4AF6A"/><circle cx="128" cy="58" r="6" fill="#D4AF6A"/>'],minau:['Minaudière','<path d="M74 70h92l16 100H58z" fill="FILL" stroke="#D4AF6A" stroke-width="3"/><path d="M74 70l46 30 46-30" stroke="#D4AF6A" stroke-width="2" fill="none"/><circle cx="120" cy="100" r="5" fill="#ECD5A3"/>'],cross:['Crossbody','<rect x="60" y="90" width="120" height="80" rx="14" fill="FILL"/><path d="M60 100L20 10M180 100L220 10" stroke="#D4AF6A" stroke-width="3" stroke-dasharray="4 4"/><path d="M60 110h120" stroke="#D4AF6A" stroke-width="2"/>'],top:['Top handle','<rect x="44" y="90" width="152" height="84" rx="6" fill="FILL"/><path d="M86 90c0-50 68-50 68 0" stroke="#D4AF6A" stroke-width="6" fill="none"/><rect x="108" y="100" width="24" height="12" rx="2" fill="#D4AF6A"/>']};
var OC=[['minau','clutch','Black tie calls for a minaudière or a hard framed clutch.'],['clutch','frame','A slim clutch keeps the table uncluttered.'],['cross','frame','A small crossbody keeps your hands free for greetings.'],['clutch','cross','Quiet, compact and easy to hold on your lap.'],['top','cross','A structured top handle feels polished by day.']];
var TONE=[['#D4AF6A','Metallic gold','Gold or deep red adds light to black.'],['#C9B9AE','Pearl','Pale pearl or gold flatters rich jewel shades.'],['#6E1F2B','Oxblood','A deep shade grounds soft pastels.'],['#141114','Black satin','Black satin sharpens neutrals.'],['#ECD5A3','Pale gold','Pick a solid shade drawn from the print.']];
var VOL=[30,20,8,8,12,40],NAMES=['Phone','Card holder','Lipstick','Keys','Compact','Sunglasses'],CAP={clutch:70,frame:85,minau:45,cross:110,top:140};var o=0,t=0,car={0:1,1:1,2:1};
function oc(){var shape=OC[o][0],need=0,list=[];Object.keys(car).forEach(function(k){if(car[k]){need+=VOL[k];list.push(NAMES[k].toLowerCase());}});if(need>CAP[shape])shape=OC[o][1];if(need>CAP[shape])shape='cross';
 var col=TONE[t];$('oc-svg').innerHTML=SH[shape][1].replace('FILL',col[0]);$('oc-s').textContent=SH[shape][0];$('oc-n').textContent=col[1]+' '+SH[shape][0].toLowerCase();$('oc-t').textContent=OC[o][2]+' '+col[2];
 var pct=Math.min(100,Math.round(need/CAP[shape]*100));$('oc-f').style.width=pct+'%';$('oc-x').textContent=list.length?('Fits '+list.join(', ')+' at about '+pct+'% of capacity.'+(pct>85?' A snug fit: consider leaving one item behind.':'')):'Choose what you need to carry.';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('oc-svg')){grp('oc-a',function(v){o=+v;},oc);grp('oc-b',function(v){t=+v;},oc);[].slice.call(document.querySelectorAll('#oc-c button')).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');car[b.dataset.v]=b.classList.contains('on')?1:0;oc();});});oc();}
var MAT=[{w:'Wipe with a dry soft cloth',c:'Condition with a light leather balm',p:'Use a water resistant spray',cm:[3,6],cc:'#7A3A2A'},{w:'Brush gently with a suede brush',c:'Refresh the nap with a suede eraser',p:'Reapply suede protector',cm:[2,5,8,11],cc:'#8C6A4E'},{w:'Check for marks and loose threads',c:'Spot clean with a barely damp cloth',p:'Air in a dry room',cm:[4,10],cc:'#C9B9AE'},{w:'Polish with a microfibre cloth',c:'Clean with a patent cleaner',p:'Store wrapped apart from other bags',cm:[3,9],cc:'#4A4448'},{w:'Check beads and clasp',c:'Have loose beads secured by a repairer',p:'Store flat in tissue',cm:[6],cc:'#D4AF6A'}];
var m=0,f=1,cl=0,MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function cr(){var M=MAT[m],cm=M.cm.slice();if(cl===1&&m===0)cm=[2,4,6,8,10,12];if(cl===1&&m===1)cm=[1,3,5,7,9,11];var freq=['Monthly','Weekly','After every use'][f];
 $('cr-cal').innerHTML=MO.map(function(n,i){var h=f===2?70:f===1?50:28;var on=cm.indexOf(i+1)>=0;return '<div><i><b style="height:'+(h+(on?26:0))+'%;background:'+(on?'#D4AF6A':M.cc)+'"></b><em'+(on?' class="on"':'')+'></em></i>'+n+'</div>';}).join('');
 var tips=[['Routine',freq+': '+M.w.toLowerCase()+'.'],['Deeper care',M.c+' in '+cm.map(function(x){return MO[x-1];}).join(', ')+'.'],['Protection',M.p+(cl===2?', and add silica packets to its dust bag in humid weather':'')+'.'],['Storage','Stuff with acid free tissue and keep upright in a breathable dust bag.']];
 $('cr-l').innerHTML=tips.map(function(x,i){return '<li style="animation-delay:'+(i*70)+'ms"><b>'+x[0]+'</b><span>'+x[1]+'</span></li>';}).join('');}
if($('cr-cal')){grp('cr-a',function(v){m=+v;},cr);grp('cr-b',function(v){f=+v;},cr);grp('cr-c',function(v){cl=+v;},cr);cr();}
})();
