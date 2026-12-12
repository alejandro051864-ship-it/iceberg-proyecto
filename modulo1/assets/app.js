/* Escuela de Pilotos · visor de núcleos con cumplimiento estricto
   Una página cuenta como vista solo si se cumplen las 3 condiciones:
   1) tiempo mínimo en pantalla (según la cantidad de texto),
   2) recorrerla con el dedo hasta el final,
   3) ver completos los videos que tenga.
   Mientras no se cumplan, el botón "Siguiente" queda bloqueado. */
(function(){
  // si el proceso completo ya terminó, solo se ve la página de felicitación
  try{if(localStorage.getItem('escuela_fin')&&!document.body.hasAttribute('data-prog')){location.replace(location.pathname.split('/modulo')[0]+'/modulo1/');return}}catch(e){}
  var KEY=document.body.getAttribute('data-key');
  function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var N=slides.length, cur=0, tick=null, st=null;
  var seen=load(KEY+'_seen',[]); if(!Array.isArray(seen))seen=[];
  store(KEY+'_total',N);

  var prog=document.getElementById('prog'),pg=document.getElementById('pg'),where=document.getElementById('where');
  var prev=document.getElementById('prev'),next=document.getElementById('next');

  // tiempo mínimo: 6 s + 1 s por cada 25 palabras, máximo 30 s
  function minSecs(s){
    if(s.getAttribute('data-end'))return 0;
    var w=(s.innerText||'').split(/\s+/).length;
    return Math.min(30,6+Math.round(w/25));
  }
  function isSeen(i){return seen.indexOf(i)>=0}
  function firstMissing(){for(var i=0;i<N;i++){if(!isSeen(i)&&!slides[i].getAttribute('data-end'))return i}return -1}
  function contentDone(){return firstMissing()<0}

  function markSeen(i){
    if(!isSeen(i)){seen.push(i);store(KEY+'_seen',seen)}
    if(contentDone()){store(KEY+'_done',true)}
    buildMenu();renderEnd();
  }

  function status(){
    var s=slides[cur];
    if(isSeen(cur)||s.getAttribute('data-end')){next.disabled=cur===N-1;next.textContent='Siguiente ›';pg.textContent=(cur+1)+' / '+N;return}
    var left=Math.max(0,Math.ceil((st.until-Date.now())/1000));
    var vids=[].slice.call(s.querySelectorAll('video'));
    var vidsOk=vids.every(function(v){return v.ended||v.dataset.done==='1'});
    var scrollOk=st.scrolled||(s.scrollHeight-s.clientHeight<=8);
    if(left===0&&scrollOk&&vidsOk){markSeen(cur);clearInterval(tick);next.disabled=cur===N-1;next.textContent='Siguiente ›';pg.textContent=(cur+1)+' / '+N;return}
    next.disabled=true;
    // el tiempo restante no se muestra: solo se indica bajar o ver el video
    if(!scrollOk)next.textContent='⬇ Baja hasta el final';
    else if(!vidsOk)next.textContent='▶ Mira el video';
    else next.textContent='Siguiente ›';
    pg.textContent=(cur+1)+' / '+N;
  }

  function show(i){
    i=Math.max(0,Math.min(N-1,i));
    // no se puede saltar más allá de la primera página pendiente
    var fm=firstMissing(); if(fm>=0&&i>fm)i=fm;
    slides[cur].classList.remove('on');cur=i;var s=slides[cur];
    s.classList.add('on');s.scrollTop=0;
    prog.style.width=((cur+1)/N*100)+'%';
    where.textContent=s.getAttribute('data-g');
    prev.disabled=cur===0;
    history.replaceState(null,'','#'+(cur+1));
    store(KEY+'_pos',cur);
    document.querySelectorAll('video').forEach(function(v){if(!s.contains(v))v.pause()});
    st={until:Date.now()+minSecs(s)*1000,scrolled:false};
    clearInterval(tick);
    if(s.getAttribute('data-end')){markSeen(cur);celebrate()}
    tick=setInterval(status,500);status();
    buildMenu();renderEnd();
  }

  slides.forEach(function(s){
    s.addEventListener('scroll',function(){if(s.scrollTop+s.clientHeight>=s.scrollHeight-24&&st)st.scrolled=true});
  });
  document.querySelectorAll('video').forEach(function(v){
    v.addEventListener('ended',function(){v.dataset.done='1';status()});
  });

  function renderEnd(){
    var box=document.getElementById('endState');if(!box)return;
    var m=firstMissing();
    if(m<0){finishCard(box);return}
    var c=0;for(var i=0;i<N;i++)if(!isSeen(i)&&!slides[i].getAttribute('data-end'))c++;
    box.innerHTML='<h2 style="color:#fff">Aún no terminas</h2><p class="lead">Te faltan '+c+' página'+(c>1?'s':'')+' por completar. No se marca como leído hasta que las completes todas.</p><button class="btn" id="goMiss">Ir a la página '+(m+1)+'</button>';
    document.getElementById('goMiss').onclick=function(){show(m)};
  }

  // pantalla de "¡Has terminado!"
  function celebrate(){renderEnd()}
  function finishCard(box){
    var t=document.body.getAttribute('data-name')||document.title.split(' · ')[0];
    if(box.dataset.shown==='1')return; box.dataset.shown='1';
    box.innerHTML='<div class="finish"><div class="check">✓</div><h2>¡Has terminado '+t+'!</h2><p>Completaste todas las páginas. Quedó marcado como leído en este celular.</p></div>';
  }

  prev.onclick=function(){show(cur-1)};
  next.onclick=function(){if(!next.disabled)show(cur+1)};
  document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'&&!next.disabled)show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
  var x0=null,y0=null,main=document.getElementById('main');
  main.addEventListener('touchstart',function(e){if(e.target.closest('.tw,video')){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  main.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0){if(!next.disabled)show(cur+1)}else show(cur-1)}x0=null},{passive:true});

  var menu=document.getElementById('menu'),list=document.getElementById('menuList');
  function buildMenu(){
    var fm=firstMissing(),done=0;for(var i=0;i<N;i++)if(isSeen(i))done++;
    var h='<p class="cap" style="margin:8px 0">Si una página no se completa (leerla, bajar hasta el final y ver los videos), no se marca como leída.</p><h4>PÁGINAS · '+done+' de '+N+' completas</h4>';
    slides.forEach(function(s,i){var locked=fm>=0&&i>fm;
      h+='<button class="it'+(i===cur?' cur':'')+(isSeen(i)?' seen':'')+'" data-i="'+i+'"'+(locked?' disabled style="opacity:.4"':'')+'><span>'+(i+1)+'</span>'+(locked?'🔒 ':'')+s.getAttribute('data-n')+'</button>'});
    list.innerHTML=h;
    list.querySelectorAll('.it').forEach(function(b){b.onclick=function(){show(+b.getAttribute('data-i'));menu.classList.remove('on')}});
  }
  document.getElementById('openMenu').onclick=function(){menu.classList.add('on');var c=list.querySelector('.cur');if(c)c.scrollIntoView({block:'center'})};
  document.getElementById('closeMenu').onclick=function(){menu.classList.remove('on')};
  menu.addEventListener('click',function(e){if(e.target===menu)menu.classList.remove('on')});

  document.querySelectorAll('[data-quiz]').forEach(function(q){
    q.querySelectorAll('button').forEach(function(b){b.onclick=function(){
      q.querySelectorAll('button').forEach(function(x){x.classList.remove('ok','no')});
      b.classList.add(b.getAttribute('data-ok')==='1'?'ok':'no');
      if(b.getAttribute('data-ok')!=='1')q.querySelector('[data-ok="1"]').classList.add('ok');
      q.querySelector('.fb').style.display='block'}})});


  // ampliar imágenes (tocar para ver en grande; tocar otra vez para acercar)
  var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<button class="x">Cerrar ✕</button><img alt=""><div class="h">Toca la imagen para acercar o alejar</div>';document.body.appendChild(lb);
  document.querySelectorAll('img.zoom').forEach(function(im){im.addEventListener('click',function(){lb.querySelector('img').src=im.src;lb.classList.remove('big');lb.classList.add('on');lb.scrollTop=0})});
  lb.querySelector('.x').onclick=function(){lb.classList.remove('on')};
  lb.querySelector('img').onclick=function(){lb.classList.toggle('big')};
  var start=parseInt(location.hash.slice(1),10);
  start=start>0?start-1:(+load(KEY+'_pos',0)||0);
  slides[0].classList.add('on');show(start);
})();
