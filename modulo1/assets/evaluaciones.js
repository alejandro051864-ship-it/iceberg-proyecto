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
  },
  m2:{
    titulo:'Módulo 2 · El vehículo',
    version:1,
    partes:{m2_kit:8,m2_llantas:10,m2_pre:13},
    preguntas:[
      {t:"El QR preoperacional se llena antes de mover la unidad.",vf:true,r:"Primero el QR, después se arranca."},
      {t:"Con una fuga de aire crítica se puede salir y reportar al llegar.",vf:false,r:"Una fuga crítica no deja salir la unidad: se inmoviliza y se reporta al jefe de taller."},
      {t:"La falla más común en el preoperacional son las fugas de aire.",vf:true,r:"Revisa bien las líneas de aire."},
      {t:"El equipo de carretera tiene 9 elementos.",vf:true,r:"Ley 769, art. 30."},
      {t:"El chaleco reflectivo es parte del equipo de carretera.",vf:false,r:"No está en la lista, pero sí es obligatorio en planta."},
      {t:"Los 2 tacos son parte del equipo de carretera.",vf:true,r:"Sirven para bloquear el vehículo."},
      {t:"Los cables de batería son obligatorios en el equipo de carretera.",vf:false,r:"No están en la lista de los 9."},
      {t:"Las llantas 295/80R22.5 van mínimo a 100 psi.",vf:false,r:"Mínimo 115 psi."},
      {t:"Las llantas single 385/65R22.5 van mínimo a 125 psi.",vf:true,r:"125 psi."},
      {t:"El QR de Tocancipá se llena antes de entrar a esa planta.",vf:true,r:"Es diferente al QR de Iceberg."}
    ]
  },
  pp:{
    titulo:'Plan Padrino · Operación segura en planta',
    version:1,
    madrina:'Karen Infante López',
    volver:'../../plan-padrino/',
    partes:{"pp_reglas": 9, "pp_tocancipa": 9, "pp_trafico": 11, "pp_reversa": 6, "pp_talanqueras": 8, "pp_redbox1": 7, "pp_redbox2": 8, "pp_par": 6, "pp_quiz": 5, "pp_compromiso": 3},
    preguntas:[
      {t:"En el plano, la línea azul es la entrada y la roja es la salida de los vehículos nacionales.",vf:true,r:"Azul: entrada · Rojo: salida de vehículos nacionales."},
      {t:"La bodega nueva es el punto 51 del plan de tráfico.",vf:true,r:"51 = Bodega nueva (T2, KA, T1)."},
      {t:"La bodega antigua es el punto 51 del plan de tráfico.",vf:false,r:"La bodega antigua es el punto 47."},
      {t:"La velocidad máxima dentro de la planta es 20 km/h.",vf:false,r:"El máximo dentro de la planta es 10 km/h."},
      {t:"Las barandas de segregación protegen la vida de los peatones.",vf:true,r:"Separan a los peatones de los vehículos."},
      {t:"Dentro de la planta se transita con los vidrios arriba.",vf:false,r:"Siempre abajo; a la mitad si llueve; en reversa, siempre abajo."}
    ],
    practica:[
      {t:"Maniobra de posicionamiento en las bahías #2 a #6.",img:"../../plan-padrino/img/ev_bahias_2_6.jpg"},
      {t:"Maniobra de posicionamiento en las bahías #7 a #12.",img:"../../plan-padrino/img/ev_bahias_7_12.jpg"},
      {t:"Maniobra de posicionamiento para el ingreso a las bahías de verificación.",img:"../../plan-padrino/img/ev_verificacion.jpg"},
      {t:"Describe el procedimiento ante una varada o incidente dentro de la planta."},
      {t:"Identifica si la imagen muestra un acto o una condición insegura y qué debe hacer como conductor.",img:"../../plan-padrino/img/ev_acto_condicion.jpg"},
      {t:"Explica paso a paso el protocolo de bloqueo y manejo de llaves (RED BOX)."},
      {t:"Indica en qué momento y en qué zonas se puede bajar del vehículo."},
      {t:"Menciona 4 normas de seguridad de la planta."},
      {t:"Menciona al menos 5 maniobras inseguras dentro de la planta."},
      {t:"Ubica en el plano la portería logística."},
      {t:"Identifica en el plano los senderos peatonales para aplicar PAR."},
      {t:"Identifica en el plano la zona de verificación."},
      {t:"Identifica en el plano las barandas de segregación."}
    ]
  }
};
