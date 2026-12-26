(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s);},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s));},R=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=function(v,a,b){return Math.max(a,Math.min(b,v));},sm=function(a,b,t){t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t);},root=d.documentElement;
/* top bar and its small menu */
var top=$('.top'),on=null;function bar(){var v=scrollY>40;if(v!==on){on=v;top.classList.toggle('on',v);}}addEventListener('scroll',bar,{passive:true});bar();
var mb=$('.bar');function menu(v){root.classList.toggle('open',v);mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Close menu':'Open menu');}
mb.addEventListener('click',function(e){e.stopPropagation();menu(!root.classList.contains('open'));});d.addEventListener('click',function(e){if(root.classList.contains('open')&&(!e.target.closest('.menu')||e.target.closest('.menu a')))menu(false);});addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open')){menu(false);mb.focus();}});matchMedia('(min-width:1021px)').addEventListener('change',function(){menu(false);});
/* the menu shows which part of the page you are on */
var AT=$$('.at'),SH=AT.map(function(a){return a.nextElementSibling;}),now=-2;function where(){if(!AT.length)return;var y=AT.map(function(a){return a.getBoundingClientRect().top;}),L=innerHeight*.45,k=-1,i;for(i=0;i<y.length;i++)if(y[i]<=L)k=i;var e=SH[SH.length-1].getBoundingClientRect();if(e.bottom<L)k=-1;if(k===now)return;now=k;$$('.top nav a,.menu a').forEach(function(a){a.classList.toggle('here',k>=0&&a.getAttribute('href')==='#'+AT[k].id);});}
if(AT.length){var wr=0;addEventListener('scroll',function(){if(!wr)wr=requestAnimationFrame(function(){wr=0;where();});},{passive:true});addEventListener('resize',where);where();
}
/* near(el,margin,fn): run once when it comes close */
function near(el,m,fn){if(!('IntersectionObserver' in window)){fn();return;}var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting;})){o.disconnect();fn();}},{rootMargin:m});o.observe(el);}
function play(v,no){var p=v.play();if(p&&p.catch)p.catch(no||function(){});}
/* the names of the work, shown on the films while that work is going on */
function tagger(box){var L=$$('.jobs:not(.stay) li',box).map(function(l){return {e:l,a:+l.dataset.a,b:+l.dataset.b,on:false};});return function(t){L.forEach(function(q){var v=t>=q.a&&t<q.b;if(v!==q.on){q.on=v;q.e.classList.toggle('on',v);}});};}
/* a name that would run off a narrow screen is pulled back in */
function fit(){var W=root.clientWidth,J=$$('.jobs li');J.forEach(function(l){l.style.removeProperty('--dx');});J.map(function(l){return l.getBoundingClientRect();}).forEach(function(r,i){if(!r.width||r.right<=0||r.left>=W)return;var x=r.left<8?8-r.left:r.right>W-8?W-8-r.right:0;if(x)J[i].style.setProperty('--dx',x.toFixed(1)+'px');});}
if($('.jobs')){fit();addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);}
$$('.jobs.stay').forEach(function(u){if(!('IntersectionObserver' in window)){u.classList.add('on');return;}new IntersectionObserver(function(e,o){if(e[0].isIntersecting){u.classList.add('on');o.disconnect();}},{threshold:.45}).observe(u.closest('.lead')||u.parentNode);});
/* the film in the header */
var hero=$('.hero');if(hero&&$('video',hero)){(function(){
 var v=$('video',hero),tall=matchMedia('(max-width:700px)'),raf=0,seen=true,B=+v.dataset.build,H=+v.dataset.hold,X=+v.dataset.back,D=v.dataset.dusk.split(',').map(Number),a=[26,63,158],n=[13,33,80],last=-1,tag=tagger(hero);
 function still(){hero.classList.add('still');hero.style.setProperty('--sky','#0D2150');}
 function go(){if(R){still();return;}play(v,still);}
 function pick(){var s=v.dataset[tall.matches?'s':'w'];if(v.getAttribute('src')!==s){v.src=s;v.load();}go();}
 v.addEventListener('playing',function(){hero.classList.remove('still');run();});
 /* the page behind the film gets dark along with it */
 function sky(){raf=0;if(!seen||v.paused)return;var t=v.currentTime;tag(t<B?t:-1);if(t>B)t=t<B+H?B:Math.max(0,B-(t-B-H)*X);var k=Math.round(sm(D[0],D[1],t)*200)/200;if(k!==last){last=k;hero.style.setProperty('--sky','rgb('+a.map(function(c,i){return Math.round(c+(n[i]-c)*k);}).join(',')+')');}raf=requestAnimationFrame(sky);}
 function run(){if(!raf)raf=requestAnimationFrame(sky);}
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)go();else v.pause();}).observe(hero);
 tall.addEventListener('change',pick);pick();
 d.addEventListener('visibilitychange',function(){if(!d.hidden&&seen)go();});
})();}
/* a page header that plays its film once and rests on the last picture */
$$('.lead').forEach(function(m){var v=$('video',m),e=$('.end',m);if($('.street',m)&&'IntersectionObserver' in window)new IntersectionObserver(function(x){m.classList.toggle('on',x[0].isIntersecting);}).observe(m);if(!v)return;if('loop' in v.dataset){if(R)return;v.src=v.dataset[matchMedia('(max-width:700px)').matches?'s':'w'];play(v);new IntersectionObserver(function(x){if(x[0].isIntersecting)play(v);else v.pause();}).observe(m);return;}var tall=matchMedia('(max-width:700px)'),done=false,seen=true;
 function late(){if(e.dataset.src){if(tall.matches&&e.dataset.p)e.src=e.dataset.p;else{e.srcset=e.dataset.srcset;e.src=e.dataset.src;}e.removeAttribute('data-src');}}
 function end(){done=true;late();(e.decode?e.decode().catch(function(){}):Promise.resolve()).then(function(){m.classList.add('done');});}
 if(R){end();return;}v.addEventListener('ended',end);v.addEventListener('playing',function(){setTimeout(late,1500);});v.src=v.dataset[tall.matches?'s':'w'];v.defaultPlaybackRate=v.playbackRate=.8;play(v,end);
 new IntersectionObserver(function(x){seen=x[0].isIntersecting;if(done)return;if(seen)play(v,end);else v.pause();}).observe(m);
});
/* how the boards look after years outside */
$$('.yr input').forEach(function(r){var t=r.closest('section'),own=false,f=0;function set(){t.style.setProperty('--age',(r.value/100).toFixed(2));}r.addEventListener('input',function(){own=true;set();});set();
 if(!R)new IntersectionObserver(function(e,o){if(!e[0].isIntersecting||own)return;o.disconnect();var s=performance.now();(function go(n){if(own)return;var k=clamp((n-s-500)/2600,0,1);r.value=Math.round(100*Math.sin(k*Math.PI)*.999);set();if(k<1)f=requestAnimationFrame(go);else{r.value=0;set();}})(s);},{threshold:.6}).observe(t);
});
/* the room: plays once when you get to it, then stays finished. Tap a step to jump there. */
$$('.film').forEach(function(m){var v=$('video',m),e=$('.end',m),li=$$('.steps li',m),T=v.dataset.at.split(',').map(Number),cap=$('h3',m),rest=cap.textContent,cur=-1,raf=0,vis=false,got=false,done=false,tall=matchMedia('(max-width:700px)');
 function mark(){raf=0;var t=v.currentTime,L=v.duration||99,k=0,i;for(i=0;i<T.length;i++)if(t>=T[i]-.01)k=i;li.forEach(function(x,i){var a=T[i],b=i+1<T.length?T[i+1]:L;x.style.setProperty('--p',done?1:clamp((t-a)/(b-a),0,1).toFixed(3));if(k!==cur)x.classList.toggle('now',i===k);});cur=k;var s=done?rest:$('span',li[k]).dataset.do||rest;if(cap.textContent!==s)cap.textContent=s;if(!v.paused&&!done)raf=requestAnimationFrame(mark);}
 function late(){if(e.dataset.src){if(tall.matches&&e.dataset.p)e.src=e.dataset.p;else{e.srcset=e.dataset.srcset;e.src=e.dataset.src;}e.removeAttribute('data-src');}}
 function end(){done=true;late();(e.decode?e.decode().catch(function(){}):Promise.resolve()).then(function(){if(done)m.classList.add('done');});if(!raf)mark();}
 function go(){if(got&&vis&&!done)play(v,end);}
 v.addEventListener('playing',function(){if(!raf)raf=requestAnimationFrame(mark);});v.addEventListener('seeked',function(){if(!raf)mark();});v.addEventListener('ended',end);
 near(m,'100% 0px',function(){late();if(R){end();cur=-1;v.currentTime=0;li.forEach(function(x,i){x.style.setProperty('--p',1);x.classList.toggle('now',i===T.length-1);});return;}v.preload='auto';v.src=v.dataset[tall.matches?'s':'w'];v.defaultPlaybackRate=v.playbackRate=.78;got=true;go();});
 new IntersectionObserver(function(x){vis=x[0].isIntersecting;if(vis)go();else if(!v.paused)v.pause();},{threshold:.45}).observe(m);
 li.forEach(function(x,i){$('button',x).addEventListener('click',function(){if(!got||!v.readyState)return;done=false;m.classList.remove('done');v.currentTime=T[i]+.01;vis=true;go();});});
});
/* the names of the work, and the list beside the film, keep pace with it */
$$('.film,.lead').forEach(function(m){var v=$('video',m);if(!v)return;var tag=tagger(m),G=(m.classList.contains('lead')?[]:$$('.grow li',m.parentNode)).map(function(l){return {e:l,a:+l.dataset.a};}),raf=0;if(!G.length&&!$('.jobs',m))return;
 function f(){raf=0;var d=m.classList.contains('done'),t=v.currentTime,on=!!v.currentSrc;tag(d||!on?-1:t);G.forEach(function(q){q.e.classList.toggle('on',d||(on&&t>=q.a));});if(!v.paused&&!d)raf=requestAnimationFrame(f);}
 ['playing','seeked','pause','ended'].forEach(function(n){v.addEventListener(n,function(){if(!raf)f();});});new MutationObserver(function(){if(!raf)f();}).observe(m,{attributes:true,attributeFilter:['class']});});
/* small screens: the list under the room comes in line by line when you reach it */
$$('.did,.fix').forEach(function(l){if(R)return;l.classList.add('wait');near($('ul',l)||l,'0px 0px -15% 0px',function(){l.classList.remove('wait');l.classList.add('seen');});});
/* the house cut open: one picture per step, fading into the next */
$$('.cut').forEach(function(c){var I=$$('img',c),li=$$('.steps li',c),at=0,tm=0,seen=false,own=false;
 function late(){I.forEach(function(i){if(i.dataset.src){i.srcset=i.dataset.srcset;i.src=i.dataset.src;i.removeAttribute('data-src');}});}
 function go(n){if(n===at)return;var a=I[at],b=I[n];late();(b.decode?b.decode().catch(function(){}):Promise.resolve()).then(function(){I.forEach(function(i){i.classList.remove('was');i.style.zIndex=0;});a.classList.remove('on');a.classList.add('was');b.style.zIndex=1;if(b.animate&&!R)b.animate([{opacity:0},{opacity:1}],{duration:650,easing:'linear'});b.classList.add('on');setTimeout(function(){a.classList.remove('was');},660);});at=n;c.dataset.at=n;li.forEach(function(l,i){l.classList.toggle('now',i===n);l.classList.toggle('past',i<n);});}
 function tick(){clearTimeout(tm);if(!seen||own||R)return;tm=setTimeout(function(){if(at<I.length-1){go(at+1);tick();}},at===0?3200:3600);}
 li.forEach(function(l,i){$('button',l).addEventListener('click',function(){own=true;clearTimeout(tm);go(i);});});
 c.dataset.at=0;near(c,'80% 0px',late);new IntersectionObserver(function(e){seen=e[0].isIntersecting;tick();},{threshold:.5}).observe(c);
});
/* snowfall: little clumps of snow, soft and slow far away, bigger and blurred close up, with the wind changing its mind */
$$('.fall').forEach(function(c){if(R){c.remove();return;}var x=c.getContext('2d'),F=[],W=0,H=0,dp=Math.min(devicePixelRatio||1,1.5),raf=0,on=false,l=0,im=new Image(),ok=false;im.onload=function(){ok=true;if(on)run();};
 function add(z,near){var s=near?18+Math.random()*24:1.8+Math.pow(z,2.4)*11;F.push({x:Math.random()*(W+80)-40,y:Math.random()*(H+60)-30,s:s,v:near?95+Math.random()*50:18+s*7.5,r:Math.random()*6.28,w:(Math.random()-.5)*(near?.7:1.3),p:Math.random()*6.28,k:Math.random()*8|0,b:near?2:s<4.5?1:0,a:near?.2+Math.random()*.2:.5+z*.45,z:near?1.5:.35+z*.65});}
 function size(){var w=c.clientWidth,h=c.clientHeight;if(w===W&&Math.abs(h-H)<90)return;W=w;H=h;c.width=W*dp;c.height=H*dp;F=[];var n=Math.round(Math.min(W<700?340:760,W*H/1500));for(var i=0;i<n;i++)add(Math.random(),0);for(i=0;i<Math.round(W/125);i++)add(1,1);}
 function f(t){raf=0;if(!on||!ok)return;var dt=Math.min(.05,(t-l)/1000),T=t/1000,g=12*Math.sin(T*.17)+9*Math.sin(T*.41+1.7)+10;l=t;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);for(var i=0;i<F.length;i++){var q=F[i];q.y+=q.v*dt;q.x+=(g*q.z+Math.sin(T*.9+q.p)*9*q.z)*dt;q.r+=q.w*dt;if(q.y>H+40){q.y=-40;q.x=Math.random()*(W+80)-40;}if(q.x>W+45)q.x=-45;if(q.x<-45)q.x=W+45;var s=q.s*dp*1.5;x.globalAlpha=q.a*(.22+.78*(W>700?clamp((q.x/W-.3)/.2,0,1):clamp((q.y/H-.27)/.16,0,1)));var a=Math.cos(q.r)*s,b=Math.sin(q.r)*s;x.setTransform(a/128,b/128,-b/128,a/128,q.x*dp,q.y*dp);x.drawImage(im,q.k*128,q.b*128,128,128,-64,-64,128,128);}raf=requestAnimationFrame(f);}
 function run(){l=performance.now();if(!raf)raf=requestAnimationFrame(f);}
 near(c,'60% 0px',function(){im.src='img/flakes.webp';});new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on){size();run();}}).observe(c);addEventListener('resize',function(){if(on)size();});});
/* build your deck: the yard stays put, only the deck changes */
var deck=$('.deck:not(.dress)');if(deck){(function(){
 var st={b:'cedar',r:'alu',s:'f',p:'0',n:'0',f:'0'},im=$$('.bit span',deck),B=['cedar','pt','ipe','brown','gray'],face=0,tok=0,N={b:{cedar:'Cedar boards',pt:'Pressure-treated boards',ipe:'Dark hardwood boards',brown:'Brown composite boards',gray:'Gray composite boards'},r:{alu:'black aluminum railing',cable:'cable railing',glass:'glass railing',wood:'white railing'},s:{f:'stairs in front',w:'wide stairs in front',a:'steps across the whole front'}};
 function url(q){return 'img/deck/'+[q.r,q.s,q.p,q.n].join('-')+'.webp';}
 function put(e,src){var i=e.firstChild;if(i.getAttribute('src')!==src)i.src=src;i.style.top=-100*B.indexOf(st.b)+'%';return i;}
 function words(){return N.b[st.b]+', '+N.r[st.r]+', '+N.s[st.s]+(st.p==='1'?', with a pergola':'')+(st.f==='1'?(st.p==='1'?' and a fire pit':', with a fire pit'):'');}
 function say(){deck.dataset.words=words();deck.dataset.boards=st.b;}
 function late(){$$('[data-src]',deck).forEach(function(i){i.src=i.dataset.src;i.removeAttribute('data-src');});}
 function warm(){if(navigator.connection&&navigator.connection.saveData)return;['r','s'].forEach(function(k){Object.keys(N[k]).forEach(function(v){if(v!==st[k]){var q=Object.assign({},st);q[k]=v;new Image().src=url(q);}});});['p','n'].forEach(function(k){var q=Object.assign({},st);q[k]=st[k]==='1'?'0':'1';new Image().src=url(q);});}
 function ready(l){return Promise.all(l.map(function(i){return i.decode?i.decode().catch(function(){}):Promise.resolve();}));}
 function show(){var t=++tok,m=new Image();m.onload=function(){if(t!==tok)return;late();ready([m].concat(st.n==='1'?[$('.night',deck)]:[],st.f==='1'?[$(st.n==='1'?'.fn':'.fd',deck)]:[])).then(function(){if(t!==tok)return;var a=im[face],b=im[1-face];b.style.zIndex=2;a.style.zIndex=1;b.style.transition='none';b.style.opacity=0;put(b,url(st));b.offsetWidth;b.style.transition='';b.style.opacity=1;face=1-face;setTimeout(function(){if(t===tok){a.style.transition='none';a.style.opacity=0;}},660);deck.classList.toggle('n',st.n==='1');deck.classList.toggle('f',st.f==='1');warm();});};m.src=url(st);say();}
 deck.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k,v=b.dataset.v;if(b.dataset.t){v=st[k]===b.dataset.v?b.dataset.t:b.dataset.v;}if(st[k]===v)return;st[k]=v;$$('[data-k="'+k+'"]',deck).forEach(function(o){o.setAttribute('aria-pressed',(o.dataset.v===v)+'');});if(b.dataset.t2)$('[data-now="b"]',deck).textContent=b.dataset.t2;show();});
 say();near(deck,'100% 0px',function(){put(im[0],url(st));im[0].style.opacity=1;setTimeout(function(){late();warm();},900);});
 /* the first time you get here the deck puts itself together, then it is yours to change */
 var rise=$('.rise',deck),bit=$('.bit',deck);if(rise&&!R&&'IntersectionObserver' in window&&!(navigator.connection&&navigator.connection.saveData)){(function(){var seen=false,go=false,off=false,tag=tagger(bit);
  function name(){if(off){tag(-1);return;}tag(rise.currentTime);requestAnimationFrame(name);}
  function quit(){if(off)return;off=true;rise.classList.remove('on');setTimeout(function(){rise.pause();rise.remove();},620);}
  near(deck,'160% 0px',function(){rise.preload='auto';rise.src=rise.dataset.src;rise.addEventListener('loadeddata',function(){if(seen){off=true;rise.remove();return;}rise.classList.add('on');});rise.addEventListener('error',quit);});
  rise.addEventListener('ended',quit);deck.addEventListener('click',function(e){if(e.target.closest('[data-k]'))quit();});
  new IntersectionObserver(function(e,o){var r=e[0].intersectionRatio;if(r>0)seen=true;if(off){o.disconnect();return;}if(r>=.85&&rise.classList.contains('on')&&!go){go=true;rise.playbackRate=.78;play(rise,quit);name();o.disconnect();}},{threshold:[0,.05,.85]}).observe(bit);
 })();}
})();}
/* cars go by while the street is on screen */
var town=$('.town');if(town&&'IntersectionObserver' in window)new IntersectionObserver(function(e){town.classList.toggle('on',e[0].isIntersecting);},{rootMargin:'80px'}).observe(town);
/* dress up the room: same idea as the deck, one picture per choice */
var dress=$('.dress');if(dress){(function(){
 var st={c:'green',e:'beams',w:'0',n:'0'},sm_=matchMedia('(max-width:700px)'),im=$$('.bit span',dress),face=0,tok=0,W={c:{green:'Evergreen shelves',navy:'Navy shelves',white:'White shelves',clay:'Clay shelves',wood:'Walnut shelves'},e:{flat:'a flat ceiling',beams:'wood beams',coffer:'a coffered ceiling'},w:{0:'plain walls',1:'wainscoting'}};
 function url(q){return 'img/room/'+[q.c,q.e,q.w,q.n].join('-')+(sm_.matches?'s':'')+'.webp';}
 function put(e,src){var i=e.firstChild;if(i.getAttribute('src')!==src)i.src=src;}
 function say(){dress.dataset.words=W.c[st.c]+', '+W.e[st.e]+', '+W.w[st.w];}
 function warm(){if(navigator.connection&&navigator.connection.saveData)return;[['c','green'],['c','navy'],['c','white'],['c','clay'],['c','wood'],['e','flat'],['e','beams'],['e','coffer'],['w','0'],['w','1'],['n','0'],['n','1']].forEach(function(z){if(st[z[0]]!==z[1]){var q=Object.assign({},st);q[z[0]]=z[1];new Image().src=url(q);}});}
 function show(){var t=++tok,m=new Image();m.onload=function(){if(t!==tok)return;(m.decode?m.decode().catch(function(){}):Promise.resolve()).then(function(){if(t!==tok)return;var a=im[face],b=im[1-face];b.style.zIndex=2;a.style.zIndex=1;b.style.transition='none';b.style.opacity=0;put(b,url(st));b.offsetWidth;b.style.transition='';b.style.opacity=1;face=1-face;setTimeout(function(){if(t===tok){a.style.transition='none';a.style.opacity=0;}},660);dress.classList.toggle('n',st.n==='1');warm();});};m.src=url(st);say();}
 dress.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k,v=b.dataset.v;if(st[k]===v)return;st[k]=v;$$('[data-k="'+k+'"]',dress).forEach(function(o){o.setAttribute('aria-pressed',(o.dataset.v===v)+'');});if(b.dataset.t2)$('[data-now="c"]',dress).textContent=b.dataset.t2;show();});
 say();near(dress,'100% 0px',function(){put(im[0],url(st));im[0].style.opacity=1;setTimeout(warm,900);});
})();}
/* commercial: one picture per kind of building */
$$('.kind').forEach(function(c){var I=$$('.scene img',c),T=$$('.tabs button',c),L=$$('.lists ul',c),at=0;
 function late(){I.forEach(function(i){if(i.dataset.src){i.srcset=i.dataset.srcset;i.src=i.dataset.src;i.removeAttribute('data-src');}});}
 function go(n){if(n===at)return;var a=I[at],b=I[n];late();at=n;T.forEach(function(t,i){t.setAttribute('aria-selected',(i===n)+'');});L.forEach(function(l,i){l.classList.toggle('on',i===n);});(b.decode?b.decode().catch(function(){}):Promise.resolve()).then(function(){if(at!==n)return;I.forEach(function(i){i.classList.remove('was','on');i.style.zIndex=0;});a.classList.add('was');b.style.zIndex=1;b.classList.add('on');if(b.animate&&!R)b.animate([{opacity:0},{opacity:1}],{duration:600,easing:'linear'});setTimeout(function(){a.classList.remove('was');},620);});}
 T.forEach(function(t,i){t.addEventListener('click',function(){go(i);});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=(i+d+T.length)%T.length;T[n].focus();go(n);}});});near(c,'80% 0px',late);
});
/* the request: four short steps. Their own mail or text app sends it. */
var f=$('.card');if(f){(function(){
 var P=$$('.pane',f),L=$$('.prog li',f),V=$$('.var',f),bk=$('.bk',f),nx=$('.nx',f),tx=$('.tx',f),em=$('.em',f),note=$('.note',f),at=0,job='',built='',E=f.elements;
 /* what we ask for each kind of job. t: line on the tile, h and s: heading of the details step, q: [question, answers, pick more than one] */
 var ASK={
 'Deck':{t:'New, bigger or rebuilt, with stairs and railings',h:'Let\u2019s build your deck.',s:'We handle all of it, from the framing to the railing. Tap what fits.',q:[['What are we doing?',['Building a new one','Making mine bigger','Replacing an old one','Fixing what\u2019s there']],['About how big?',['Under 200 sq ft','200 to 400','Over 400','Not sure']],['How high off the ground?',['A step or two','About waist high','Second floor','Not sure']],['Boards',['Pressure-treated','Cedar','Hardwood','Composite','Not sure']],['What goes with it?',['Stairs','Railings','Pergola','Porch','Patio or pavers','Fire pit'],1]]},
 'Ice or water damage':{t:'Ice dams, roof leaks, wet ceilings and walls',h:'Let\u2019s get you dry.',s:'We take the ice off, fix the leak and put the room back together.',q:[['Is water coming in right now?',['Yes','No']],['What are you seeing?',['Ice along the gutters','Dripping ceiling','Stains','Sagging ceiling','Wet walls','Wet floors'],1],['What should we take care of?',['Ice off the roof','Roof edge','Attic insulation','Ceilings and walls','Floors and trim','All of it'],1],['Has it happened before?',['First time','Most winters','Not sure']]]},
 'Renovation or carpentry':{t:'Kitchens, baths, additions, trim and built-ins',h:'Let\u2019s plan your renovation.',s:'We do the whole job, from bare studs to the last piece of trim.',q:[['Where is the work?',['Kitchen','Bathroom','Basement','Living room','Bedroom','Addition','Whole house','Outside'],1],['What needs doing?',['Framing','Wiring and pipes','Insulation','Drywall','Paint','Floors','Trim','Built-ins','Doors and stairs','Siding'],1],['What\u2019s it like now?',['Lived in, needs an update','Unfinished','Already torn out','Damaged']],['How far along are you?',['Just an idea','Have drawings','Ready to start']]]},
 'Commercial':{t:'Stores, restaurants, schools and hospitals',h:'Let\u2019s talk about your building.',s:'We\u2019ve done this for stores, restaurants, schools and hospitals.',q:[['What is it?',['Store','Restaurant','School','Hospital','Office','Something else']],['What kind of job?',['Full build-out','Renovation','Addition','Repair']],['What needs doing?',['Walls and ceilings','Floors','Lighting','Kitchen and counters','Bathrooms','Shelving and checkouts','Storefront'],1],['About how big?',['Under 1,500 sq ft','1,500 to 5,000','Over 5,000','Not sure']],['Staying open while we work?',['Yes','No','Not open yet']]]},
 'Job supervision':{t:'We run the crews and check the work for you',h:'Let us run it for you.',s:'We line up the crews, check the work and keep the job moving.',q:[['What kind of job?',['House','Addition','Store or restaurant','School or hospital']],['How far along is it?',['Planning it','Ready to start','Already going','Stalled']],['Do you have crews already?',['Yes','Some of them','No, bring yours']],['What should we run?',['The whole job','Scheduling the crews','Checking the work'],1]]},
 'Something else':{t:'You name it. Tell us and we\u2019ll take a look',h:'You name it.',s:'Tell us what you have in mind, big or small.',q:[['What is it closest to?',['Building something new','Fixing something','Changing what\u2019s there','Not sure']],['Where is it?',['Inside','Outside','Both']]]}};
 function asks(q){return q.map(function(a){return '<div class="ask" role="group" aria-label="'+a[0]+'" data-q="'+a[0]+'"'+(a[2]?' data-m':'')+'><p>'+a[0]+(a[2]?'<small>Pick all that fit</small>':'')+'</p><div>'+a[1].map(function(x){return '<button type="button" aria-pressed="false">'+x+'</button>';}).join('')+'</div></div>';}).join('');}
 function head(i,h,s){$('legend',P[i]).innerHTML=h+'<small>'+s+'</small>';}
 V.forEach(function(v){var h=asks(ASK[v.dataset.j].q);if(v.dataset.j==='Something else')v.insertAdjacentHTML('afterbegin',h);else v.innerHTML=h;});
 $$('.tiles button',f).forEach(function(b){$('span',b).innerHTML='<b>'+b.dataset.j+'</b><small>'+ASK[b.dataset.j].t+'</small>';});
 head(0,'What can we do for you?','Pick the closest one. We\u2019ll ask the right questions from there.');head(2,'When and where?','Tell us where it is so we can come take a look.');head(3,'How do we reach you?','We\u2019ll call you back to set up a visit, then give you a price.');
 function say(t,ok){note.classList.toggle('ok',!!ok);note.textContent=t||'';}
 function mine(r){return $$('.ask',r).filter(function(g){return !(built&&job==='Deck'&&g.dataset.q==='Boards');});}
 function picks(r){return mine(r).map(function(g){return $$('[aria-pressed=true]',g).map(function(b){return b.textContent;}).join(', ');}).filter(Boolean);}
 function groups(r){return mine(r).map(function(g){var a=$$('[aria-pressed=true]',g).map(function(b){return b.textContent;}).join(', ');return a?g.dataset.q.replace(/\?$/,'')+': '+a:'';}).filter(Boolean);}
 function vr(){return V.filter(function(v){return v.dataset.j===job;})[0];}
 function val(k){return (E[k]&&E[k].value||'').trim();}
 function slip(){var s={job:job,det:job?picks(vr()).concat(job==='Something else'&&val('other')?[val('other')]:[],(job==='Deck'||job==='Renovation or carpentry')&&built?[built]:[]).join('. '):'',when:picks(P[2]).join(''),where:val('address'),who:[val('name'),val('phone')].filter(Boolean).join(', ')};var n=0;Object.keys(s).forEach(function(k){var e=$('[data-s="'+k+'"]',f);e.textContent=s[k];e.parentNode.classList.toggle('no',!s[k]);if(s[k])n++;});$('.slip',f).classList.toggle('has',n>0);}
 var pn=$('.panes',f),mt;
 function go(n,quiet){var h0=pn.offsetHeight;at=clamp(n,0,3);P.forEach(function(p,i){p.classList.toggle('on',i===at);p.disabled=i!==at;});L.forEach(function(l,i){l.classList.toggle('now',i===at);l.classList.toggle('ok',i<at);});bk.hidden=at===0;nx.hidden=at===3;tx.hidden=em.hidden=at!==3;say('');
  if(!quiet&&!R){clearTimeout(mt);pn.classList.remove('mv');pn.style.height='';var h1=P[at].offsetHeight;pn.classList.add('mv');pn.style.height=h0+'px';pn.offsetHeight;pn.style.height=h1+'px';mt=setTimeout(function(){pn.classList.remove('mv');pn.style.height='';},480);}
  if(!quiet){var r=f.getBoundingClientRect();if(r.top<70)scrollBy({top:r.top-80,behavior:R?'auto':'smooth'});}}
 function pick(j){job=j;head(1,ASK[j].h,ASK[j].s);$$('.tiles button',f).forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.j===j)+'');});V.forEach(function(v){v.classList.toggle('on',v.dataset.j===j);});slip();}
 f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.j){pick(b.dataset.j);say('');setTimeout(function(){if(at===0)go(1);},R?0:260);return;}
  var g=b.closest('.ask');if(g){var on=b.getAttribute('aria-pressed')==='true';if(!('m' in g.dataset))$$('button',g).forEach(function(o){o.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed',(!on)+'');say('');if(/water coming/.test(g.dataset.q)&&!on&&b.textContent==='Yes'){note.classList.remove('ok');note.innerHTML='Don\u2019t wait on a form. <a href="tel:+17818449129">Call 781-844-9129</a>';}slip();return;}
  if(b===bk){go(at-1);return;}
  if(b===nx){if(at===0&&!job){say('Pick one to keep going.');return;}go(at+1);}
 });
 f.addEventListener('input',function(e){e.target.classList.remove('bad');slip();});
 f.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();if(at<3)nx.click();else em.click();}});
 f.addEventListener('submit',function(e){e.preventDefault();var by=(e.submitter&&e.submitter.value)||'mail',miss=['name','phone','email'].filter(function(k){var bad=k==='email'?!/^\S+@\S+\.\S+$/.test(val(k)):!val(k);E[k].classList.toggle('bad',bad);return bad;});
  if(miss.length){var w=miss.map(function(k){return {name:'name',phone:'phone number',email:'email'}[k];}),z=w.pop();say(miss[0]==='email'&&val('email')?'Check your email address. Something looks off.':'Add your '+(w.length?w.join(', ')+' and ':'')+z+' so we can get back to you.');E[miss[0]].focus();return;}
  var rows=['Job: '+(job||'Not picked')].concat(job?groups(vr()):[],job==='Something else'&&val('other')?[val('other')]:[],(job==='Deck'||job==='Renovation or carpentry')&&built?['Built on the site: '+built]:[],groups(P[2]),val('address')?['Where: '+val('address')]:[],val('message')?['Notes: '+val('message')]:[],['','Name: '+val('name'),'Phone: '+val('phone')],val('email')?['Email: '+val('email')]:[],groups(P[3])),b=rows.join('\n');
  if(by==='text'){say('It\u2019s filled in and waiting in your messages app. Press send there.',true);location.href='sms:+17818449129?&body='+encodeURIComponent(b);return;}
  var sub='Quote request'+(job?': '+job:'');
  function mail(){say('It\u2019s filled in and waiting in your email app. Press send there.',true);location.href='mailto:joe@pacegeneralcontracting.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(b);}
  if(!f.dataset.send||!window.fetch){mail();return;}
  /* straight to Pace's inbox; if that can't get through, their own email app opens with it filled in, so nothing is lost */
  var o={_subject:sub,_template:'table',_captcha:'false',_honey:val('_honey'),Name:val('name'),Phone:val('phone'),email:val('email')};rows.forEach(function(l){var m=l.match(/^([^:]{2,60}): ([\s\S]+)$/);if(m){if(!/^(Name|Phone|Email)$/.test(m[1]))o[m[1]]=m[2];}else if(l)o.Details=l;});
  var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort();},12000);em.disabled=tx.disabled=bk.disabled=true;say('Sending\u2026',true);
  fetch(f.dataset.send,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o),signal:ac?ac.signal:undefined}).then(function(r){return r.json();}).then(function(a){if(String(a.success)!=='true')throw 0;done();},function(){throw 0;}).catch(mail).then(function(){clearTimeout(tm);em.disabled=tx.disabled=bk.disabled=false;});});
 function done(){var n=val('name').split(/\s+/)[0],t=d.createElement('div');t.className='thanks';t.tabIndex=-1;t.innerHTML='<img class="i3" src="img/s-supervision.svg" alt="" width="64" height="64"><h3></h3><p></p>';$('h3',t).textContent='Got it, '+n+'. Thank you.';$('p',t).textContent='We\u2019ll call you at '+val('phone')+' to set up a time to come take a look.';P.forEach(function(p){p.classList.remove('on');});pn.appendChild(t);say('');$('.ctl',f).hidden=true;f.classList.add('sent');t.focus({preventScroll:true});}
 $$('[data-deck]').forEach(function(a){a.addEventListener('click',function(){built=deck.dataset.words;pick('Deck');var w={cedar:'Cedar',pt:'Pressure-treated',ipe:'Hardwood',brown:'Composite',gray:'Composite'}[deck.dataset.boards],g=$$('.ask',vr()).filter(function(q){return q.dataset.q==='Boards';})[0];$$('button',g).forEach(function(b){b.setAttribute('aria-pressed',(b.textContent===w)+'');});slip();go(1,true);});});
 $$('[data-ask]').forEach(function(a){a.addEventListener('click',function(){built='';pick(a.dataset.ask);go(1,true);});});
 $$('[data-room]').forEach(function(a){a.addEventListener('click',function(){built=dress.dataset.words;pick('Renovation or carpentry');go(1,true);});});if(f.dataset.job)pick(f.dataset.job);go(0,true);slip();
})();}
})();
