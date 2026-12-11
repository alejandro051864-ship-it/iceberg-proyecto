/* Academia Iceberg · barra de navegación común.
   Uso: <script src="(ruta)/assets/nav.js" data-sec="inicio|escuela|padrino|continua" data-modo="completo|compacto" defer></script>
   Se inserta en el <header> de la página (o en el elemento con data-nav-host).
   Para agregar una sección nueva, súmala a SECCIONES. */
(function(){
  var me=document.currentScript;
  var base=new URL('..',me.src).href;              // raíz del sitio
  var sec=me.getAttribute('data-sec')||'';
  var modo=me.getAttribute('data-modo')||'completo';
  var SECCIONES=[
    {id:'inicio',  t:'Inicio',             url:''},
    {id:'escuela', t:'Escuela de Pilotos', url:'modulo1/'},
    {id:'padrino', t:'Plan Padrino',       url:'plan-padrino/',       pronto:true},
    {id:'continua',t:'Formación continua', url:'formacion-continua/', pronto:true}
  ];

  var css=document.createElement('style');
  css.textContent=
  '.anav{display:flex;align-items:center;gap:4px;margin-left:auto}'+
  '.anav a{color:#DCE8F7;text-decoration:none;font-size:14px;font-weight:600;padding:8px 12px;border-radius:10px;white-space:nowrap}'+
  '.anav a:hover{background:rgba(255,255,255,.1);color:#fff}'+
  '.anav a.on{background:rgba(0,156,206,.25);color:#fff;box-shadow:inset 0 -2px 0 #009CCE}'+
  '.anav a small{font-size:10.5px;font-weight:700;color:#F5B700;margin-left:5px}'+
  '.anav-btn{display:none;align-items:center;gap:6px;margin-left:auto;background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:10px;padding:8px 11px;font:inherit;font-size:14px;cursor:pointer;flex:none}'+
  '.anav-btn i{display:block;width:16px;height:2px;background:#fff;box-shadow:0 -5px 0 #fff,0 5px 0 #fff;margin:0 2px}'+
  '.anav-panel{position:fixed;left:0;right:0;z-index:60;background:#1A1440;padding:6px 10px 12px;box-shadow:0 14px 30px rgba(10,8,30,.35);display:none}'+
  '.anav-panel.on{display:block;animation:anavIn .18s ease}'+
  '@keyframes anavIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'+
  '.anav-panel a{display:flex;justify-content:space-between;align-items:center;color:#fff;text-decoration:none;font-size:16px;font-weight:600;padding:14px 12px;border-radius:12px}'+
  '.anav-panel a.on{background:rgba(0,156,206,.25)}'+
  '.anav-panel a small{font-size:11.5px;font-weight:700;color:#1A1440;background:#F5B700;border-radius:99px;padding:3px 9px}'+
  '.anav-velo{position:fixed;inset:0;z-index:59;background:rgba(10,8,30,.35);display:none}.anav-velo.on{display:block}'+
  '@media (max-width:900px){.anav{display:none}.anav-btn{display:inline-flex}}'+
  '.anav-compacto .anav{display:none}.anav-compacto .anav-btn{display:inline-flex}';
  document.head.appendChild(css);

  function links(cls){
    return SECCIONES.map(function(s){
      return '<a href="'+base+s.url+'"'+(s.id===sec?' class="on" aria-current="page"':'')+'>'+s.t+
             (s.pronto?'<small>'+(cls==='p'?'Próximamente':'Pronto')+'</small>':'')+'</a>';
    }).join('');
  }

  function montar(){
    var host=document.querySelector('[data-nav-host]')||document.querySelector('header');
    if(!host)return;
    if(modo==='compacto')host.classList.add('anav-compacto');
    var nav=document.createElement('nav');nav.className='anav';nav.setAttribute('aria-label','Academia Iceberg');
    nav.innerHTML=links('d');
    var btn=document.createElement('button');btn.type='button';btn.className='anav-btn';
    btn.setAttribute('aria-label','Menú de la Academia');btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<i></i>'+(modo==='compacto'?'':'Menú');
    var otro=host.querySelector('#openMenu');           // botón "Índice" de las diapositivas
    if(otro){host.insertBefore(btn,otro)}else{host.appendChild(nav);host.appendChild(btn)}
    var panel=document.createElement('div');panel.className='anav-panel';panel.innerHTML=links('p');
    var velo=document.createElement('div');velo.className='anav-velo';
    document.body.appendChild(velo);document.body.appendChild(panel);
    function cerrar(){panel.classList.remove('on');velo.classList.remove('on');btn.setAttribute('aria-expanded','false')}
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      if(panel.classList.contains('on'))return cerrar();
      panel.style.top=Math.round(host.getBoundingClientRect().bottom)+'px';
      panel.classList.add('on');velo.classList.add('on');btn.setAttribute('aria-expanded','true');
    });
    velo.addEventListener('click',cerrar);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
})();
