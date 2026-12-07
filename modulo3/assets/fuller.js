(function(){
var box=document.getElementById('gears'),out=document.getElementById('gearOut');if(!box)return;
var list=[];for(var g=1;g<=8;g++){list.push([g,0]);list.push([g,1])}
box.innerHTML='<div class="glab">BAJAS · 1 a 4</div><div class="glab">ALTAS · 5 a 8</div>'+
 [0,1].map(function(hi){return '<div class="gcol">'+list.filter(function(x){return hi?x[0]>4:x[0]<=4}).map(function(x){
   return '<button data-g="'+x[0]+'" data-h="'+x[1]+'">'+x[0]+(x[1]?'½':'')+'</button>'}).join('')+'</div>'}).join('');
// posiciones de la H: 1 arriba-izq, 2 abajo-izq, 3 arriba-der, 4 abajo-der
var P={1:[40,20],2:[40,100],3:[120,20],4:[120,100]};
function show(g,h){
  var pos=((g-1)%4)+1,alt=g>4,p=P[pos];
  out.innerHTML='<h3 style="font-size:1.4em">Cambio '+g+(h?'½':'')+'</h3>'+
  '<svg viewBox="0 0 160 120" width="200" style="display:block;margin:6px auto"><g stroke="#9CCEFF" stroke-width="8" stroke-linecap="round"><line x1="40" y1="20" x2="40" y2="100"/><line x1="120" y1="20" x2="120" y2="100"/><line x1="40" y1="60" x2="120" y2="60"/></g>'+
  [1,2,3,4].map(function(k){var q=P[k];return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(k===pos?16:10)+'" fill="'+(k===pos?'#009CCE':'#DCE6F2')+'"/><text x="'+q[0]+'" y="'+(q[1]+5)+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+(k===pos?'#fff':'#5B6B8C')+'" font-family="sans-serif">'+(alt?k+4:k)+'</text>'}).join('')+'</svg>'+
  '<div class="g3m"><div><b>Palanca</b><br>posición '+pos+'</div><div><b>Selector</b><br>'+(alt?'⬆ ALTAS':'⬇ BAJAS')+'</div><div><b>Mono</b><br>'+(h?'atrás · CON':'adelante · SIN')+'</div></div>'+
  (g===5&&!h?'<p class="cap" style="margin-top:8px">De 4½ a 5: embrague, neutro, selector arriba, mono adelante y meta el 5.</p>':'');
  box.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',+b.dataset.g===g&&+b.dataset.h===h)});
}
box.querySelectorAll('button').forEach(function(b){b.onclick=function(){show(+b.dataset.g,+b.dataset.h)}});
show(1,0);
})();
