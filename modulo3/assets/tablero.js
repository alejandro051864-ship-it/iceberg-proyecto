/* Tablero interactivo y juego "¿Qué harías?" · Módulo 3 */
(function(){
var T=[
['aire','r','Presión de aire baja','Hay poca presión en el sistema neumático: los frenos tienen poca fuerza.','No avances. Detente seguro y espera a que la presión suba; si no sube, reporta.'],
['aceite','r','Baja presión de aceite','Se apaga en la autoprueba; si queda encendida, falta lubricación.','No continúes conduciendo: riesgo de daño grave al motor. Detente y reporta.'],
['temp_refrigerante','r','Alta temperatura del refrigerante','El agua supera unos 103 °C o falla la comunicación (bus CAN). Suele sonar el timbre.','Detente en lugar seguro y deja el motor en ralentí hasta que se apague; no lo apagues en caliente. Reporta.'],
['nivel_refrigerante','r','Bajo nivel de refrigerante','El nivel del tanque de expansión está por debajo del mínimo. Suena el timbre.','Detente, deja enfriar y rellena; si sigue, reporta. Seguir así recalienta y daña el motor.'],
['bateria','r','Carga de la batería','Encendida con llave en ON y motor apagado es normal. Con el motor en marcha: el alternador no carga.','No conduzcas mucho tiempo con esta luz. Reporta de inmediato.'],
['freno_parqueo','r','Freno de estacionamiento','El freno de parqueo está aplicado o la presión de aire es insuficiente.','No avances con la luz encendida. Suelta el freno o espera presión.'],
['stop','r','STOP · parada de emergencia','No se cumplen las condiciones de funcionamiento; acompaña a otras luces de falla.','Detente de forma segura. No arranques hasta que la luz esté apagada.'],
['cinturon','r','Cinturón sin abrochar','El cinturón no está puesto; suena una alarma.','Abróchatelo cruzado sobre el torso antes de mover la unidad.'],
['inmovilizador','r','Inmovilizador','El sistema de bloqueo electrónico del vehículo está activo.','El vehículo no arranca. Reporta a Tráfico o al taller.'],
['cabina','r','Cabina sin bloquear','La cabina no quedó trabada en su suspensión trasera.','Conducción prohibida: al frenar la cabina puede voltearse hacia adelante. Repara el bloqueo.'],
['falla_retardador','r','Falla del retardador','Hay una falla grave en el sistema retardador.','No dependas del retardador. Reporta y lleva a revisión.'],
['falla_transmision','r','Falla de transmisión','Falla grave en la transmisión automatizada.','Detente seguro y contacta al taller.'],
['temp_transmision','r','Alta temperatura del aceite de transmisión','El aceite de la transmisión está demasiado caliente.','Detente seguro, deja enfriar y reporta.'],
['motor','a','Revisión del motor (OBD)','Falla en el control de gases de escape. Si sigue 50 horas, el motor limita la potencia.','Sigue con precaución, anota cuándo se encendió y pide diagnóstico pronto.'],
['edc','a','Diagnóstico del motor (EDC)','Se apaga a los 3 s de la autoprueba; si queda encendida, hay falla en el control electrónico del motor.','Reporta y programa la revisión pronto.'],
['abs','a','ABS','Se apaga pasando 7 km/h. Si sigue encendida, el ABS no actuará.','Los frenos normales funcionan: sigue con precaución y llévalo al taller pronto.'],
['asr','a','ASR · antideslizante','Falla del sistema antideslizante.','Maneja con cuidado en piso mojado y reporta.'],
['dpf','a','Filtro de partículas (DPF)','El filtro está saturado.','Reporta y programa la revisión.'],
['adblue','a','AdBlue / SCR (urea)','Nivel bajo de AdBlue (alrededor de 13 %) o falla del sistema.','Rellena AdBlue pronto: sin él el motor limita la potencia.'],
['agua_combustible','a','Agua en el combustible','El filtro separador acumuló agua.','Drena el filtro separador y reporta.'],
['combustible','a','Combustible bajo','El combustible está por agotarse.','Busca dónde tanquear.'],
['mantenimiento','a','Mantenimiento','La unidad llegó al kilometraje de mantenimiento.','Avisa al taller para programar el servicio.'],
['precalentamiento','a','Precalentamiento de admisión','Se enciende mientras calienta el aire de admisión y se apaga al terminar.','Espera a que se apague para arrancar. Si sigue encendida, reporta.'],
['neumaticos','a','Presión de neumáticos','Alguna llanta tiene presión muy alta o muy baja. Suena 5 s.','Detente seguro, revisa las llantas con calibrador y reporta.'],
['freno_disco','a','Desgaste del freno de disco','Las pastillas o zapatas están muy gastadas.','Reporta para cambio de pastillas pronto.'],
['filtro_aire','a','Filtro de aire obstruido','Aumentó la resistencia de admisión de aire.','Reporta para limpiar o cambiar el filtro.'],
['diferencial','a','Bloqueo del diferencial','La traba entre ejes está activa (suena un pitido).','Úsala solo en baja adherencia y a baja velocidad; desactívala al salir.'],
['puerta','a','Puerta abierta','La puerta del conductor o del pasajero no está bien cerrada.','Cierra bien la puerta antes de arrancar.'],
['direccionales','v','Direccionales','Las direccionales del tracto o del remolque están en uso. Parpadeo normal: 60 a 90 veces por minuto.','Si parpadean más rápido o una sola vez, revisa las bombillas.'],
['luces_bajas','v','Luces bajas y de posición','Están encendidas las luces de cruce y de posición.','Normal. Úsalas siempre que la vía lo pida.'],
['antiniebla','v','Antiniebla','Las antiniebla están encendidas.','Solo con niebla o lluvia fuerte; apágalas con buena visibilidad.'],
['diurnas','v','Luces de circulación diurna','Las luces diurnas están encendidas.','Normal.'],
['crucero','v','Control de crucero','El crucero está activo y mantiene la velocidad fijada.','Confirma que es lo que querías; respeta los límites de la operación.'],
['freno_escape','v','Freno de escape (freno de motor)','El freno de motor está activado.','Normal en bajadas: ayuda a mantener una velocidad segura.'],
['retardador','v','Retardador en funcionamiento','El retardador está encendido o actuando.','Normal. Úsalo de forma intermitente (máximo 10 s).'],
['luces_altas','z','Luces altas','Los faros de largo alcance están encendidos.','Cambia a bajas al cruzarte con otro vehículo o ir detrás de uno.'],
['motor_frio','z','Motor frío','En algunos modelos: el refrigerante aún está frío.','No aceleres fuerte hasta que se apague.']
];
var NAME={r:'Rojo',a:'Amarillo',v:'Verde',z:'Azul'};
var ACT={r:'Detente',a:'Revisa pronto',v:'Función activa',z:'Informativo'};
var grid=document.getElementById('tgrid'),det=document.getElementById('tdet');
if(grid){
  function draw(c){
    grid.innerHTML=T.filter(function(t){return c==='all'||t[1]===c}).map(function(t){
      return '<button class="tcard '+t[1]+'" data-id="'+t[0]+'"><img src="../img/t/'+t[0]+'.png" alt=""><span>'+t[2]+'</span></button>'}).join('');
    grid.querySelectorAll('.tcard').forEach(function(b){b.onclick=function(){
      var t=T.filter(function(x){return x[0]===b.dataset.id})[0];
      det.hidden=false;det.className='tdet '+t[1];
      det.innerHTML='<div class="tdh"><img src="../img/t/'+t[0]+'.png" alt=""><div><b>'+t[2]+'</b><span class="tag '+t[1]+'">'+NAME[t[1]]+' · '+ACT[t[1]]+'</span></div></div><p><b>Cuándo se enciende:</b> '+t[3]+'</p><p style="margin:0"><b>Qué hacer:</b> '+t[4]+'</p>';
      det.scrollIntoView({behavior:'smooth',block:'nearest'});
    }});
  }
  document.querySelectorAll('#chips button').forEach(function(b){b.onclick=function(){
    document.querySelectorAll('#chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');det.hidden=true;draw(b.dataset.c)}});
  draw('all');
}
var game=document.getElementById('game');
if(game){
  var order=T.slice().sort(function(){return Math.random()-.5}).slice(0,8),i=0,ok=0;
  var OPTS=[['r','🛑 Me detengo ya en un lugar seguro'],['a','⚠️ Sigo con precaución y lo reporto pronto'],['v','✅ Normal: es una función activa']];
  function want(c){return c==='z'?'v':c}
  function round(){
    if(i>=order.length){game.innerHTML='<div class="stat">'+ok+' / '+order.length+'<small>respuestas correctas</small></div><button class="btn" id="again">Jugar otra vez</button>';
      document.getElementById('again').onclick=function(){order=T.slice().sort(function(){return Math.random()-.5}).slice(0,8);i=0;ok=0;round()};return}
    var t=order[i];
    game.innerHTML='<p class="cap">Testigo '+(i+1)+' de '+order.length+'</p><img src="../img/t/'+t[0]+'.png" alt="" style="width:110px;height:110px;margin:6px auto 8px;border-radius:16px"><h3>'+t[2]+'</h3><div class="q" style="text-align:left">'+
      OPTS.map(function(o){return '<button data-c="'+o[0]+'">'+o[1]+'</button>'}).join('')+'<div class="fb"></div></div>';
    game.querySelectorAll('button[data-c]').forEach(function(b){b.onclick=function(){
      if(game.dataset.lock==='1')return;game.dataset.lock='1';
      var good=b.dataset.c===want(t[1]);if(good)ok++;
      b.classList.add(good?'ok':'no');if(!good)game.querySelector('button[data-c="'+want(t[1])+'"]').classList.add('ok');
      var fb=game.querySelector('.fb');fb.style.display='block';fb.innerHTML=(good?'<b>¡Bien!</b> ':'<b>Ojo.</b> ')+'Es '+NAME[t[1]].toLowerCase()+': '+t[4]+'<br><button class="btn" id="nx" style="margin-top:10px">Siguiente testigo ›</button>';
      document.getElementById('nx').onclick=function(){game.dataset.lock='';i++;round()};
    }});
  }
  round();
}
})();
