/* Escuela de Pilotos · operador, cola de envíos y conexión con el consolidado (Google Sheets).
   Para migrar a otro servicio (p. ej. Power Automate) solo cambia ENDPOINT:
   recibe por POST el mismo JSON y debe responder {"ok":true}. */
(function(){
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwPjkZCHXCnwcC-TW1FEc7PnGVB4pHTimDQTimUlchcCJu5K159cN_9FckU8JZwb-EA/exec'; // ← URL de la aplicación web de Apps Script (termina en /exec)

  function load(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}

  function post(obj){
    if(!ENDPOINT)return Promise.reject(new Error('sin servidor configurado'));
    // text/plain evita la verificación previa (CORS) que Apps Script no responde
    return fetch(ENDPOINT,{method:'POST',body:JSON.stringify(obj)})
      .then(function(r){return r.json()})
      .then(function(j){if(!j||!j.ok)throw new Error((j&&j.error)||'respuesta no válida');return j});
  }

  var Q='cola_envios', busy=false;
  function cola(){var c=load(Q,[]);return Array.isArray(c)?c:[]}
  function encolar(item){var c=cola();c.push(item);return set(Q,c)}
  function enviarPendientes(){
    if(busy)return Promise.resolve(cola().length);
    var c=cola(); if(!c.length)return Promise.resolve(0);
    busy=true;
    var i=0;
    function sig(){
      if(i>=c.length){busy=false;return cola().length}
      var it=c[i++];
      return post(it).then(function(){
        set(Q,cola().filter(function(x){return x.id!==it.id}));
        var env=load('enviadas',{});env[it.modulo]=new Date().toISOString();set('enviadas',env);
        return sig();
      },function(){busy=false;return cola().length});
    }
    return sig();
  }
  function pendiente(mod){return cola().some(function(x){return x.modulo===mod})}

  function uid(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)}

  window.addEventListener('online',function(){enviarPendientes().then(function(){document.dispatchEvent(new Event('cola'))})});

  window.Escuela={
    load:load, set:set, post:post, uid:uid,
    operador:function(){return load('operador',null)},
    guardarOperador:function(o){return set('operador',o)},
    encolar:encolar, enviarPendientes:enviarPendientes, pendientes:function(){return cola().length}, pendiente:pendiente,
    validarCodigo:function(c){return post({accion:'codigo',codigo:c}).then(function(){return true},function(e){
      if(/acción|respuesta/.test(e.message))return false; throw e})},
    hayServidor:function(){return !!ENDPOINT}
  };
})();
