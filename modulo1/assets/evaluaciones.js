/* Banco de preguntas de las evaluaciones.
   Verdadero/falso: {t:afirmación, vf:true|false, r:refuerzo}. Selección: {t, o:[opciones], c:índice correcto, r}.
   partes = núcleos que deben estar completos para habilitar la evaluación (clave: páginas totales). */
window.EVALS={
  m1:{
    titulo:'Módulo 1 · Formación teórica',
    version:2, // súbela si cambias las preguntas (descarta evaluaciones a medio hacer)
    partes:{m1v2_n1:14,m1v2_n2:22,m1v2_n3:19},
    preguntas:[
      {t:"La Visión Cero plantea que ninguna muerte en la vía es aceptable.",vf:true,r:"Los siniestros graves se pueden prevenir."},
      {t:"Al adelantar a un ciclista se debe dejar mínimo 1,50 m de distancia.",vf:true,r:"Menos de 1,50 m pone en riesgo al ciclista."},
      {t:"La velocidad máxima en Transportes Iceberg es 70 km/h.",vf:false,r:"El máximo es 65 km/h en ruta nacional."},
      {t:"Las curvas cerradas se deben tomar a máximo 25 km/h.",vf:true,r:"25 km/h es el máximo en curvas."},
      {t:"La jornada laboral empieza cuando el conductor llega a la empresa.",vf:false,r:"Empieza cuando se enciende la unidad."},
      {t:"Se puede adelantar en una curva si no se ve venir ningún vehículo.",vf:false,r:"Nunca se adelanta en curva ni cerca de una cima."},
      {t:"El cambio de carril no está autorizado, salvo en casos excepcionales.",vf:true,r:"El tractocamión va siempre por el carril derecho."},
      {t:"Una señal en forma de rombo amarillo es reglamentaria.",vf:false,r:"Es preventiva: avisa un peligro."},
      {t:"Las indicaciones del agente de tránsito están por encima del semáforo.",vf:true,r:"Orden: agente → transitorias → semáforo → verticales → demarcaciones."},
      {t:"El punto de referencia (PR) nos indica la ruta y el tramo.",vf:true,r:"Ejemplo: PR 45+500 es el kilómetro 45 más 500 m dentro del tramo de la ruta."}
    ]
  }
};
