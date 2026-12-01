const visuals = {
  kinetic: {
    caption: 'Al caer, una pelota pierde altura y gana rapidez: parte de su energía potencial se transforma en cinética.',
    drawing: <><path d="M25 124h310" /><circle cx="80" cy="33" r="13" fill="#edb65f" /><circle cx="180" cy="75" r="13" fill="#edb65f" /><circle cx="280" cy="105" r="13" fill="#edb65f" /><path d="M100 40 158 65m-5-8 5 8-10 1M201 82l56 17m-5-8 5 8-10 2" /><text x="80" y="12" textAnchor="middle">Más altura</text><text x="280" y="25" textAnchor="middle">Más rapidez</text></>,
  },
  transform: {
    caption: 'En una linterna, la energía de la pila se transforma en electricidad y después en luz y calor.',
    drawing: <><rect x="15" y="38" width="70" height="65" rx="8" fill="#f3d9a1" /><path d="M42 54v22m-10-11h20m10-2h10" /><text x="50" y="128" textAnchor="middle">Pila: química</text><path d="M96 70h38m-9-8 9 8-9 8M225 70h38m-9-8 9 8-9 8" /><path d="M157 92V48h43v44z" fill="#e9f1f4" /><path d="m166 58 16-6-8 15h13l-18 17 5-13h-11z" fill="#eab75d" /><text x="178" y="128" textAnchor="middle">Eléctrica</text><circle cx="303" cy="68" r="20" fill="#ffefb0" /><path d="M303 37V24m0 88V98m-31-30h-12m86 0h-12m-53-22-9-9m53 9 9-9" /><text x="303" y="128" textAnchor="middle">Luz + calor</text></>,
  },
  speed: {
    caption: 'Para la misma distancia, quien tarda menos tiene mayor rapidez promedio.',
    drawing: <><path d="M38 40h270m-9-8 9 8-9 8M38 91h270m-9-8 9 8-9 8" /><circle cx="42" cy="40" r="9" fill="#edb65f" /><circle cx="42" cy="91" r="9" fill="#a8d5d8" /><text x="160" y="25" textAnchor="middle">100 m ÷ 20 s = 5 m/s</text><text x="160" y="76" textAnchor="middle">100 m ÷ 25 s = 4 m/s</text><text x="180" y="128" textAnchor="middle">La primera es más rápida</text></>,
  },
  heat: {
    caption: 'El calor se transfiere por contacto, por movimiento de fluidos o mediante radiación.',
    drawing: <><path d="M21 88h82l-8 26H30z" fill="#b9dce0" /><path d="m55 95 25-63" strokeWidth="5" /><path d="M68 57l7-15m-1 1-7 3m7-3 1 7" /><path d="M135 82h80l-7 32h-66z" fill="#b9dce0" /><path d="M157 106V88m-4 5 4-5 4 5m31-5v18m-4-5 4 5 4-5" /><circle cx="287" cy="52" r="19" fill="#f6d982" /><path d="M287 20v8m0 49v8m-31-33h8m46 0h8M267 32l6 6m28 28 6 6m0-40-6 6m-28 28-6 6M268 104h38" /><text x="62" y="135" textAnchor="middle">Conducción</text><text x="175" y="135" textAnchor="middle">Convección</text><text x="287" y="135" textAnchor="middle">Radiación</text></>,
  },
  light: {
    caption: 'Un prisma separa la luz blanca en colores. El esquema simplifica las trayectorias.',
    drawing: <><path d="m151 112 46-90 46 90z" fill="#e6f4f4" /><path d="M18 72h205" stroke="#8c9ca1" strokeWidth="4" /><path d="M120 66l8 6-8 6" /><path d="m219 65 119-42" stroke="#d76365" /><path d="m221 70 117-22" stroke="#d7994d" /><path d="m224 75 114-1" stroke="#c6bc4f" /><path d="m227 80 111 21" stroke="#6b9f70" /><path d="m230 85 108 40" stroke="#658db8" /><text x="65" y="55" textAnchor="middle">Luz blanca</text><text x="195" y="132" textAnchor="middle">Prisma</text></>,
  },
  optics: {
    caption: 'En el espejo la luz se refleja; al entrar oblicuamente al agua se refracta.',
    drawing: <><path d="M38 110h116" strokeWidth="4" /><path d="M53 30 96 108 139 30m-50 67 7 11 2-13m35-54 6-11-12 2" /><text x="96" y="133" textAnchor="middle">Reflexión: rebote</text><path d="M200 71h140" /><path d="M200 72h140v43H200z" fill="#d9eef0" stroke="none" /><path d="M224 22 266 71 282 115m-23-54 7 10-1-12m14 44 3 12-9-8" /><text x="282" y="18" textAnchor="middle">Aire</text><text x="320" y="94" textAnchor="middle">Agua</text><text x="270" y="133" textAnchor="middle">Refracción: cambio</text></>,
  },
  sound: {
    caption: 'Una fuente vibra y la perturbación viaja por un medio material hasta el oído.',
    drawing: <><path d="M31 52h24l21-17v68L55 86H31z" fill="#e9d8c4" /><path d="M90 47q23 23 0 46m13-60q36 37 0 74m15-87q49 50 0 99" /><path d="M281 99c-13-8-16-18-16-32 0-17 11-27 25-27 13 0 21 9 21 22 0 12-8 16-13 22-4 5-2 14-10 15m-1-16c-6-5-8-10-7-17 1-7 5-11 11-11 7 0 10 5 9 11" /><text x="58" y="129" textAnchor="middle">Vibración</text><text x="183" y="129" textAnchor="middle">Aire</text><text x="288" y="129" textAnchor="middle">Oído</text></>,
  },
  charges: {
    caption: 'Las cargas iguales se repelen; las de signo contrario se atraen.',
    drawing: <><circle cx="57" cy="45" r="21" fill="#f6d8d1" /><circle cx="149" cy="45" r="21" fill="#f6d8d1" /><circle cx="211" cy="45" r="21" fill="#f6d8d1" /><circle cx="303" cy="45" r="21" fill="#d8eaf0" /><path d="M49 45h16m-8-8v16m84 0h16m-8-8v16m54 0h16m-8-8v16m84 0h16M99 45h-18m5-5-5 5 5 5m22-5h18m-5-5 5 5-5 5M240 45h17m-5-5 5 5-5 5m22-5h-17m5-5-5 5 5 5" /><text x="103" y="108" textAnchor="middle">Se repelen</text><text x="257" y="108" textAnchor="middle">Se atraen</text></>,
  },
  circuits: {
    caption: 'Serie: un solo camino. Paralelo: dos ramas; el símbolo de líneas desiguales representa la pila.',
    drawing: <><path d="M22 62V30h39m22 0h30m22 0h17v84H22V80" /><path d="M12 62h20m-16 18h12" /><circle cx="72" cy="30" r="11" fill="#fff3c8" /><circle cx="124" cy="30" r="11" fill="#fff3c8" /><path d="m65 23 14 14m0-14L65 37m52-14 14 14m0-14-14 14" /><text x="88" y="136" textAnchor="middle">Serie</text><path d="M204 90V30h51m22 0h52v84H204v-4M204 72h51m22 0h52" /><path d="M194 90h20m-16 20h12" /><circle cx="266" cy="30" r="11" fill="#fff3c8" /><circle cx="266" cy="72" r="11" fill="#fff3c8" /><path d="m259 23 14 14m0-14-14 14m0 28 14 14m0-14-14 14" /><text x="267" y="136" textAnchor="middle">Paralelo</text></>,
  },
  magnet: {
    caption: 'Polos diferentes se atraen y polos iguales se repelen. La brújula se alinea con el campo terrestre.',
    drawing: <><rect x="22" y="42" width="60" height="38" rx="4" fill="#e9a29e" /><rect x="82" y="42" width="60" height="38" rx="4" fill="#a9c9df" /><text x="52" y="67" textAnchor="middle">N</text><text x="112" y="67" textAnchor="middle">S</text><text x="82" y="112" textAnchor="middle">Polos de un imán</text><circle cx="258" cy="65" r="44" fill="#f6f7ed" /><path d="m258 30 9 35-9 35-9-35z" fill="#e39c93" /><text x="258" y="12" textAnchor="middle">N magnético</text><text x="258" y="132" textAnchor="middle">Brújula</text></>,
  },
  daily: {
    caption: 'La energía se usa para cocinar, transportarse, iluminar y comunicarse; cada actividad puede usar distintas fuentes.',
    drawing: <><path d="M25 67h45l-5 24H30zM22 68h51M37 60q-6-8 0-15m15 15q-6-8 0-15" fill="#e8b99a" /><path d="M28 103h40m-33-2 4-6 4 6 4-6 4 6" /><rect x="103" y="50" width="48" height="35" rx="5" fill="#c7dfe3" /><path d="M107 67h40M112 54v13m13-13v13m13-13v13" /><circle cx="113" cy="88" r="5" fill="#fff" /><circle cx="142" cy="88" r="5" fill="#fff" /><circle cx="217" cy="62" r="19" fill="#ffefb0" /><path d="M209 79v10h16V79m-8-45v-8m-28 36h-8m72 0h-8m-46-20-6-6m48 6 6-6" /><rect x="292" y="39" width="35" height="57" rx="5" fill="#d5e7e8" /><path d="M298 48h23v36h-23zm9 42h5" /><text x="48" y="133" textAnchor="middle">Cocinar</text><text x="127" y="133" textAnchor="middle">Transporte</text><text x="217" y="133" textAnchor="middle">Iluminar</text><text x="309" y="133" textAnchor="middle">Comunicar</text></>,
  },
  reference: {
    caption: 'La persona está en reposo respecto al asiento, pero cambia de posición respecto a la parada fija cuando avanza el autobús.',
    drawing: <><path d="M35 105h290" /><rect x="45" y="39" width="166" height="53" rx="9" fill="#c9e2e4" /><path d="M54 48h60v25H54zm69 0h73v25h-73zM45 80h166" /><circle cx="77" cy="93" r="9" fill="#fff" /><circle cx="180" cy="93" r="9" fill="#fff" /><circle cx="151" cy="55" r="5" fill="#f5d6b8" /><path d="M151 61v9h13m-13-5-8 6m17-1v6h-18v-6" /><path d="M276 39v65m-16-65h32v18h-32zM120 21h75m-8-6 8 6-8 6" /><text x="97" y="133" textAnchor="middle">Autobús y asiento</text><text x="276" y="133" textAnchor="middle">Parada fija</text></>,
  },
  manifestations: {
    caption: 'Una bicicleta se mueve, una lámpara emite luz, una campana produce sonido y una olla transfiere calor a la comida.',
    drawing: <><circle cx="31" cy="85" r="14" /><circle cx="73" cy="85" r="14" /><path d="m31 85 16-27 14 27H31l19-16 23 16-8-27h-7m-13 0h8M15 61h14" /><circle cx="131" cy="65" r="18" fill="#ffefb0" /><path d="M124 82v10h14V82m-7-44V27m-30 38h9m51 0h-9" /><path d="M197 85c7-5 5-15 5-20a13 13 0 0 1 26 0c0 5-2 15 5 20zM211 90h8m-22-21q-8 5-6 13m42-13q8 5 6 13" fill="#f2d189" /><path d="M278 66h47l-5 25h-37zM274 66h55m-39-8q-5-8 0-15m15 15q-5-8 0-15" fill="#e8b99a" /><text x="52" y="130" textAnchor="middle">Movimiento</text><text x="131" y="130" textAnchor="middle">Luz</text><text x="215" y="130" textAnchor="middle">Sonido</text><text x="302" y="130" textAnchor="middle">Calor</text></>,
  },
  temperature: {
    caption: 'Si están en contacto y a diferente temperatura, la energía se transfiere espontáneamente del cuerpo más caliente al más frío. Esa transferencia es calor.',
    drawing: <><rect x="50" y="45" width="130" height="58" fill="#f2bbb0" /><rect x="180" y="45" width="130" height="58" fill="#b9dae5" /><text x="115" y="68" textAnchor="middle">Más caliente</text><text x="245" y="68" textAnchor="middle">Más frío</text><path d="M125 86h110m-10-8 10 8-10 8" stroke="#ad513b" strokeWidth="3" /><text x="180" y="29" textAnchor="middle">Temperaturas diferentes</text><text x="180" y="131" textAnchor="middle">Calor: transferencia de energía</text></>,
  },
  'materials-light': {
    caption: 'El vidrio transparente deja pasar luz con claridad; el esmerilado la dispersa; el cartón opaco bloquea la luz visible.',
    drawing: <><text x="60" y="19" textAnchor="middle">Transparente</text><text x="180" y="19" textAnchor="middle">Translúcido</text><text x="300" y="19" textAnchor="middle">Opaco</text><path d="M60 28v21m-5-6 5 6 5-6M180 28v21m-5-6 5 6 5-6M300 28v21m-5-6 5 6 5-6" stroke="#c49b44" /><rect x="28" y="52" width="64" height="16" fill="#e0f2f4" /><rect x="148" y="52" width="64" height="16" fill="#c4dfe2" /><rect x="268" y="52" width="64" height="16" fill="#ae9a83" /><path d="M60 69v29m-5-6 5 6 5-6M180 69v29m-5-6 5 6 5-6m-5-29-21 25m5-9-5 9 9-2m12-23 21 25m-9-2 9 2-5-9" stroke="#c49b44" /><path d="M286 78h28" stroke="#a79b8c" /><text x="60" y="125" textAnchor="middle">Pasa clara</text><text x="180" y="125" textAnchor="middle">Se dispersa</text><text x="300" y="125" textAnchor="middle">No pasa</text></>,
  },
  noise: {
    caption: 'Una melodía puede ser agradable; una bocina insistente puede molestar. El ruido depende del contexto: incluso la música puede resultar molesta o dañina a volumen excesivo.',
    drawing: <><circle cx="86" cy="61" r="38" fill="#e6f2e7" /><path d="M81 44v34a7 5 0 1 1-4-5V48l23-6v27a7 5 0 1 1-4-5V40z" fill="#79a282" /><circle cx="272" cy="61" r="38" fill="#f8e5d6" /><path d="M244 57h18l19-14v38l-19-14h-18z" fill="#e6b18c" /><path d="M289 49q14 12 0 24m9-34q22 22 0 44" /><text x="86" y="123" textAnchor="middle">Una melodía</text><text x="272" y="123" textAnchor="middle">Bocina insistente</text></>,
  },
  environment: {
    caption: 'La luz ayuda a las plantas y a ver; el sonido ayuda a comunicarse. El exceso de luz o ruido puede afectar a personas y animales.',
    drawing: <><circle cx="47" cy="47" r="12" fill="#f8dc85" /><path d="M47 24v5m0 36v5M24 47h5m36 0h5M44 91V71m0 12c-12 0-14-6-14-10 9 0 14 4 14 10Zm0-6c2-9 8-11 14-11-1 6-6 11-14 11Z" fill="#add5a5" /><path d="M124 88V45h26v43m-20-34h5m7 0h4m-16 9h5m7 0h4M118 88h38" fill="#d6e0e1" /><circle cx="180" cy="52" r="10" fill="#f8dc85" /><path d="M180 62v17m-11 0h22" /><path d="M237 89V55m-15 10h30m-25 24 10-34 10 34" /><path d="M226 52q11-11 22 0m-27-5q16-17 32 0" /><path d="M294 77h14l13-10v29l-13-9h-14zm33-10q14 13 0 26" fill="#e6b18c" /><text x="46" y="127" textAnchor="middle">Plantas</text><text x="164" y="127" textAnchor="middle">Ver de noche</text><text x="240" y="127" textAnchor="middle">Comunicar</text><text x="313" y="127" textAnchor="middle">Exceso</text></>,
  },
  current: {
    caption: 'En corriente continua el sentido se mantiene; en corriente alterna cambia periódicamente. Las flechas muestran el sentido de la corriente convencional, no el de los electrones.',
    drawing: <><text x="27" y="36">CC</text><path d="M86 31h195m-11-8 11 8-11 8" stroke="#578d9a" strokeWidth="4" /><text x="184" y="59" textAnchor="middle">Un sentido</text><text x="27" y="95">CA</text><path d="M86 91h195m-11-8 11 8-11 8m-173-8 11-8m-11 8 11 8" stroke="#c78354" strokeWidth="4" /><text x="184" y="125" textAnchor="middle">El sentido cambia</text></>,
  },
  conductivity: {
    caption: 'Un cable suele tener cobre conductor por dentro y plástico aislante por fuera. El aislamiento puede dañarse y el agua con sales puede conducir.',
    drawing: <><path d="M36 58h127v43H36z" fill="#d5dfdf" /><path d="M36 69h127v21H36z" fill="#d59a68" /><path d="M163 58h32v43h-32m0-32h32v21h-32" fill="#d5dfdf" /><path d="M184 79h112m-10-8 10 8-10 8" stroke="#b27242" strokeWidth="3" /><path d="M100 57V34m0 0h-42M100 101v20m0 0h100" /><text x="30" y="28">Plástico aislante</text><text x="205" y="125">Cobre conductor</text><text x="242" y="60" textAnchor="middle">Paso de corriente</text></>,
  },
  'circuit-parts': {
    caption: 'En este circuito cerrado, la pila aporta energía, los cables conectan las partes y la corriente puede encender el bombillo. Al abrir el interruptor, se interrumpe el camino.',
    drawing: <><path d="M75 40h45m25 0h48m24 0h68v65h-90m-20 0H75V40M120 40h25M175 93v24m20-18v12" /><circle cx="120" cy="40" r="3" fill="#71604d" /><circle cx="145" cy="40" r="3" fill="#71604d" /><circle cx="205" cy="40" r="12" fill="#fff1bc" /><path d="m197 32 16 16m0-16-16 16" /><text x="130" y="19" textAnchor="middle">Interruptor cerrado</text><text x="230" y="19" textAnchor="middle">Bombillo</text><text x="185" y="137" textAnchor="middle">Pila</text><text x="305" y="78" textAnchor="middle">Cable</text></>,
  },
  electromagnet: {
    caption: 'La corriente en una bobina produce un campo magnético; un núcleo de hierro puede intensificarlo. Es un esquema, no instrucciones para construir el dispositivo.',
    drawing: <><rect x="88" y="53" width="154" height="24" rx="4" fill="#c8c8c1" /><path d="M91 53 102 42l13 45 13-45 13 45 13-45 13 45 13-45 13 45 13-45 13 45 13-45 11 11" stroke="#b86c42" strokeWidth="3" /><path d="M91 53H55v56h90m20 0h97V53h-19M145 96v26m20-19v12" /><path d="M259 63h26m-8-7 8 7-8 7M305 53v25c0 6 9 6 9 0V58m7-3v26c0 6 9 6 9 0V61" /><text x="165" y="25" textAnchor="middle">Bobina y núcleo de hierro</text><text x="155" y="140" textAnchor="middle">Fuente</text><text x="313" y="105" textAnchor="middle">Clips</text></>,
  },
  compass: {
    caption: 'La aguja imantada se alinea aproximadamente con el campo terrestre y apunta hacia el norte magnético. Imanes o hierro cercanos pueden desviarla.',
    drawing: <><circle cx="115" cy="72" r="47" fill="#f4f7ed" /><path d="M115 33 126 72 115 109 104 72z" fill="#e2a29a" /><path d="M115 33v76" /><text x="115" y="18" textAnchor="middle">Norte magnético</text><text x="115" y="140" textAnchor="middle">Aguja imantada</text><path d="M207 60h90l20 12-20 12h-90z" fill="#c8c8c1" /><path d="M207 54v36M218 58v28" /><text x="264" y="115" textAnchor="middle">Clavo de hierro</text><text x="264" y="131" textAnchor="middle">Material magnético</text></>,
  },
};

export default function EnergyVisual({ type }) {
  const visual = visuals[type];
  return (
    <figure className="energy-visual">
      <svg viewBox="0 0 360 145" aria-hidden="true">
        <g fill="none" stroke="#71604d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{visual.drawing}</g>
      </svg>
      <figcaption>{visual.caption}</figcaption>
    </figure>
  );
}
