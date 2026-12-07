/* Escuela de Pilotos · visor de núcleos con registro de páginas vistas */
(function(){
  var KEY=document.body.getAttribute('data-key');           // ej. m1_n1
  var MIN_MS=4000;                                           // tiempo mínimo en pantalla para contar como vista
  function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var N=slides.length, cur=0, timer=null;
  var seen=load(KEY+'_seen',[]); if(!Array.isArray(seen))seen=[];
  store(KEY+'_total',N);

  var prog=document.getElementById('prog'),pg=document.getElementById('pg'),where=document.getElementById('where');
  var prev=document.getElementById('prev'),next=document.getElementById('next');

  function markSeen(i){
    if(seen.indexOf(i)<0){seen.push(i);store(KEY+'_seen',seen)}
    if(seen.length>=N)store(KEY+'_done',true);
    buildMenu();renderEnd();
  }
  function show(i){
    i=Math.max(0,Math.min(N-1,i));
    slides[cur].classList.remove('on');cur=i;var s=slides[cur];
    s.classList.add('on');s.scrollTop=0;
    prog.style.width=((cur+1)/N*100)+'%';pg.textContent=(cur+1)+' / '+N;
    where.textContent=s.getAttribute('data-g');
    prev.disabled=cur===0;next.disabled=cur===N-1;
    history.replaceState(null,'','#'+(cur+1));
    store(KEY+'_pos',cur);
    // pausa los videos de otras páginas
    document.querySelectorAll('video').forEach(function(v){if(!s.contains(v))v.pause()});
    clearTimeout(timer);
    var idx=cur;
    if(s.getAttribute('data-end')){markSeen(idx)}
    else timer=setTimeout(function(){markSeen(idx)},MIN_MS);
    buildMenu();renderEnd();
  }
  function missing(){var m=[];for(var i=0;i<N;i++){if(seen.indexOf(i)<0&&!slides[i].getAttribute('data-end'))m.push(i)}return m}
  function renderEnd(){
    var box=document.getElementById('endState');if(!box)return;
    var m=missing();
    if(!m.length){box.innerHTML='<span class="done-badge">✓ Núcleo completo</span><p class="lead">Viste todas las páginas de este núcleo.</p>';return}
    var h='<p class="lead">Te faltan '+m.length+' página'+(m.length>1?'s':'')+' por ver. Para habilitar la evaluación debes ver todas.</p>';
    h+='<button class="btn" data-goto="'+m[0]+'">Ir a la primera que falta ('+(m[0]+1)+')</button>';
    box.innerHTML=h;
    box.querySelector('[data-goto]').onclick=function(){show(+this.getAttribute('data-goto'))};
  }

  prev.onclick=function(){show(cur-1)};next.onclick=function(){show(cur+1)};
  document.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
  var x0=null,y0=null,main=document.getElementById('main');
  main.addEventListener('touchstart',function(e){if(e.target.closest('.tw,video')){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  main.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(cur+(dx<0?1:-1));x0=null},{passive:true});

  var menu=document.getElementById('menu'),list=document.getElementById('menuList');
  function buildMenu(){
    var h='<h4>PÁGINAS · '+Math.min(seen.length,N)+' de '+N+' vistas</h4>';
    slides.forEach(function(s,i){h+='<button class="it'+(i===cur?' cur':'')+(seen.indexOf(i)>=0?' seen':'')+'" data-i="'+i+'"><span>'+(i+1)+'</span>'+s.getAttribute('data-n')+'</button>'});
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

  var start=parseInt(location.hash.slice(1),10);
  start=start>0?start-1:(+load(KEY+'_pos',0)||0);
  slides[0].classList.add('on');show(start);
})();
