const visuals = {
  spheres: {
    caption: 'La atmósfera aporta gases, la hidrosfera incluye el agua y la geosfera proporciona suelo y minerales; las tres interactúan con la vida.',
    drawing: <><circle cx="260" cy="85" r="52" fill="#c6e5ec" /><path d="M225 64q14-17 28-10l7 12-10 12-17-2zm45 24 13-7 12 7-5 18-15 9-9-13z" fill="#9ac99c" /><circle cx="260" cy="85" r="62" stroke="#8bbecb" strokeDasharray="4 4" /><path d="M203 46 120 29M210 105 120 127m200-46h80" /><text x="20" y="31">Atmósfera: gases</text><text x="20" y="135">Hidrosfera: agua</text><text x="405" y="85">Geosfera</text></>,
  },
  interior: {
    caption: 'Esquema no proporcional: la litosfera rígida comprende la corteza y la parte superior del manto; el núcleo externo es líquido y el interno es sólido.',
    drawing: <><circle cx="135" cy="87" r="68" fill="#cbb598" /><circle cx="135" cy="87" r="60" fill="#e1a56f" /><circle cx="135" cy="87" r="32" fill="#d77b51" /><circle cx="135" cy="87" r="15" fill="#f3cf75" /><path d="M191 49h91M185 70h97M164 95h118M146 87l74 35h62" /><text x="290" y="53">Corteza</text><text x="290" y="74">Manto</text><text x="290" y="99">Núcleo externo</text><text x="290" y="126">Núcleo interno</text></>,
  },
  water: {
    caption: 'La hidrosfera incluye agua salada y dulce, superficial y subterránea, además de hielo, vapor y gotas de agua en las nubes.',
    drawing: <><path d="M10 120h500M30 120l43-60 38 60M53 88l20-28 19 29z" fill="#e5edf0" /><path d="M132 100q18-12 36 0t36 0v20h-72z" fill="#b9dfe9" /><path d="M223 110q15-35 30 0t30 0v10h-60z" fill="#b9dfe9" /><path d="M313 90h60v30h-60z" fill="#d7c2a4" /><path d="M320 108q12-8 24 0t24 0" stroke="#609baa" /><path d="M417 71c-16 0-17-19-3-21 2-17 26-18 29-3 15-3 20 16 6 24z" fill="#ecf2f3" /><text x="72" y="150" textAnchor="middle">Hielo</text><text x="166" y="150" textAnchor="middle">Mares</text><text x="253" y="150" textAnchor="middle">Ríos</text><text x="343" y="150" textAnchor="middle">Subterránea</text><text x="432" y="150" textAnchor="middle">Nubes</text></>,
  },
  'atmosphere-earth': {
    viewBox: '0 0 520 340',
    caption: 'Representación de la Tierra rodeada por su atmósfera y el espacio; los grosores no están a escala. Las líneas punteadas delimitan de forma esquemática una zona ionizada que se superpone a varias capas; sus límites cambian.',
    drawing: <><rect x="1" y="1" width="518" height="338" rx="8" fill="#132c48" stroke="none" /><path d="M27 37h1m28 49h1m169-56h1m55 43h1m-253 167h1m223 68h1" stroke="#fff" strokeWidth="3" /><circle cx="145" cy="169" r="127" fill="#545781" stroke="none" /><circle cx="145" cy="169" r="110" fill="#6581a6" stroke="none" /><circle cx="145" cy="169" r="96" fill="#81adc6" stroke="none" /><circle cx="145" cy="169" r="83" fill="#b0d7e4" stroke="none" /><circle cx="145" cy="169" r="72" fill="#d3edf0" stroke="none" /><circle cx="145" cy="169" r="60" fill="#6ba6c1" stroke="#bce3ed" /><path d="M102 143q15-24 33-20l9 9-7 12-15 2-4 12-14 3zm42 21 17-11 20 7 11 15-7 8-7-4-9 13-7-4-3-14-12-2zm-15 28 9 2 3 12-9 8-9-5z" fill="#9cc69e" stroke="none" /><circle cx="145" cy="169" r="119" stroke="#ffe096" strokeDasharray="4 5" /><circle cx="145" cy="169" r="90" stroke="#ffe096" strokeDasharray="4 5" /><rect x="292" y="33" width="212" height="273" rx="7" fill="#f7fafb" stroke="none" /><text x="307" y="55">DEL SUELO AL ESPACIO</text><rect x="307" y="70" width="13" height="13" fill="#d3edf0" /><text x="330" y="81">Troposfera</text><rect x="307" y="97" width="13" height="13" fill="#b0d7e4" /><text x="330" y="108">Estratosfera · ozono</text><rect x="307" y="124" width="13" height="13" fill="#81adc6" /><text x="330" y="135">Mesosfera</text><rect x="307" y="151" width="13" height="13" fill="#6581a6" /><text x="330" y="162">Termosfera</text><rect x="307" y="178" width="13" height="13" fill="#545781" /><text x="330" y="189">Exosfera</text><path d="M307 215h22" stroke="#b48b2a" strokeDasharray="4 4" /><text x="337" y="219">Ionosfera</text><text x="307" y="241">Zona superpuesta</text><text x="307" y="260">a varias capas</text><text x="307" y="285">Exterior: espacio</text></>,
  },
  atmosphere: {
    caption: 'Alturas aproximadas y franjas no proporcionales. Ejemplos, no temperaturas fijas: troposfera a 0 y 11 km; estratosfera a 25 y 40 km; mesosfera cerca de su límite superior; termosfera superior. Los valores varían según el lugar, la época y la actividad solar.',
    drawing: <><rect x="10" y="125" width="485" height="25" fill="#c4e5e9" /><rect x="10" y="99" width="485" height="26" fill="#d1e9ed" /><rect x="10" y="73" width="485" height="26" fill="#ddebf0" /><rect x="10" y="47" width="485" height="26" fill="#e6e5f1" /><rect x="10" y="21" width="485" height="26" fill="#eee7f5" /><text x="20" y="142">Troposfera</text><text x="160" y="142">0–12 km</text><text x="300" y="142">15 °C → −56 °C</text><text x="20" y="116">Estratosfera</text><text x="160" y="116">12–50 km</text><text x="300" y="116">−56 °C → −12 °C</text><text x="20" y="90">Mesosfera</text><text x="160" y="90">50–80 km</text><text x="300" y="90">↓ hasta ≈ −85 °C</text><text x="20" y="64">Termosfera</text><text x="160" y="64">80–700 km</text><text x="300" y="64">↑ 500–2.000 °C o más</text><text x="20" y="38">Exosfera</text><text x="160" y="38">Desde ~700 km</text><text x="300" y="38">Aire muy tenue</text><text x="252" y="169" textAnchor="middle">La altura aumenta hacia arriba ↑</text></>,
  },
  relief: {
    caption: 'El movimiento de placas y los volcanes son procesos internos; el agua y el viento erosionan y transportan materiales desde el exterior.',
    drawing: <><path d="M20 115 79 42l49 73 38-20 36 20h298" fill="#d5bc9d" /><path d="M60 66 79 42 98 68" fill="#eeeae4" /><path d="M80 42 71 20m8 22L89 17m-3 27 17-11" stroke="#dc815c" /><path d="M136 104q33 5 54 15t60 5" stroke="#6fa9b9" strokeWidth="5" /><path d="M70 150V125m-7 7 7-7 7 7M278 40h95m-10-7 10 7-10 7" /><text x="95" y="167" textAnchor="middle">Agentes internos</text><text x="379" y="65" textAnchor="middle">Viento y agua: erosión</text></>,
  },
  motions: {
    caption: 'La Tierra gira sobre su eje y se traslada alrededor del Sol. La Luna gira sobre su eje y orbita la Tierra; el esquema no está a escala.',
    drawing: <><circle cx="89" cy="87" r="26" fill="#f4d57c" /><ellipse cx="90" cy="87" rx="68" ry="55" strokeDasharray="4 5" /><circle cx="155" cy="72" r="14" fill="#a9d8e1" /><path d="M145 48q13-12 26 0m-8-2 8 2-4-7" /><ellipse cx="335" cy="86" rx="83" ry="56" strokeDasharray="4 5" /><circle cx="335" cy="86" r="22" fill="#a9d8e1" /><circle cx="414" cy="72" r="8" fill="#d4d5d1" /><path d="M327 46q10-10 20 0m-6-2 6 2-3-6M355 31q31 0 48 15m-10-3 10 3-4-9" /><text x="90" y="164" textAnchor="middle">Tierra alrededor del Sol</text><text x="335" y="164" textAnchor="middle">Luna alrededor de la Tierra</text></>,
  },
  phases: {
    caption: 'La Luna refleja luz solar. Al orbitar la Tierra cambia la porción iluminada visible; las fases habituales no son causadas por la sombra terrestre. La orientación aparente depende de la ubicación del observador.',
    drawing: <><circle cx="65" cy="80" r="28" fill="#626675" /><circle cx="195" cy="80" r="28" fill="#626675" /><path d="M195 52a28 28 0 0 1 0 56z" fill="#f8efc9" stroke="none" /><circle cx="325" cy="80" r="28" fill="#f8efc9" /><circle cx="455" cy="80" r="28" fill="#626675" /><path d="M455 52a28 28 0 0 0 0 56z" fill="#f8efc9" stroke="none" /><text x="65" y="139" textAnchor="middle">Nueva</text><text x="195" y="139" textAnchor="middle">Cuarto creciente</text><text x="325" y="139" textAnchor="middle">Llena</text><text x="455" y="139" textAnchor="middle">Cuarto menguante</text></>,
  },
  eclipses: {
    caption: 'En un eclipse solar la Luna se interpone entre el Sol y la Tierra; en uno lunar la Tierra queda entre el Sol y la Luna. Distancias y tamaños no están a escala.',
    drawing: <><text x="18" y="42">Solar</text><circle cx="125" cy="37" r="22" fill="#f4d57c" /><circle cx="260" cy="37" r="9" fill="#d4d5d1" /><circle cx="395" cy="37" r="18" fill="#a9d8e1" /><text x="125" y="81" textAnchor="middle">Sol</text><text x="260" y="81" textAnchor="middle">Luna</text><text x="395" y="81" textAnchor="middle">Tierra</text><text x="18" y="117">Lunar</text><circle cx="125" cy="112" r="22" fill="#f4d57c" /><circle cx="260" cy="112" r="18" fill="#a9d8e1" /><circle cx="395" cy="112" r="9" fill="#d4d5d1" /><text x="125" y="158" textAnchor="middle">Sol</text><text x="260" y="158" textAnchor="middle">Tierra</text><text x="395" y="158" textAnchor="middle">Luna</text></>,
  },
  planets: {
    caption: 'Los ocho planetas en orden desde el Sol; tamaños y distancias no están a escala. Los cuatro primeros son rocosos y los cuatro exteriores son gigantes.',
    drawing: <><circle cx="28" cy="71" r="19" fill="#f4d57c" /><circle cx="77" cy="71" r="5" fill="#b7aaa1" /><circle cx="124" cy="71" r="7" fill="#e4be8b" /><circle cx="171" cy="71" r="7" fill="#a9d8e1" /><circle cx="218" cy="71" r="6" fill="#d38c76" /><circle cx="271" cy="71" r="15" fill="#dbba93" /><circle cx="326" cy="71" r="12" fill="#e2cf9d" /><ellipse cx="326" cy="71" rx="20" ry="5" /><circle cx="385" cy="71" r="10" fill="#b7dedc" /><circle cx="440" cy="71" r="10" fill="#8bb8d7" /><text x="28" y="119" textAnchor="middle">Sol</text><text x="77" y="119" textAnchor="middle">Mercurio</text><text x="124" y="137" textAnchor="middle">Venus</text><text x="171" y="119" textAnchor="middle">Tierra</text><text x="218" y="137" textAnchor="middle">Marte</text><text x="271" y="119" textAnchor="middle">Júpiter</text><text x="326" y="137" textAnchor="middle">Saturno</text><text x="385" y="119" textAnchor="middle">Urano</text><text x="440" y="137" textAnchor="middle">Neptuno</text></>,
  },
  exploration: {
    caption: 'Los satélites orbitan astros, las sondas investigan destinos, las estaciones alojan tripulaciones y los transbordadores transportaban personas y equipos.',
    drawing: <><circle cx="76" cy="75" r="21" fill="#a9d8e1" /><rect x="58" y="28" width="16" height="12" fill="#e1bd80" /><path d="M40 25h18v18H40zm34 0h18v18H74z" fill="#adcadd" /><path d="M168 45h28l12 19-12 19h-28l-12-19zM181 44V24m-9 0h18" fill="#dbccae" /><rect x="270" y="50" width="56" height="24" rx="8" fill="#dbccae" /><path d="M241 43h29v38h-29zm85 0h29v38h-29z" fill="#adcadd" /><path d="m407 80 37-41 20 12-18 38-20-5-14 10z" fill="#e5e9e9" /><text x="70" y="133" textAnchor="middle">Satélite</text><text x="182" y="133" textAnchor="middle">Sonda</text><text x="298" y="133" textAnchor="middle">Estación</text><text x="432" y="133" textAnchor="middle">Transbordador</text></>,
  },
  nebula: {
    caption: 'La hipótesis nebular explica que una nube de gas y polvo colapsó, formó el Sol y un disco donde se agruparon materiales que dieron origen a planetas.',
    drawing: <><path d="M30 81c-15-32 31-56 55-37 25-16 55 6 41 31 12 26-21 45-45 31-25 16-57 2-51-25z" fill="#d8dfdf" /><ellipse cx="252" cy="80" rx="65" ry="22" fill="#e5c498" /><circle cx="252" cy="80" r="15" fill="#f4d57c" /><circle cx="395" cy="80" r="19" fill="#f4d57c" /><circle cx="438" cy="80" r="6" fill="#9acdd9" /><circle cx="477" cy="80" r="9" fill="#dbba93" /><path d="M140 80h37m-8-6 8 6-8 6M325 80h37m-8-6 8 6-8 6" /><text x="77" y="145" textAnchor="middle">Nube</text><text x="252" y="145" textAnchor="middle">Sol y disco</text><text x="438" y="145" textAnchor="middle">Planetas</text></>,
  },
  cosmos: {
    caption: 'El modelo del Big Bang describe un Universo temprano caliente y denso que se expandió y enfrió. El esquema resume etapas y no representa una explosión desde un centro del espacio.',
    drawing: <><path d="M35 88h450m-10-7 10 7-10 7" /><circle cx="70" cy="88" r="10" fill="#e6a16c" /><circle cx="190" cy="88" r="14" fill="#e9c78e" /><circle cx="310" cy="88" r="17" fill="#b9d8e4" /><circle cx="430" cy="88" r="21" fill="#d3c3e3" /><text x="70" y="44" textAnchor="middle">Caliente y denso</text><text x="190" y="134" textAnchor="middle">Átomos</text><text x="310" y="44" textAnchor="middle">Estrellas</text><text x="430" y="134" textAnchor="middle">Galaxias</text></>,
  },
  mixtures: {
    caption: 'Una sustancia pura tiene composición definida; una mezcla reúne sustancias. En una mezcla homogénea no se distinguen sus componentes a simple vista; en una heterogénea sí pueden distinguirse fases.',
    drawing: <><path d="M35 40h110v79H35zM205 40h110v79H205zM375 40h110v79H375z" /><circle cx="65" cy="62" r="5" fill="#7fa7b7" /><circle cx="95" cy="62" r="5" fill="#7fa7b7" /><circle cx="65" cy="96" r="5" fill="#7fa7b7" /><circle cx="95" cy="96" r="5" fill="#7fa7b7" /><path d="M206 66h108v52H206z" fill="#b6dce3" /><circle cx="230" cy="83" r="3" fill="#bf9377" /><circle cx="265" cy="100" r="3" fill="#bf9377" /><circle cx="292" cy="83" r="3" fill="#bf9377" /><path d="M376 66h108v52H376z" fill="#b6dce3" /><path d="M376 103h108v15H376z" fill="#c5a27e" /><text x="90" y="146" textAnchor="middle">Sustancia pura</text><text x="260" y="146" textAnchor="middle">Homogénea</text><text x="430" y="146" textAnchor="middle">Heterogénea</text></>,
  },
  separation: {
    caption: 'Cada método aprovecha propiedades distintas, como el tamaño de las partículas, el magnetismo o la facilidad de evaporación. La elección depende de la mezcla.',
    drawing: <><path d="M31 40h65L74 75v36H54V75z" fill="#e2eff1" /><path d="M39 54h49M54 76h20" /><path d="M155 96h70l-8 20h-54zM170 85q-5-10 0-19m20 19q-5-10 0-19" fill="#e4edef" /><path d="M285 42v46a18 18 0 0 0 36 0V42h-12v46a6 6 0 0 1-12 0V42z" fill="#dcaaa0" /><path d="M382 60h80v22h-80zm0 22 12 24h56l12-24M395 70h2m12 0h2m12 0h2m12 0h2" /><text x="64" y="150" textAnchor="middle">Filtración</text><text x="190" y="150" textAnchor="middle">Evaporación</text><text x="303" y="150" textAnchor="middle">Imán</text><text x="422" y="150" textAnchor="middle">Tamizado</text></>,
  },
  geological: {
    caption: 'Cronología simplificada y no proporcional. El Precámbrico es un conjunto de eones, no una sola era; Paleozoico, Mesozoico y Cenozoico son eras.',
    drawing: <><path d="M35 85h450m-10-8 10 8-10 8" /><circle cx="85" cy="85" r="10" fill="#8fbca4" /><circle cx="200" cy="85" r="10" fill="#b6d09c" /><circle cx="315" cy="85" r="10" fill="#e2bf8e" /><circle cx="430" cy="85" r="10" fill="#dcae9e" /><text x="85" y="45" textAnchor="middle">Precámbrico</text><text x="85" y="125" textAnchor="middle">Vida temprana</text><text x="200" y="45" textAnchor="middle">Paleozoico</text><text x="200" y="125" textAnchor="middle">Vida en tierra</text><text x="315" y="45" textAnchor="middle">Mesozoico</text><text x="315" y="125" textAnchor="middle">Dinosaurios</text><text x="430" y="45" textAnchor="middle">Cenozoico</text><text x="430" y="125" textAnchor="middle">Mamíferos</text></>,
  },
  fossils: {
    caption: 'Algunos restos o huellas quedan enterrados, se preservan en sedimentos y pueden quedar expuestos por la erosión. No todos los organismos se fosilizan.',
    drawing: <><path d="M20 100h130v25H20zM195 75h130v50H195zM370 100h130v25H370z" fill="#d6b998" /><path d="M38 94q15-23 30 0m-15-15v18M205 93h110m-110 14h110M380 106h110" /><path d="M245 100q12-13 24 0m-12-9v17M432 97q12-13 24 0m-12-9v17" stroke="#8a725e" /><path d="M155 100h30m-7-6 7 6-7 6M330 100h30m-7-6 7 6-7 6" /><text x="85" y="151" textAnchor="middle">Restos o huellas</text><text x="260" y="151" textAnchor="middle">Enterramiento</text><text x="435" y="151" textAnchor="middle">Exposición</text></>,
  },
};

export default function GeofisicaVisual({ type }) {
  const visual = visuals[type];
  return (
    <figure className="study-visual geofisica-visual">
      <div className="geofisica-drawing" tabIndex={0} aria-label="Ilustración desplazable horizontalmente">
        <svg viewBox={visual.viewBox || '0 0 520 180'} aria-hidden="true">
          <g fill="none" stroke="#5d716e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{visual.drawing}</g>
        </svg>
      </div>
      <span className="geofisica-scroll-hint">Deslizá la ilustración para verla completa.</span>
      <figcaption>{visual.caption}</figcaption>
    </figure>
  );
}
