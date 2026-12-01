'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Atom, Bird, BookOpen, Bug, Check, ChevronDown, CircleHelp, CirclePlay, Clock3, CloudRain, Compass, Download, Droplets, Earth, Flower2, GraduationCap, HeartPulse, Leaf, Lightbulb, Menu, Microscope, Mountain, PawPrint, Search, Sparkles, Sun, TreeDeciduous, X, Zap } from 'lucide-react';
import { blocks } from './data';
import { quizBanks } from './quiz-bank';
import EnergyVisual from './energy-visuals';
import GeofisicaVisual from './geofisica-visuals';

const icons = { heart: HeartPulse, leaf: Leaf, zap: Zap, globe: Earth };
const subjects = ['Ciencias', 'Matemáticas', 'Español', 'Educación Ciudadana', 'Estudios Sociales'];

function getEvidenceCodes(specifications, topicIndex, section) {
  return (specifications || []).flatMap((specification) =>
    specification.evidence.flatMap((evidence, index) =>
      evidence.targets.some(([topic, target]) => topic === topicIndex && (section === undefined || target === section))
        ? [`${specification.id}.${index + 1}`]
        : []
    )
  );
}

function getTopicSearchText(topic, block, index) {
  const content = [topic.title, topic.text, topic.key, topic.example, topic.note, ...(topic.flow || [])];
  if (topic.cards) content.push(...topic.cards.flatMap((card) => [card.title, card.text, ...(card.details || []).flat(), card.figure?.alt, card.figure?.caption]));
  if (topic.table) content.push(...topic.table.headers, ...topic.table.rows.flat());
  if (topic.figures) content.push(...topic.figures.flatMap((figure) => [figure.alt, figure.caption]));
  if (topic.sources) content.push(...topic.sources.map((source) => source.label));
  if (topic.videos) content.push(...topic.videos.flatMap((video) => [video.title, video.channel]));
  content.push(...getEvidenceCodes(block.specifications, index));
  return content.filter(Boolean).join(' ');
}

function VideoDialog({ video, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} className="video-dialog" aria-labelledby="video-dialog-title" onClose={onClose} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dialogRef.current.close();
      }
    }}>
      <div className="video-dialog-header">
        <div><h2 id="video-dialog-title">{video.title}</h2><p>{video.channel} · YouTube</p></div>
        <button type="button" className="video-dialog-close" aria-label="Cerrar video" autoFocus onClick={() => dialogRef.current.close()}><X size={20} /></button>
      </div>
      <div className="video-player">
        <iframe title={`Video: ${video.title}`} src={`https://www.youtube-nocookie.com/embed/${video.id}`} allow="encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      <p className="video-dialog-note">Si el video no está disponible o no permite reproducirse aquí, podés verlo directamente en YouTube.</p>
      <a className="video-dialog-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Abrir en YouTube <ArrowUpRight size={15} aria-hidden="true" /></a>
    </dialog>
  );
}

function VideoList({ videos, onSelect }) {
  return <ul className="video-list">{videos.map((video) => <li key={video.id}><button type="button" aria-haspopup="dialog" onClick={() => onSelect(video)}><span><strong>{video.title}</strong><small>{video.channel} · Ver video</small></span><CirclePlay size={18} aria-hidden="true" /></button></li>)}</ul>;
}

function VideoCatalog({ onSelect }) {
  return (
    <section className="video-catalog" aria-labelledby="video-catalog-title">
      <h3 id="video-catalog-title">Videos de Ciencias</h3>
      <p>Explorá los videos por bloque y tema. Al abrir uno se conecta con YouTube; su disponibilidad puede cambiar.</p>
      {blocks.map((block) => {
        const topics = block.topics.filter((topic) => topic.videos?.length);
        const count = topics.reduce((total, topic) => total + topic.videos.length, 0);
        if (!count) return null;
        return <details className="video-category" key={block.id} open>
          <summary><strong>{block.title}</strong><span>{count} {count === 1 ? 'video' : 'videos'}</span><ChevronDown size={16} aria-hidden="true" /></summary>
          {topics.map((topic) => <section className="video-category-topic" key={topic.title}><h4>{topic.title}</h4><VideoList videos={topic.videos} onSelect={onSelect} /></section>)}
        </details>;
      })}
    </section>
  );
}

function SourceFigures({ figures }) {
  return (
    <div className="source-figures">
      <p className="visual-heading">Ilustraciones de la guía PDF</p>
      <div className="source-figure-grid">
        {figures.map((figure) => (
          <figure className="source-figure" key={figure.src}>
            <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} unoptimized />
            <figcaption>{figure.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function EvidenceMarkers({ specifications, topicIndex, section }) {
  const codes = getEvidenceCodes(specifications, topicIndex, section);
  if (!codes.length) return null;
  return <div className="evidence-markers"><span>Temario:</span>{(specifications || []).flatMap((specification) =>
    specification.evidence.map((evidence, index) => {
      const code = `${specification.id}.${index + 1}`;
      return codes.includes(code) ? <span className="evidence-marker" key={code}><strong>{code}</strong> · {evidence.text}</span> : null;
    })
  )}</div>;
}

function Specifications({ specifications, blockId, onOpenTarget }) {
  return (
    <section className="specifications" aria-labelledby="specifications-title">
      <h4 id="specifications-title">Mapa del temario</h4>
      <p>Identificá cada evidencia y visitá sus explicaciones. Los enlaces muestran dónde se aborda cada punto, pero no certifican una cobertura exhaustiva.</p>
      <p className="specifications-note">A1.1 significa afirmación A1, evidencia 1. Los ítems son los indicados en la tabla proporcionada; no son las preguntas de práctica.</p>
      <p className="specifications-note">«Cobertura parcial» indica que faltan aspectos; «Pendiente» señala que aún no hay una explicación específica en esta guía.</p>
      {specifications.map((specification, specificationIndex) => (
        <details className="specification" key={specification.id} open={specificationIndex === 0}>
          <summary>
            <span className="specification-code">{specification.id}</span>
            <span><strong>{specification.title}</strong><small>{specification.evidence.length} evidencias · {specification.items} ítems en la tabla</small></span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <ol className="evidence-list">
            {specification.evidence.map((evidence, index) => {
              const code = `${specification.id}.${index + 1}`;
              return <li key={code}>
                <div className="evidence-description"><strong>{code}</strong><span>{evidence.text}</span></div>
                {evidence.status && <p className={`evidence-status ${evidence.status}`}><strong>{evidence.status === 'parcial' ? 'Cobertura parcial:' : 'Pendiente:'}</strong> {evidence.gap}</p>}
                {evidence.targets.length > 0 && <div className="evidence-links">{evidence.targets.map(([topic, section, label]) => (
                  <button type="button" key={`${topic}-${section}`} onClick={() => onOpenTarget(topic, section)} aria-label={`${code}: ver ${label}`} aria-controls={`topic-${blockId}-${topic}-${section}`}>{label} <ArrowUpRight size={13} aria-hidden="true" /></button>
                ))}</div>}
              </li>;
            })}
          </ol>
        </details>
      ))}
      <a className="specifications-source" href="/recursos/tabla-ciencias-02-2026.pdf" target="_blank" rel="noreferrer">Consultar tabla de especificaciones <ArrowUpRight size={13} aria-hidden="true" /></a>
    </section>
  );
}

const cardVisuals = {
  habits: {
    caption: 'Hábitos que ayudan a cuidar el cuerpo',
    rows: [{ items: [['water', 'Agua'], ['food', 'Alimentación variada'], ['exercise', 'Actividad física'], ['sleep', 'Descanso']] }],
  },
  ball: {
    caption: 'De la percepción al movimiento',
    rows: [{ flow: true, items: [['eye', 'Ojos: perciben'], ['brain', 'Sistema nervioso: coordina'], ['ball', 'Músculos: actúan']] }],
  },
  running: {
    caption: 'El oxígeno llega a los músculos',
    rows: [{ flow: true, items: [['lungs', 'Pulmones: captan oxígeno'], ['heart', 'Corazón y sangre: transportan'], ['muscle', 'Músculos: utilizan oxígeno']] }],
  },
  nutrients: {
    caption: 'Dos recorridos que trabajan juntos',
    rows: [
      { label: 'Nutrientes', flow: true, items: [['intestine', 'Intestino: absorbe'], ['blood', 'Sangre: transporta'], ['cell', 'Células: utilizan']] },
      { label: 'Desechos', flow: true, items: [['cell', 'Células: producen'], ['blood', 'Sangre: transporta'], ['kidney', 'Riñones: forman orina']] },
    ],
  },
  community: {
    caption: 'Acciones para cuidar la salud en comunidad',
    rows: [{ items: [['water', 'Agua segura'], ['wash', 'Lavado de manos'], ['people', 'Espacios para moverse']] }],
  },
  institutions: {
    caption: 'Instituciones que apoyan la salud',
    rows: [{ items: [['clinic', 'Servicios de salud'], ['school', 'Escuelas y educación'], ['people', 'Espacios comunitarios']] }],
  },
  'bio-living': { caption: 'Ejemplos de seres vivos', rows: [{ items: [['bio-plant', 'Planta'], ['bio-fish', 'Animal'], ['bio-mushroom', 'Hongo']] }] },
  'bio-nonliving': { caption: 'Condiciones y componentes no vivos', rows: [{ items: [['bio-sun', 'Luz'], ['water', 'Agua'], ['bio-rock', 'Suelo y rocas']] }] },
  'bio-habitat': { caption: 'Lugar y función son diferentes', rows: [{ items: [['bio-tree', 'Hábitat: bosque'], ['bio-bee', 'Nicho: polinizar']] }] },
  'bio-benefits': { caption: 'Algunos beneficios de la biodiversidad', rows: [{ items: [['bio-plant', 'Alimentos'], ['bio-bee', 'Polinización'], ['water', 'Regulación del agua']] }] },
  'bio-cells': { caption: 'Compará el número de células', rows: [{ items: [['bio-bacteria', 'Una célula: bacteria'], ['bio-tree', 'Muchas células: árbol']] }] },
  'bio-vertebrates': { caption: 'Ejemplos de animales', rows: [{ items: [['bio-fish', 'Con columna: pez'], ['bio-butterfly', 'Sin columna: mariposa']] }] },
  'bio-feeding': { caption: 'Dos formas de obtener alimento', rows: [{ items: [['bio-plant', 'Autótrofo: produce'], ['bio-deer', 'Heterótrofo: consume']] }] },
  'bio-breathing': { caption: 'El medio acuático no determina cómo respira un animal', rows: [{ items: [['bio-fish', 'Pez: branquias'], ['lungs', 'Delfín: pulmones']] }] },
  'bio-reproduction': { caption: 'Dos formas de reproducción', rows: [{ label: 'Sexual: se unen gametos', items: [['cell', 'Gameto'], ['cell', 'Gameto']] }, { label: 'Asexual: sin unión de gametos', items: [['bio-bacteria', 'Un progenitor']] }] },
  'bio-adaptations': { caption: 'Ejemplos de adaptaciones', rows: [{ items: [['bio-cactus', 'Estructura: espinas'], ['bio-tree', 'Función: tolerancia a sal'], ['bio-heron', 'Conducta: migración']] }] },
  'bio-environments': { caption: 'Estructuras para distintos medios', rows: [{ items: [['bio-fish', 'Agua: aletas'], ['bio-butterfly', 'Aire: alas']] }] },
  'bio-individual': { caption: 'Un organismo', rows: [{ items: [['bio-heron', 'Una garza']] }] },
  'bio-population': { caption: 'Misma especie en un lugar', rows: [{ items: [['bio-heron', 'Garza'], ['bio-heron', 'Garza']] }] },
  'bio-community': { caption: 'Distintas especies', rows: [{ items: [['bio-heron', 'Garza'], ['bio-fish', 'Pez'], ['bio-plant', 'Planta']] }] },
  'bio-ecosystem': { caption: 'Seres vivos y medio físico', rows: [{ items: [['bio-fish', 'Pez'], ['bio-plant', 'Planta'], ['water', 'Agua']] }] },
  'bio-biosphere': { caption: 'Zonas de la Tierra con vida', rows: [{ items: [['bio-earth', 'Biosfera']] }] },
  'bio-monera': { caption: 'Ejemplo del modelo escolar', rows: [{ items: [['bio-bacteria', 'Bacteria']] }] },
  'bio-protista': { caption: 'Ejemplos del modelo escolar', rows: [{ items: [['bio-protist', 'Protozoo'], ['bio-algae', 'Alga']] }] },
  'bio-fungi': { caption: 'Hongos uni y pluricelulares', rows: [{ items: [['bio-yeast', 'Levadura'], ['bio-mushroom', 'Seta']] }] },
  'bio-plantae': { caption: 'Ejemplo de planta', rows: [{ items: [['bio-plant', 'Planta']] }] },
  'bio-animalia': { caption: 'Ejemplos de animales', rows: [{ items: [['bio-fish', 'Pez'], ['bio-butterfly', 'Mariposa']] }] },
  'bio-competition': { caption: 'Disputan territorio', rows: [{ items: [['bio-deer', 'Venado'], ['bio-deer', 'Venado']] }] },
  'bio-cooperation': { caption: 'La manada protege a sus crías', rows: [{ items: [['bio-deer', 'Adulto'], ['bio-deer', 'Cría']] }] },
  'bio-mutualism': { caption: 'Néctar y polinización: ambos se benefician', rows: [{ items: [['bio-bee', 'Abeja'], ['bio-flower', 'Flor']] }] },
  'bio-commensalism': { caption: 'La orquídea usa el árbol como soporte', rows: [{ items: [['bio-flower', 'Orquídea'], ['bio-tree', 'Árbol']] }] },
  'bio-parasitism': { caption: 'La garrapata se alimenta del hospedador', rows: [{ items: [['bio-tick', 'Garrapata'], ['bio-deer', 'Mamífero']] }] },
  'bio-predation': { caption: 'El ave captura al insecto', rows: [{ items: [['bio-heron', 'Ave'], ['bio-bee', 'Insecto']] }] },
  'bio-photosynthesis-io': {
    caption: 'La planta usa luz, agua y CO₂ para producir glucosa y oxígeno',
    rows: [
      { label: 'Entradas', items: [['bio-sun', 'Luz'], ['water', 'Agua'], ['bio-co2', 'Dióxido de carbono']] },
      { label: 'Proceso', items: [['bio-plant', 'Fotosíntesis']] },
      { label: 'Salidas', items: [['bio-glucose', 'Glucosa'], ['bio-oxygen', 'Oxígeno']] },
    ],
  },
  'bio-producers': { caption: 'Producen materia orgánica con la fotosíntesis', rows: [{ items: [['bio-plant', 'Planta'], ['bio-algae', 'Alga']] }] },
  'bio-consumers': { caption: 'Ejemplo: del alimento a quien lo consume', rows: [{ flow: true, items: [['bio-plant', 'Planta: productor'], ['bio-caterpillar', 'Oruga: primario'], ['bio-smallbird', 'Ave: secundario'], ['bio-raptor', 'Halcón: terciario']] }] },
  'bio-decomposers': { caption: 'Los nutrientes pueden volver al ambiente', rows: [{ flow: true, items: [['bio-leaf', 'Restos'], ['bio-decomposer', 'Hongos y bacterias'], ['bio-soil', 'Nutrientes en el suelo']] }] },
  'bio-food-web': {
    caption: 'Estas cadenas comparten plantas y forman parte de una red',
    rows: [
      { label: 'Cadena 1', flow: true, items: [['bio-plant', 'Planta'], ['bio-caterpillar', 'Oruga'], ['bio-smallbird', 'Ave']] },
      { label: 'Cadena 2', flow: true, items: [['bio-plant', 'Planta'], ['bio-aphid', 'Pulgón'], ['bio-ladybug', 'Mariquita']] },
    ],
  },
  'bio-energy-matter': {
    caption: 'La energía fluye; la materia puede reciclarse',
    rows: [
      { label: 'Energía: parte se disipa como calor', flow: true, items: [['bio-sun', 'Luz'], ['bio-plant', 'Planta'], ['bio-caterpillar', 'Oruga']] },
      { label: 'Materia: los nutrientes pueden volver al suelo', flow: true, items: [['bio-leaf', 'Restos'], ['bio-decomposer', 'Descomponedores'], ['bio-soil', 'Nutrientes del suelo'], ['bio-plant', 'Planta']] },
    ],
  },
  'bio-biological-control': { caption: 'La mariquita come pulgones que se alimentan de la planta', rows: [{ flow: true, items: [['bio-plant', 'Planta'], ['bio-aphid', 'Pulgón'], ['bio-ladybug', 'Mariquita']] }] },
};

function CardSymbol({ type }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill={type.startsWith('bio-') ? '#edf6ed' : '#f9e9eb'} />
      <g fill="none" stroke="#9e3150" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {type === 'water' && <><path d="M32 10C25 21 18 28 18 38a14 14 0 0 0 28 0c0-10-7-17-14-28Z" fill="#dbeef1" stroke="#508995" /><path d="M24 39c0 5 3 8 7 9" stroke="#508995" /></>}
        {type === 'food' && <><circle cx="32" cy="33" r="19" fill="#fff" /><circle cx="32" cy="33" r="13" stroke="#dfb9a2" /><path d="M20 33h24M32 20v26" stroke="#dfb9a2" /><path d="M24 29c1-5 5-6 7-2 2-4 6-3 7 1-3 5-8 7-14 1Z" fill="#a9c5a0" stroke="#70986b" /><path d="M29 36c3 0 6 2 7 6h-9c-1-2 0-5 2-6Z" fill="#e6b778" stroke="#c58f4b" /></>}
        {type === 'exercise' && <><circle cx="34" cy="15" r="5" fill="#fff" /><path d="m31 24-7 9 10 5 5 11m-5-11-8 10-7 2m12-26 8 5 7-2m-22 6-6 4" /></>}
        {type === 'sleep' && <><path d="M39 14a18 18 0 1 0 12 27A18 18 0 0 1 39 14Z" fill="#d9d4eb" stroke="#806c9a" /><path d="M44 13v6m-3-3h6M50 24v4m-2-2h4" stroke="#806c9a" /></>}
        {type === 'eye' && <><path d="M8 32s9-12 24-12 24 12 24 12-9 12-24 12S8 32 8 32Z" fill="#fff" /><circle cx="32" cy="32" r="7" fill="#b5d3d5" stroke="#508995" /><circle cx="32" cy="32" r="2" fill="#508995" stroke="none" /></>}
        {type === 'brain' && <><path d="M32 17c-5-6-12-2-12 4-6 0-8 7-4 11-4 5-1 11 5 11 1 6 7 8 11 4 4 4 10 2 11-4 6 0 9-6 5-11 4-4 2-11-4-11 0-6-7-10-12-4Z" fill="#e8c1cb" /><path d="M32 17v30m-12-19c5-1 7 2 7 5m17-5c-5-1-7 2-7 5m-16 7c3-2 5-2 7 0m15 0c-3-2-5-2-7 0" /></>}
        {type === 'ball' && <><circle cx="42" cy="20" r="10" fill="#fff" /><path d="m38 12 7 1 4 6-3 6-7 2-5-5 1-6 3-4m-26 35 9-10 8 3 7-7m-17 16 6-5 7 3 9-11" /></>}
        {type === 'lungs' && <><path d="M32 12v18m-5-8 5 6 5-6" /><path d="M27 27c-4-4-8-2-11 4-3 6-5 15-2 19 3 3 10 2 13-1V27Zm10 0c4-4 8-2 11 4 3 6 5 15 2 19-3 3-10 2-13-1V27Z" fill="#efbec7" /></>}
        {type === 'heart' && <path d="M32 50S12 39 12 25c0-10 13-15 20-5 7-10 20-5 20 5 0 14-20 25-20 25Z" fill="#e8a4b2" />}
        {type === 'muscle' && <><path d="M14 39c4 0 6-4 7-9l2-9 7 2-1 9c5 0 8 2 10 5l5-3 5 3v9c-7 5-24 7-35 1v-8Z" fill="#e6b7a4" /><path d="M29 32c3 1 5 3 6 6" /></>}
        {type === 'intestine' && <><path d="M20 13h24c4 0 7 3 7 7v24c0 4-3 7-7 7H20c-4 0-7-3-7-7V20c0-4 3-7 7-7Z" stroke="#b37c68" /><path d="M23 22h15c5 0 5 5 0 5H25c-5 0-5 5 0 5h14c5 0 5 5 0 5H25c-5 0-5 5 0 5h14" stroke="#d08a72" strokeWidth="4" /></>}
        {type === 'blood' && <><path d="M10 24c12 3 32 3 44 0v16c-12-3-32-3-44 0V24Z" fill="#f1c2ca" /><ellipse cx="22" cy="32" rx="5" ry="3" fill="#cf6379" /><ellipse cx="41" cy="32" rx="5" ry="3" fill="#cf6379" /></>}
        {type === 'cell' && <><circle cx="32" cy="32" r="20" fill="#f7e2e8" /><circle cx="33" cy="31" r="8" fill="#d8c6e4" stroke="#806c9a" /><path d="M18 29h3m20 11h3M24 43h3" stroke="#806c9a" /></>}
        {type === 'kidney' && <><path d="M25 14c-11-4-17 5-15 17 2 13 9 18 16 13 4-3 2-9-1-12-2-3-1-8 0-11 1-3 2-6 0-7Zm14 0c11-4 17 5 15 17-2 13-9 18-16 13-4-3-2-9 1-12 2-3 1-8 0-11-1-3-2-6 0-7Z" fill="#dba4b1" /><path d="M24 38c2 4 3 7 3 12m13-12c-2 4-3 7-3 12" /></>}
        {type === 'wash' && <><path d="M14 34c6 0 9 3 12 6l9 1c3 0 4 4 0 5l-13 1-9-6m13-12 3-7m5 7 3-9m4 10 4-6m-32-4h14m-9-5v5" /><path d="M22 22c0 3-2 5-4 5s-4-2-4-5c0-2 2-5 4-7 2 2 4 5 4 7Z" fill="#dbeef1" stroke="#508995" /></>}
        {type === 'people' && <><circle cx="22" cy="21" r="6" fill="#fff" /><circle cx="42" cy="21" r="6" fill="#fff" /><path d="M11 45c0-8 4-13 11-13s11 5 11 13m-2 0c0-8 4-13 11-13s11 5 11 13" /></>}
        {type === 'clinic' && <><path d="M15 49V16h34v33H15Zm12 0V39h10v10" fill="#fff" /><path d="M28 22h8m-4-4v8" strokeWidth="4" /><path d="M21 32h5m12 0h5" /></>}
        {type === 'school' && <><path d="m11 25 21-12 21 12M16 25v24h32V25M27 49V37h10v12" fill="#fff" /><path d="M22 30h5m10 0h5M32 14V8h8v6" /></>}
        {type === 'bio-plant' && <g stroke="#58815b"><path d="M32 52V22M32 39c-9 0-15-5-16-13 9 0 15 3 16 13Zm0-9c2-9 8-13 17-13-1 8-7 13-17 13Z" fill="#afd2a5" /><path d="M22 52h20" stroke="#a57758" /></g>}
        {type === 'bio-tree' && <g stroke="#56815c"><path d="M28 34h8v19h-8z" fill="#b99577" stroke="#997256" /><path d="M32 10c-7 0-11 5-11 10-7 1-10 6-9 11 1 7 8 9 14 8 4 4 10 4 14 0 7 1 13-2 13-9 0-5-4-9-10-10 0-6-4-10-11-10Z" fill="#a8d09d" /></g>}
        {type === 'bio-heron' && <g stroke="#657f80"><path d="M20 31c3 7 11 11 20 7 4-2 5-5 5-9-6 2-10 1-13-1 0-5 4-7 7-11 2-3 1-7-3-7-5 0-7 4-5 7-7 5-10 9-11 14Z" fill="#fff" /><path d="M39 14h10l-9 4" fill="#e1ae61" stroke="#b88c4d" /><path d="M28 40v12m8-12v12m-12 0h8m1 0h8" /><circle cx="36" cy="14" r="1" fill="#41555a" stroke="none" /></g>}
        {type === 'bio-fish' && <g stroke="#518896"><path d="M14 32c8-13 24-14 34-4l8-6v20l-8-6c-10 10-26 9-34-4Z" fill="#b8dde2" /><path d="M28 23c-3 5-3 13 0 18M31 32h14m-11-4v8m5-7v6" /><circle cx="21" cy="30" r="1.5" fill="#456a75" stroke="none" /></g>}
        {type === 'bio-mushroom' && <g stroke="#a46d56"><path d="M28 34h8l2 15c-3 3-9 3-12 0Z" fill="#f7ead1" /><path d="M13 34c2-11 10-18 19-18s17 7 19 18Z" fill="#dc9b83" /><path d="M21 27h1m11-7h1m8 8h1" stroke="#fff" strokeWidth="4" /></g>}
        {type === 'bio-sun' && <g stroke="#ca9b43"><circle cx="32" cy="32" r="12" fill="#f6db85" /><path d="M32 9v7m0 32v7M9 32h7m32 0h7M16 16l5 5m22 22 5 5m0-32-5 5M21 43l-5 5" /></g>}
        {type === 'bio-rock' && <g stroke="#81786b"><path d="M11 45 18 27l14-10 11 8 10 20Z" fill="#d8d1c5" /><path d="m18 27 9 5 5-15m-5 15 5 13m11-20-6 10 16 10" /></g>}
        {type === 'bio-earth' && <g stroke="#568694"><circle cx="32" cy="32" r="22" fill="#c6e8ed" /><path d="m17 18 8-6 6 3-1 5-6 3-2 6-5-1-3-5m18 10 7-4 10 3 3 6-6 2-4 8-6-1-2-7-5-3Z" fill="#9cc994" stroke="#6da078" /></g>}
        {type === 'bio-bee' && <g stroke="#917545"><ellipse cx="32" cy="35" rx="15" ry="10" fill="#f0ce72" /><path d="M27 26v18m9-18v18" /><path d="M28 25c-8-13-15-5-7 3m16-3c8-13 15-5 7 3" fill="#fff" stroke="#8dafad" /><path d="m17 34-6-3m36 4 6 1M22 25l-4-6m25 6 4-6" /><circle cx="45" cy="33" r="1" fill="#64533c" stroke="none" /></g>}
        {type === 'bio-butterfly' && <g stroke="#9773a1"><path d="M30 30C18 12 10 15 12 26c1 6 6 8 14 9-12 3-12 13-4 14 5 0 8-5 10-10 2 5 5 10 10 10 8-1 8-11-4-14 8-1 13-3 14-9 2-11-6-14-18 4Z" fill="#d9c4e7" /><path d="M32 27v18m-2-18-5-7m9 7 5-7" /><circle cx="20" cy="25" r="2" fill="#f5d992" stroke="none" /><circle cx="44" cy="25" r="2" fill="#f5d992" stroke="none" /></g>}
        {type === 'bio-bacteria' && <g stroke="#648f77"><rect x="14" y="21" width="36" height="22" rx="11" fill="#b9ddbb" transform="rotate(-20 32 32)" /><path d="M20 22 16 17m27 25 4 5m-29-8-6 2m35-17 5-3" /><path d="m25 33 4-4 5 5 5-4" /></g>}
        {type === 'bio-protist' && <g stroke="#668f98"><path d="M17 37c-5-7 0-19 10-21 12-4 25 2 23 14-1 10-10 19-21 19-6 0-10-4-12-12Z" fill="#c7e9e9" /><circle cx="31" cy="31" r="7" fill="#c9b8de" stroke="#8f78aa" /><path d="m15 24-4-3m4 10H9m8 13-4 4m34-27 4-4m-1 20 5 3" /></g>}
        {type === 'bio-algae' && <g stroke="#548664"><path d="M32 51c0-15-3-25-10-36m10 36c0-17 4-27 10-39M32 39c-9 0-13-5-15-10 9 0 13 3 15 10Zm1-9c2-8 7-12 15-13-1 7-6 12-15 13Z" fill="#a7d5ad" /><path d="M18 53h28" /></g>}
        {type === 'bio-yeast' && <g stroke="#a8815c"><ellipse cx="30" cy="34" rx="13" ry="16" fill="#f4dfb9" /><circle cx="43" cy="19" r="7" fill="#f4dfb9" /><circle cx="29" cy="33" r="4" fill="#d5bb99" /></g>}
        {type === 'bio-deer' && <g stroke="#99745c"><path d="M14 31c0-8 6-12 15-12h9l5-6 6 4-1 10-6 3-2 13-2 9h-5l1-13H24l-2 13h-5l1-16c-3-1-4-3-4-5Z" fill="#dec2a5" /><path d="m44 14-2-6m2 6 5-5m-35 22-4-5" /><circle cx="45" cy="20" r="1" fill="#624e45" stroke="none" /></g>}
        {type === 'bio-flower' && <g stroke="#a36f99"><path d="M32 30v22m0-10c-6 0-10-3-12-7 6 0 10 2 12 7Zm0 4c6 0 10-3 12-7-6 0-10 2-12 7Z" stroke="#628c68" fill="#b5d8ad" /><path d="M32 27c-4 6-10 4-9-2-7 1-8-5-2-8 0-6 6-8 11-2 5-6 11-4 11 2 6 3 5 9-2 8 1 6-5 8-9 2Z" fill="#eac9df" /><circle cx="32" cy="22" r="3" fill="#f1d47f" stroke="#c6a45e" /></g>}
        {type === 'bio-tick' && <g stroke="#8c695c"><ellipse cx="32" cy="34" rx="11" ry="14" fill="#caa899" /><circle cx="32" cy="18" r="5" fill="#d9c0ad" /><path d="m21 25-8-5m9 12-11-1m11 8-9 5m9 1-6 6m27-26 8-5m-9 12 11-1m-11 8 9 5m-9 1 6 6" /></g>}
        {type === 'bio-cactus' && <g stroke="#5d916d"><path d="M27 50V17c0-7 10-7 10 0v15h5v-8c0-5 7-5 7 0v10c0 4-3 7-7 7h-5v9Z" fill="#a9d1a5" /><path d="M20 51h24M30 22v2m4 5v2m-4 7v2m14-11v2" /></g>}
        {type === 'bio-co2' && <g stroke="#6b9093"><circle cx="32" cy="32" r="20" fill="#dbeeed" /><text x="32" y="38" textAnchor="middle" fill="#496d70" stroke="none" fontSize="16" fontWeight="700">CO₂</text></g>}
        {type === 'bio-oxygen' && <g stroke="#6b9093"><circle cx="32" cy="32" r="20" fill="#dbeeed" /><text x="32" y="38" textAnchor="middle" fill="#496d70" stroke="none" fontSize="17" fontWeight="700">O₂</text></g>}
        {type === 'bio-glucose' && <g stroke="#b48f4e"><path d="m32 12 17 10v20L32 52 15 42V22Z" fill="#f6e5ad" /><path d="M23 32h18m-9-9v18" stroke="#d4b366" /></g>}
        {type === 'bio-caterpillar' && <g stroke="#698a53"><path d="M14 41h36" stroke="#947b5c" /><circle cx="18" cy="34" r="6" fill="#b6d59c" /><circle cx="27" cy="32" r="7" fill="#b6d59c" /><circle cx="37" cy="31" r="7" fill="#b6d59c" /><circle cx="46" cy="30" r="6" fill="#a2c784" /><path d="m44 24-2-5m6 5 3-5M20 40v3m9-4v4m9-5v5" /><circle cx="48" cy="29" r="1" fill="#435a3b" stroke="none" /></g>}
        {type === 'bio-smallbird' && <g stroke="#8a6e5d"><path d="M14 26c2 11 11 17 21 15 8-1 13-7 13-14 0-5-4-8-8-8-4 0-7 2-8 6-5 2-10 2-18 1Z" fill="#dbb99b" /><path d="m48 24 7 3-7 3" fill="#ebc47d" stroke="#b79054" /><path d="M22 30c4 6 9 7 14 3M29 41v8m6-8v8m-9 0h6m1 0h6" /><circle cx="43" cy="24" r="1" fill="#594a42" stroke="none" /></g>}
        {type === 'bio-raptor' && <g stroke="#826551"><path d="M10 26c9 0 15-3 20-9 5 6 8 8 14 8l5-5 4 4-3 5-6 2c-2 8-7 13-14 15-3-7-8-13-20-20Z" fill="#c6a083" /><path d="m20 27 9 7m-2-11 7 10m7-5 3 2" /><circle cx="48" cy="24" r="1" fill="#4a3e37" stroke="none" /></g>}
        {type === 'bio-leaf' && <g stroke="#9e815c"><path d="M14 17c20 0 33 8 35 26-18 4-32-3-35-26Z" fill="#d9c196" /><path d="M16 19c12 7 20 15 30 25m-21-19-1 8m10-1v7" /></g>}
        {type === 'bio-decomposer' && <g stroke="#9a765c"><path d="M18 37h7l1 11h-9Z" fill="#f4e6d0" /><path d="M9 37c1-8 6-13 12-13s11 5 12 13Z" fill="#dca188" /><rect x="34" y="28" width="18" height="10" rx="5" fill="#b9ddbb" stroke="#648f77" transform="rotate(-20 43 33)" /><path d="m35 27-3-3m18 13 3 3M13 51h37" /></g>}
        {type === 'bio-soil' && <g stroke="#a27e5e"><path d="M11 30c7-3 14-3 21 0 7 3 14 3 21 0v17H11Z" fill="#d8c1a6" /><path d="M11 30c7-3 14-3 21 0 7 3 14 3 21 0" stroke="#70986b" /><circle cx="22" cy="38" r="2" fill="#e1a65a" stroke="none" /><circle cx="34" cy="42" r="2" fill="#8dab6d" stroke="none" /><circle cx="44" cy="37" r="2" fill="#e1a65a" stroke="none" /></g>}
        {type === 'bio-aphid' && <g stroke="#6e9460"><path d="M22 28c0-8 5-13 10-13s10 5 10 13l3 13c1 6-5 10-13 10S18 47 19 41Z" fill="#b8dba4" /><path d="m25 18-3-6m17 6 3-6m-20 19-9-4m8 10-9 2m10 4-7 7m27-19 9-4m-8 10 9 2m-10 4 7 7" /><circle cx="28" cy="25" r="1" fill="#4d6947" stroke="none" /><circle cx="36" cy="25" r="1" fill="#4d6947" stroke="none" /></g>}
        {type === 'bio-ladybug' && <g stroke="#745c56"><ellipse cx="32" cy="35" rx="15" ry="17" fill="#d97971" /><path d="M32 20v31M25 21c-1-8 15-8 14 0" fill="#635c57" /><circle cx="25" cy="31" r="2" fill="#635c57" stroke="none" /><circle cx="39" cy="31" r="2" fill="#635c57" stroke="none" /><circle cx="25" cy="42" r="2" fill="#635c57" stroke="none" /><circle cx="39" cy="42" r="2" fill="#635c57" stroke="none" /><path d="m18 28-5-3m5 12-6 1m7 7-5 5m32-22 5-3m-5 12 6 1m-7 7 5 5" /></g>}
      </g>
    </svg>
  );
}

function CardVisual({ type, compact = false }) {
  const visual = cardVisuals[type];
  return (
    <figure className={`card-visual${type.startsWith('bio-') ? ' biodiversity-card-visual' : ''}${compact ? ' table-card-visual' : ''}`}>
      <figcaption>{visual.caption}</figcaption>
      {visual.rows.map((row) => (
        <div className="card-visual-row" key={row.label || visual.caption}>
          {row.label && <span className="card-visual-row-label">{row.label}</span>}
          <div className="card-visual-items">
            {row.items.map(([symbol, label], index) => (
              <div className="card-visual-step" key={`${symbol}-${index}`}>
                {row.flow && index > 0 && <span className="card-visual-arrow" aria-hidden="true">→</span>}
                <CardSymbol type={symbol} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </figure>
  );
}

const biodiversityVisuals = {
  'ecological-levels': {
    caption: 'De la escala más amplia a la más pequeña: cada nivel contiene al siguiente.',
    flow: true,
    items: [
      [Earth, 'Biosfera', 'Zonas de la Tierra con vida'],
      [TreeDeciduous, 'Ecosistema', 'Comunidad y medio físico'],
      [Bird, 'Comunidad', 'Poblaciones de distintas especies'],
      [PawPrint, 'Población', 'Individuos de una especie'],
      [Leaf, 'Individuo', 'Un organismo'],
    ],
  },
  classification: {
    caption: 'Compará organismos según sus células y características; estos criterios pueden combinarse.',
    items: [
      [Microscope, 'Bacteria', 'Unicelular'],
      [TreeDeciduous, 'Árbol', 'Pluricelular'],
      [PawPrint, 'Jaguar', 'Vertebrado'],
      [Bug, 'Mariposa', 'Invertebrada'],
    ],
  },
  'ecological-relationships': {
    caption: 'El signo indica si cada organismo se beneficia (+), se perjudica (−) o no se ve afectado de forma apreciable (0).',
    items: [
      [Flower2, 'Mutualismo: + / +', 'Abeja y flor'],
      [TreeDeciduous, 'Comensalismo: + / 0', 'Orquídea y árbol'],
      [Bug, 'Parasitismo: + / −', 'Garrapata y mamífero'],
      [Bird, 'Depredación: + / −', 'Ave e insecto'],
    ],
  },
  photosynthesis: {
    caption: 'La planta transforma agua y dióxido de carbono en glucosa usando energía de la luz y libera oxígeno.',
    flow: true,
    items: [
      [Droplets, 'Entradas', 'Agua + dióxido de carbono + luz'],
      [Sun, 'Fotosíntesis', 'La planta aprovecha la luz'],
      [Leaf, 'Salidas', 'Glucosa + oxígeno'],
    ],
  },
  conservation: {
    caption: 'Los climas y paisajes ofrecen distintas condiciones y hábitats en Costa Rica.',
    items: [
      [CloudRain, 'Bosque húmedo', 'Lluvias abundantes'],
      [Sun, 'Bosque seco', 'Estación seca marcada'],
      [Mountain, 'Bosque nuboso', 'Montaña y neblina'],
      [Droplets, 'Humedal', 'Presencia de agua'],
    ],
  },
};

function StudyVisual({ type }) {
  const biodiversityVisual = biodiversityVisuals[type];
  if (biodiversityVisual) {
    return (
      <figure className="study-visual">
        <ol className={`biodiversity-visual${biodiversityVisual.flow ? ' biodiversity-visual-flow' : ''}`}>
          {biodiversityVisual.items.map(([Icon, title, detail], index) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
              <strong>{title}</strong>
              <span>{detail}</span>
              {biodiversityVisual.flow && index < biodiversityVisual.items.length - 1 && <span className="biodiversity-arrow" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
        <figcaption>{biodiversityVisual.caption}</figcaption>
      </figure>
    );
  }

  if (type === 'cell') {
    return (
      <figure className="study-visual">
        <svg viewBox="0 0 700 300" role="img" aria-labelledby="cell-visual-title cell-visual-description">
          <title id="cell-visual-title">Partes principales de una célula animal</title>
          <desc id="cell-visual-description">Esquema de una célula con membrana, citoplasma, núcleo y mitocondrias.</desc>
          <ellipse cx="350" cy="150" rx="194" ry="108" fill="#fff3f4" stroke="#af2042" strokeWidth="5" />
          <ellipse cx="350" cy="150" rx="185" ry="99" fill="none" stroke="#e5b7c0" strokeWidth="2" />
          <circle cx="356" cy="151" r="52" fill="#e7dff0" stroke="#80649b" strokeWidth="3" />
          <circle cx="371" cy="139" r="14" fill="#b9a5ce" />
          <g fill="#e7a5b2" stroke="#af2042" strokeWidth="2">
            <rect x="229" y="106" width="55" height="22" rx="11" transform="rotate(-22 229 106)" />
            <rect x="422" y="181" width="55" height="22" rx="11" transform="rotate(18 422 181)" />
          </g>
          <g fill="none" stroke="#f8e3e7" strokeWidth="2">
            <path d="m244 105 28 15m-25-20 28 15m165 79 29 9m-26-16 29 9" />
          </g>
          <g fill="none" stroke="#8e7c7e" strokeWidth="1.5">
            <path d="m174 91-82-38H23m67 174-70 33H23m375-132 92-77h92m-101 143 84 54h62" />
          </g>
          <g fill="#51484a" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700">
            <text x="23" y="47">Membrana</text>
            <text x="23" y="278">Citoplasma</text>
            <text x="582" y="48">Núcleo</text>
            <text x="578" y="278">Mitocondria</text>
          </g>
        </svg>
        <figcaption>Esquema simplificado de una célula; sus partes no están dibujadas a escala.</figcaption>
      </figure>
    );
  }

  if (type === 'tissues') {
    return (
      <figure className="study-visual">
        <div className="tissue-illustrations" role="group" aria-label="Esquemas de los cuatro tejidos del cuerpo">
          <div className="tissue-illustration">
            <svg viewBox="0 0 120 80" aria-hidden="true">
              <g fill="#f3c9c4" stroke="#ad7773" strokeWidth="2">
                <path d="M8 24 20 12h16l12 12v23H8Z" /><path d="M48 24 60 12h16l12 12v23H48Z" /><path d="M88 24l8-12h16v35H88Z" />
                <path d="M8 48h40v22H8zM48 48h40v22H48zM88 48h24v22H88z" />
              </g>
              <path d="M7 72h106" stroke="#80649b" strokeWidth="3" />
            </svg>
            <strong>Epitelial</strong>
          </div>
          <div className="tissue-illustration">
            <svg viewBox="0 0 120 80" aria-hidden="true">
              <g fill="#f4d0d2" stroke="#ad5967" strokeWidth="2">
                <rect x="8" y="12" width="104" height="14" rx="7" /><rect x="8" y="33" width="104" height="14" rx="7" /><rect x="8" y="54" width="104" height="14" rx="7" />
              </g>
              <g stroke="#ad5967" strokeWidth="1.5">
                <path d="M24 13v12m14-12v12m14-12v12m14-12v12m14-12v12m14-12v12M24 34v12m14-12v12m14-12v12m14-12v12m14-12v12m14-12v12M24 55v12m14-12v12m14-12v12m14-12v12m14-12v12m14-12v12" />
              </g>
            </svg>
            <strong>Muscular</strong>
          </div>
          <div className="tissue-illustration">
            <svg viewBox="0 0 120 80" aria-hidden="true">
              <g fill="none" stroke="#80649b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M48 39 22 17M47 36 15 36M48 43 23 62M54 33 49 12M61 39h43m-5 0 12-10m-12 10 12 10" />
              </g>
              <circle cx="54" cy="39" r="13" fill="#d9c9e8" stroke="#80649b" strokeWidth="3" />
              <circle cx="57" cy="39" r="4" fill="#80649b" />
            </svg>
            <strong>Nervioso</strong>
          </div>
          <div className="tissue-illustration">
            <svg viewBox="0 0 120 80" aria-hidden="true">
              <g fill="none" stroke="#bd8a4c" strokeWidth="2">
                <circle cx="60" cy="40" r="28" /><circle cx="60" cy="40" r="20" /><circle cx="60" cy="40" r="12" />
                <path d="M60 12v56M32 40h56M40 20l40 40m0-40L40 60" />
              </g>
              <circle cx="60" cy="40" r="4" fill="#bd8a4c" />
            </svg>
            <strong>Óseo</strong>
          </div>
        </div>
        <figcaption>Esquemas simplificados: células agrupadas, fibras musculares, neurona y tejido óseo.</figcaption>
      </figure>
    );
  }

  if (type === 'blood') {
    return (
      <figure className="study-visual">
        <div className="blood-illustration" role="group" aria-label="Representación de los componentes de la sangre">
          <div className="blood-part">
            <svg viewBox="0 0 72 64" aria-hidden="true"><ellipse cx="36" cy="32" rx="29" ry="20" fill="#d95a68" /><ellipse cx="36" cy="32" rx="14" ry="8" fill="#f3a5aa" /></svg>
            <strong>Glóbulos rojos</strong><span>Transportan oxígeno</span>
          </div>
          <div className="blood-part">
            <svg viewBox="0 0 72 64" aria-hidden="true"><circle cx="36" cy="32" r="25" fill="#f5f0ff" stroke="#8c75aa" strokeWidth="3" /><path d="M24 28c-2-8 9-13 14-7 8-7 17 2 10 9 5 8-4 16-11 11-7 6-17-1-13-9Z" fill="#8c75aa" /></svg>
            <strong>Glóbulos blancos</strong><span>Participan en la defensa</span>
          </div>
          <div className="blood-part">
            <svg viewBox="0 0 72 64" aria-hidden="true"><circle cx="22" cy="31" r="8" fill="#d9a640" /><circle cx="39" cy="22" r="7" fill="#e8bd65" /><circle cx="48" cy="40" r="9" fill="#d9a640" /><circle cx="29" cy="47" r="6" fill="#e8bd65" /></svg>
            <strong>Plaquetas</strong><span>Ayudan a coagular</span>
          </div>
          <div className="blood-part">
            <svg viewBox="0 0 72 64" aria-hidden="true"><path d="M36 5C29 18 15 31 15 42a21 21 0 0 0 42 0C57 31 43 18 36 5Z" fill="#f0c95e" stroke="#c79b31" strokeWidth="2" /><path d="M25 42a11 11 0 0 0 11 11" fill="none" stroke="#fff4c9" strokeWidth="4" strokeLinecap="round" /></svg>
            <strong>Plasma</strong><span>Transporta células y sustancias</span>
          </div>
        </div>
        <figcaption>Los dibujos representan cada componente de forma esquemática; no muestran proporciones reales.</figcaption>
      </figure>
    );
  }

  if (type === 'circulation') {
    return (
      <figure className="study-visual">
        <p className="visual-heading">Recorrido básico de la sangre</p>
        <div className="visual-flow circulation-flow" role="img" aria-label="La sangre va del corazón por las arterias a los capilares y regresa al corazón por las venas">
          <div className="visual-node"><HeartPulse size={25} /><strong>Corazón</strong></div>
          <ArrowRight aria-hidden="true" />
          <div className="visual-node"><strong>Arterias</strong><span>Llevan sangre desde el corazón</span></div>
          <ArrowRight aria-hidden="true" />
          <div className="visual-node capillary-node"><strong>Capilares</strong><span>Intercambian oxígeno y nutrientes con los tejidos</span></div>
          <ArrowRight aria-hidden="true" />
          <div className="visual-node"><strong>Venas</strong><span>Regresan sangre al corazón</span></div>
        </div>
        <figcaption>El corazón impulsa la sangre; los capilares conectan el recorrido con los tejidos.</figcaption>
      </figure>
    );
  }

  if (type === 'systems') {
    return (
      <figure className="study-visual">
        <p className="visual-heading">Cuando el cuerpo se mueve, varios sistemas colaboran</p>
        <div className="visual-flow systems-flow" role="img" aria-label="El sistema respiratorio incorpora oxígeno, el circulatorio lo transporta y los músculos lo utilizan; el sistema nervioso coordina el movimiento">
          <div className="visual-node"><span className="visual-symbol">O₂</span><strong>Respiratorio</strong><span>Incorpora oxígeno</span></div>
          <ArrowRight aria-hidden="true" />
          <div className="visual-node"><HeartPulse size={25} /><strong>Circulatorio</strong><span>Transporta oxígeno</span></div>
          <ArrowRight aria-hidden="true" />
          <div className="visual-node"><span className="visual-symbol">↗</span><strong>Muscular</strong><span>Realiza el movimiento</span></div>
        </div>
        <div className="coordination-note"><strong>Sistema nervioso:</strong> recibe información y coordina la respuesta.</div>
        <figcaption>Ejemplo: durante una carrera, los sistemas trabajan de forma coordinada.</figcaption>
      </figure>
    );
  }

  return null;
}

function ScienceArtwork() {
  return (
    <div className="artwork" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-circle">
        <svg viewBox="0 0 300 300" fill="none">
          <circle cx="150" cy="150" r="118" fill="#F4CCD2" />
          <circle cx="150" cy="150" r="92" stroke="#B32143" strokeWidth="1" strokeDasharray="3 7" opacity=".5" />
          <path d="M151 230c-2-47 4-80 19-112M151 198c-26-16-41-38-44-65M155 175c21-6 39-21 50-42" stroke="#78162F" strokeWidth="4" strokeLinecap="round" />
          <path d="M108 143c-23-4-38-21-38-43 24 1 43 15 45 39M167 145c-3-24 7-44 27-54 9 23 0 45-22 58M188 155c4-24 20-39 44-39-1 24-16 40-40 44M133 187c-22-3-37-17-40-39 23-1 41 12 45 35" fill="#B32143" />
          <path d="M96 112c7 10 13 18 19 27m77-33c-9 13-16 26-21 39m49-19c-10 10-19 20-28 29m-87 2c10 9 19 17 30 25" stroke="#F8DFE2" strokeWidth="2" strokeLinecap="round" />
          <path d="M109 231h85" stroke="#78162F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="87" cy="75" r="5" fill="#B32143" /><circle cx="227" cy="192" r="4" fill="#B32143" /><circle cx="214" cy="67" r="2" fill="#B32143" />
        </svg>
      </div>
      <div className="art-label"><span className="art-label-icon"><Atom size={21} /></span><span>Un mundo por<br /><strong>descubrir.</strong></span></div>
      <div className="art-caption">CURIOSIDAD EN ACCIÓN <span>✳</span></div>
      <div className="art-index">01 / 04</div>
    </div>
  );
}

const quizStorageKey = 'educacion-abierta-ciencias-calificaciones-v1';
const quizLength = 25;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function chooseRandomQuestions(banks, block, isGeneral, topicIndex) {
  if (!isGeneral) return shuffle(banks[topicIndex]).slice(0, quizLength);
  const topicOrder = shuffle(block.topics.map((_, index) => index));
  const baseCount = Math.floor(quizLength / topicOrder.length);
  const extraCount = quizLength % topicOrder.length;
  const questions = topicOrder.flatMap((index, position) =>
    shuffle(banks[index])
      .slice(0, baseCount + (position < extraCount ? 1 : 0))
      .map((question) => ({ ...question, topicTitle: block.topics[index].title }))
  );
  return shuffle(questions);
}

function Quiz({ block, topicIndex, onTopicChange }) {
  const isGeneral = topicIndex === 'general';
  const title = isGeneral ? `Examen general de ${block.title}` : block.topics[topicIndex].title;
  const banks = quizBanks[block.id];
  const topicQuestionsAvailable = isGeneral
    ? banks?.length === block.topics.length && banks.every((bank) => bank.length >= 40)
    : banks?.[topicIndex]?.length >= 40;
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [attemptQuestions, setAttemptQuestions] = useState(null);
  const [savedGrades, setSavedGrades] = useState({});
  const [storageError, setStorageError] = useState('');
  const question = attemptQuestions?.[current];
  const selected = answers[current];
  const answered = selected !== undefined;
  const finished = attemptQuestions !== null && Object.keys(answers).length === attemptQuestions.length;
  const score = (attemptQuestions || []).filter((item, index) => answers[index] === item.answer).length;
  const gradeKey = `${block.id}:${topicIndex}`;
  const previousGrade = savedGrades[gradeKey];
  const scorePercent = Math.round((score / quizLength) * 100);
  const missedSkills = (attemptQuestions || []).reduce((skills, item, index) => {
    if (answers[index] !== item.answer) skills[item.skill] = (skills[item.skill] || 0) + 1;
    return skills;
  }, {});
  const improvementPoints = Object.entries(missedSkills).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const topicResults = isGeneral && finished ? block.topics.map((topic) => {
    const indexes = attemptQuestions.flatMap((item, index) => item.topicTitle === topic.title ? [index] : []);
    return {
      title: topic.title,
      total: indexes.length,
      correct: indexes.filter((index) => answers[index] === attemptQuestions[index].answer).length,
    };
  }) : [];

  useEffect(() => {
    try {
      const storedGrades = window.localStorage.getItem(quizStorageKey);
      if (storedGrades) {
        const parsedGrades = JSON.parse(storedGrades);
        if (parsedGrades && typeof parsedGrades === 'object' && !Array.isArray(parsedGrades)) {
          setSavedGrades(parsedGrades);
        } else {
          throw new Error('El formato guardado no es válido.');
        }
      }
    } catch (error) {
      console.error('No se pudieron cargar las calificaciones guardadas.', error);
      setStorageError('No se pudieron cargar las calificaciones guardadas en este navegador.');
    }
  }, []);

  function reset() {
    setAnswers({});
    setCurrent(0);
    setAttemptQuestions(chooseRandomQuestions(banks, block, isGeneral, topicIndex));
  }

  function answerQuestion(optionIndex) {
    const nextAnswers = { ...answers, [current]: optionIndex };
    setAnswers(nextAnswers);
    if (current !== quizLength - 1) return;

    const finalScore = attemptQuestions.filter((item, index) => nextAnswers[index] === item.answer).length;
    const nextGrades = {
      ...savedGrades,
      [gradeKey]: {
        score: finalScore,
        total: quizLength,
        percent: Math.round((finalScore / quizLength) * 100),
        completedAt: new Date().toISOString(),
      },
    };
    setSavedGrades(nextGrades);
    try {
      window.localStorage.setItem(quizStorageKey, JSON.stringify(nextGrades));
      setStorageError('');
    } catch (error) {
      console.error('No se pudo guardar la calificación del tema.', error);
      setStorageError('No se pudo guardar la calificación; revisá el espacio disponible del navegador.');
    }
  }

  return (
    <section className="practice-section" id="practica">
      <div className="practice-copy">
        <span className="eyebrow light"><span /> PONÉ EN PRÁCTICA LO APRENDIDO</span>
        <h2>Practicá tema<br />por tema y <em>avanzá.</em></h2>
        <p>Elegí un tema o un bloque completo. Cada examen tiene 25 preguntas al azar; al finalizar, revisá tu calificación y los puntos que podés reforzar.</p>
        <div className="practice-meta"><CircleHelp size={18} /> 25 preguntas al azar <span>·</span> Sin límite de tiempo</div>
      </div>
      <div className="quiz-card">
        <label className="quiz-topic-label" htmlFor="quiz-topic">PRACTICAR UN TEMA</label>
        <select id="quiz-topic" className="quiz-topic-select" value={`${block.id}:${topicIndex}`} onChange={(event) => {
          const [blockId, selectedTopicIndex] = event.target.value.split(':');
          onTopicChange(blockId, selectedTopicIndex === 'general' ? 'general' : Number(selectedTopicIndex));
        }}>
          {blocks.map((quizBlock) => (
            <optgroup key={quizBlock.id} label={quizBlock.title}>
              <option value={`${quizBlock.id}:general`}>Examen general de {quizBlock.title}{savedGrades[`${quizBlock.id}:general`] ? ` · Última nota ${savedGrades[`${quizBlock.id}:general`].percent}%` : ''}</option>
              {quizBlock.topics.map((quizTopic, index) => {
                const grade = savedGrades[`${quizBlock.id}:${index}`];
                return <option key={`${quizBlock.id}:${index}`} value={`${quizBlock.id}:${index}`}>{quizTopic.title}{grade ? ` · Última nota ${grade.percent}%` : ''}</option>;
              })}
            </optgroup>
          ))}
        </select>
        <div className="quiz-topic-heading">{isGeneral ? title : <>{block.title} <span>·</span> {title}</>}</div>
        {previousGrade && !finished && <p className="quiz-previous-grade">Última calificación {isGeneral ? 'en este examen general' : 'en este tema'}: <strong>{previousGrade.percent}%</strong> ({previousGrade.score}/{previousGrade.total}).</p>}
        {!topicQuestionsAvailable ? <p className="quiz-storage-error" role="status">El banco de preguntas {isGeneral ? 'de este bloque' : 'de este tema'} todavía está en preparación.</p> : !attemptQuestions ? <div className="quiz-start">
          <p>{isGeneral ? 'Se elegirán 25 preguntas al azar, repartidas entre todos los temas del bloque.' : 'Se elegirán 25 preguntas al azar de las 40 disponibles para este tema.'}</p>
          <button className="text-button" type="button" onClick={reset}>Empezar examen <ArrowRight size={16} /></button>
        </div> : <>
        <div className="quiz-top"><span>MINI EXAMEN</span><span>{String(current + 1).padStart(2, '0')} / {quizLength}</span></div>
        <div className="quiz-progress" role="progressbar" aria-label="Progreso del examen" aria-valuemin={0} aria-valuemax={quizLength} aria-valuenow={current + 1}><span style={{ width: `${((current + 1) / quizLength) * 100}%` }} /></div>
        {isGeneral && <p className="quiz-question-topic">Tema: {question.topicTitle}</p>}
        <h3>{question.question}</h3>
        <div className="quiz-options">
          {question.options.map((option, index) => (
            <button key={option} type="button" disabled={answered} onClick={() => answerQuestion(index)} className={answered && index === question.answer ? 'correct' : answered && index === selected ? 'incorrect' : ''}>
              <span>{String.fromCharCode(65 + index)}</span>{option}
              {answered && index === question.answer && <Check size={17} />}
            </button>
          ))}
        </div>
        {answered && <p className="quiz-feedback" role="status"><strong>{selected === question.answer ? '¡Correcto!' : 'Sigamos aprendiendo.'}</strong> {question.explanation}</p>}
        {finished && <div className="quiz-results" role="status">
          <span className="quiz-result-label">CALIFICACIÓN DE {title.toLocaleUpperCase('es')}</span>
          <strong className="quiz-score">{scorePercent}%</strong>
          <p>Respuestas correctas: {score} de {quizLength}.</p>
          {isGeneral && <div className="quiz-improvements"><strong>Resultado por tema</strong><ul>{topicResults.map((result) => <li key={result.title}>{result.title}: {result.correct} de {result.total} correctas.</li>)}</ul></div>}
          {improvementPoints.length > 0
            ? <div className="quiz-improvements"><strong>Puntos para mejorar</strong><ul>{improvementPoints.map(([skill]) => <li key={skill}>Repasá: {skill}.</li>)}</ul></div>
            : <p className="quiz-perfect">¡Excelente! Respondiste correctamente todas las preguntas; podés repetir el examen para practicar con una nueva selección.</p>}
          <p className="quiz-level">{scorePercent >= 80 ? 'Dominio sólido del tema.' : scorePercent >= 60 ? 'Buen avance; reforzá los puntos indicados.' : 'Te conviene repasar el tema y volver a intentarlo.'}</p>
        </div>}
        <div className="quiz-actions">
          {current < quizLength - 1 ? <button className="text-button" type="button" disabled={!answered} onClick={() => setCurrent(current + 1)}>Siguiente <ArrowRight size={16} /></button> : finished && <button className="text-button" type="button" onClick={reset}>Nuevo examen <ArrowRight size={16} /></button>}
        </div>
        </>}
        {storageError && <p className="quiz-storage-error" role="status">{storageError}</p>}
      </div>
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeBlock, setActiveBlock] = useState('cuerpo-humano');
  const [selectedQuizTopic, setSelectedQuizTopic] = useState(0);
  const [openTopics, setOpenTopics] = useState([0]);
  const [pendingEvidenceTarget, setPendingEvidenceTarget] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showVideoCatalog, setShowVideoCatalog] = useState(false);
  const selectedBlock = blocks.find((block) => block.id === activeBlock);
  const allTopicsOpen = openTopics.length === selectedBlock.topics.length;
  const normalizedQuery = query.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    return blocks.flatMap((block) => block.topics.map((topic, index) => ({ block, topic, index })))
      .filter(({ block, topic, index }) => `${block.title} ${getTopicSearchText(topic, block, index)}`.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(normalizedQuery));
  }, [normalizedQuery]);

  useEffect(() => {
    if (!pendingEvidenceTarget) return;
    const target = document.getElementById(pendingEvidenceTarget);
    if (!target || target.closest('[hidden]')) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
    setPendingEvidenceTarget(null);
  }, [openTopics, pendingEvidenceTarget]);

  function selectTopic(blockId, index = 0) {
    setShowVideoCatalog(false);
    setActiveBlock(blockId);
    setSelectedQuizTopic(index);
    setOpenTopics([index]);
    setPendingEvidenceTarget(null);
    setQuery('');
    setMenuOpen(false);
  }

  function selectQuizTopic(blockId, index) {
    selectTopic(blockId, index === 'general' ? 0 : index);
    setSelectedQuizTopic(index);
  }

  function toggleTopic(index) {
    setOpenTopics((current) => current.includes(index)
      ? current.filter((topicIndex) => topicIndex !== index)
      : [...current, index]);
  }

  function toggleAllTopics() {
    setOpenTopics(allTopicsOpen ? [] : selectedBlock.topics.map((_, index) => index));
  }

  function openEvidenceTarget(topicIndex, section) {
    setOpenTopics((current) => current.includes(topicIndex) ? current : [...current, topicIndex]);
    setPendingEvidenceTarget(`topic-${selectedBlock.id}-${topicIndex}-${section}`);
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Educación Abierta CR, inicio"><span className="brand-mark"><BookOpen size={19} /></span><span>educación<span className="brand-dot">.</span><br /><small>ABIERTA CR</small></span></a>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
            <a className="nav-active" href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
            <a href="#materias" onClick={() => setMenuOpen(false)}>Materias</a>
            <a href="#temas" onClick={() => setMenuOpen(false)}>Temas de estudio</a>
            <a href="#recursos" onClick={() => setMenuOpen(false)}>Recursos</a>
            <a className="mobile-practice" href="#practica" onClick={() => setMenuOpen(false)}>Practicar</a>
          </nav>
          <a className="header-cta" href="#practica">Ir a practicar <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="inicio">
        <div className="page-shell">
          <div className="breadcrumb"><span>APRENDÉ A TU RITMO</span><span className="breadcrumb-line" /><span>I Y II CICLO · EDUCACIÓN ABIERTA</span></div>
          <section className="hero">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="kicker-icon"><Sparkles size={14} /></span> TU ESPACIO PARA APRENDER</div>
              <h1>Tu futuro empieza<br /><em>con aprender.</em></h1>
              <p>Prepararte para tus pruebas puede ser más sencillo. Explorá, repasá y avanzá a tu propio ritmo.</p>
              <div className="hero-actions"><a className="button primary" href="#temas">Empezar a estudiar <ArrowRight size={17} /></a><a className="hero-link" href="#materias">Explorar materias <ArrowDown size={16} /></a></div>
              <div className="hero-foot"><span className="foot-icon"><GraduationCap size={19} /></span><span>EDUCACIÓN GENERAL BÁSICA ABIERTA<br /><strong>I y II ciclo · Costa Rica</strong></span></div>
            </div>
            <ScienceArtwork />
          </section>

          <section className="subject-strip" id="materias" aria-label="Materias">
            <div className="subject-intro"><span>ENCONTRÁ TU CAMINO</span><strong>Elegí una materia</strong></div>
            <div className="subject-list">{subjects.map((subject, index) => index === 0 ? <a key={subject} href="#temas" className="subject active"><span className="subject-symbol"><Microscope size={17} /></span>{subject}<ArrowUpRight size={14} /></a> : <span key={subject} className="subject coming" title="Contenido próximamente">{subject}<small>Pronto</small></span>)}</div>
          </section>

          <section className="explore-section" id="temas">
            <div className="section-heading">
              <div><span className="eyebrow"><span /> TU GUÍA DE ESTUDIO</span><h2>Exploremos <em>Ciencias.</em></h2><p>Grandes descubrimientos comienzan con un tema a la vez.</p></div>
              <div className="search-wrap"><Search size={19} /><input type="search" aria-label="Buscar un tema de Ciencias" placeholder="¿Qué querés aprender hoy?" value={query} onChange={(event) => setQuery(event.target.value)} /><span>BUSCAR</span></div>
            </div>
            {normalizedQuery && <div className="search-results" role="region" aria-label="Resultados de búsqueda"><div className="results-title">{results.length ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} para “${query}”` : `No encontramos resultados para “${query}”`}</div>{results.map(({ block, topic, index }) => <a key={`${block.id}-${topic.title}`} href="#guia" onClick={() => selectTopic(block.id, index)}><span><strong>{topic.title}</strong><small>{block.title}</small></span><ArrowUpRight size={17} /></a>)}{!results.length && <p>Probá con otra palabra, como “célula”, “luz” o “ecosistema”.</p>}</div>}
            <div className="block-grid">
              {blocks.map((block) => { const Icon = icons[block.icon]; return <a key={block.id} href="#guia" className={`block-card ${activeBlock === block.id ? 'selected' : ''}`} onClick={() => selectTopic(block.id)}><div className="card-top"><span className="card-icon"><Icon size={22} strokeWidth={1.7} /></span><span className="card-number">{block.number} / 04</span></div><h3>{block.title}</h3><p>{block.short}</p><div className="card-bottom"><span>{block.count} ÍTEMS <b>·</b> {block.percentage}</span><span className="card-arrow"><ArrowUpRight size={17} /></span></div></a>; })}
            </div>
            <div className="exam-note"><span className="note-icon"><Lightbulb size={20} /></span><p><strong>Un dato para tu preparación</strong><br />Según la guía, la prueba de Ciencias tiene 60 ítems de selección única distribuidos en estos cuatro bloques.</p><span className="note-label">ESTUDIÁ CON PROPÓSITO <ArrowDownRight size={16} /></span></div>
          </section>

          <section className="guide-section" id="guia">
            <div className="guide-intro"><span className="eyebrow"><span /> VAMOS PASO A PASO</span><h2>Un tema a la vez,<br /><em>más cerca de tu meta.</em></h2><p>Seleccioná un bloque y descubrí sus ideas principales con ejemplos de la vida cotidiana.</p><div className="guide-decoration"><span>CONOCER</span><div /><span>COMPRENDER</span><div /><span>APLICAR</span></div></div>
            <div className="guide-content">
              <div className="guide-tabs" aria-label="Bloques de Ciencias y videos">{blocks.map((block) => <button key={block.id} type="button" aria-pressed={!showVideoCatalog && block.id === activeBlock} className={!showVideoCatalog && block.id === activeBlock ? 'active' : ''} onClick={() => selectTopic(block.id)}>{block.title}</button>)}<button type="button" aria-pressed={showVideoCatalog} className={showVideoCatalog ? 'active' : ''} onClick={() => setShowVideoCatalog(true)}>Videos</button></div>
              {showVideoCatalog ? <VideoCatalog onSelect={setSelectedVideo} /> : <>
              <div className="guide-title"><div><span>BLOQUE {selectedBlock.number} · {selectedBlock.count} ÍTEMS EN LA GUÍA</span><h3>{selectedBlock.title}</h3></div><span className="guide-title-icon">{(() => { const Icon = icons[selectedBlock.icon]; return <Icon size={23} />; })()}</span></div>
              {selectedBlock.specifications && <Specifications key={selectedBlock.id} specifications={selectedBlock.specifications} blockId={selectedBlock.id} onOpenTarget={openEvidenceTarget} />}
              <div className="accordion-toolbar">
                <span aria-live="polite">{openTopics.length} de {selectedBlock.topics.length} temas abiertos</span>
                <button className="accordion-toggle" type="button" aria-expanded={allTopicsOpen} aria-controls="guide-accordion" onClick={toggleAllTopics}>
                  {allTopicsOpen ? 'Contraer todos' : 'Expandir todos'} <ChevronDown size={16} />
                </button>
              </div>
              <div className="accordion" id="guide-accordion">{selectedBlock.topics.map((topic, index) => {
                const isOpen = openTopics.includes(index);
                return <div className={`topic ${isOpen ? 'open' : ''}`} key={topic.title}><button type="button" aria-expanded={isOpen} aria-controls={`topic-${selectedBlock.id}-${index}`} onClick={() => toggleTopic(index)}><span className="topic-number">{String(index + 1).padStart(2, '0')}</span><span>{topic.title}</span><ChevronDown size={18} /></button><div id={`topic-${selectedBlock.id}-${index}`} hidden={!isOpen} className="topic-body">
                <div id={`topic-${selectedBlock.id}-${index}-intro`} className="evidence-target" tabIndex={-1}><EvidenceMarkers specifications={selectedBlock.specifications} topicIndex={index} section="intro" /><p>{topic.text}</p></div>
                {topic.visual && <StudyVisual type={topic.visual} />}
                {topic.figures && <SourceFigures figures={topic.figures} />}
                {topic.flow && <ol className="topic-flow" aria-label="Niveles de organización biológica">{topic.flow.map((step) => <li key={step}>{step}</li>)}</ol>}
                {topic.cards && <div className={`topic-cards${topic.cards.some((card) => card.visual || card.diagram || card.figure) ? ' topic-cards-illustrated' : ''}`}>{topic.cards.map((card, cardIndex) => <article id={`topic-${selectedBlock.id}-${index}-card-${cardIndex}`} className={`evidence-target${card.diagram || card.figure || card.details ? ' energy-card-illustrated' : ''}`} tabIndex={-1} key={card.title}><EvidenceMarkers specifications={selectedBlock.specifications} topicIndex={index} section={`card-${cardIndex}`} /><h4>{card.title}</h4>{card.visual && <CardVisual type={card.visual} />}{card.additionalDiagram && <GeofisicaVisual type={card.additionalDiagram} />}{card.diagram && (selectedBlock.id === 'geofisica' ? <GeofisicaVisual type={card.diagram} /> : <EnergyVisual type={card.diagram} />)}{card.figure && <figure className="energy-visual"><Image src={card.figure.src} alt={card.figure.alt} width={card.figure.width} height={card.figure.height} unoptimized /><figcaption>{card.figure.caption}</figcaption></figure>}<p>{card.text}</p>{card.details && <dl className="card-details">{card.details.map(([label, explanation]) => <div key={label}><dt>{label}</dt><dd>{explanation}</dd></div>)}</dl>}</article>)}</div>}
                {topic.table && <div id={`topic-${selectedBlock.id}-${index}-table`} className="evidence-target" tabIndex={-1}><EvidenceMarkers specifications={selectedBlock.specifications} topicIndex={index} section="table" /><div className="topic-table-wrap"><table className="topic-table"><thead><tr>{topic.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{topic.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`}>{cell}{cellIndex === 0 && topic.table.illustrations?.[row[0]] && <CardVisual type={topic.table.illustrations[row[0]]} compact />}</td>)}</tr>)}</tbody></table></div></div>}
                {topic.note && <p className="topic-note">{topic.note}</p>}
                {topic.sources && <div className="topic-sources"><strong>Fuentes para consultar</strong><ul>{topic.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></div>}
                <div id={`topic-${selectedBlock.id}-${index}-key`} className="topic-key evidence-target" tabIndex={-1}><EvidenceMarkers specifications={selectedBlock.specifications} topicIndex={index} section="key" /><strong>IDEA CLAVE</strong><p>{topic.key}</p></div>
                <div id={`topic-${selectedBlock.id}-${index}-example`} className="evidence-target" tabIndex={-1}><EvidenceMarkers specifications={selectedBlock.specifications} topicIndex={index} section="example" /><p><strong>En la vida cotidiana:</strong> {topic.example}</p></div>
                {topic.videos?.length > 0 && <section className="topic-videos" aria-label={`Videos recomendados: ${topic.title}`}>
                  <h4>Videos recomendados</h4>
                  <p>Complementan algunos puntos del tema. Al abrir un video se conecta con YouTube; su disponibilidad puede cambiar.</p>
                  <VideoList videos={topic.videos} onSelect={setSelectedVideo} />
                </section>}
                <button className="practice-topic-link" type="button" aria-label={`Practicar ${topic.title}`} onClick={() => {
                  setSelectedQuizTopic(index);
                  document.getElementById('practica')?.scrollIntoView({ behavior: 'smooth' });
                }}>Practicar este tema <ArrowUpRight size={15} /></button>
              </div></div>;
              })}</div></>}
            </div>
          </section>

          <Quiz key={`${activeBlock}:${selectedQuizTopic}`} block={selectedBlock} topicIndex={selectedQuizTopic} onTopicChange={selectQuizTopic} />

          <section className="resources-section" id="recursos"><div><span className="eyebrow"><span /> SEGUÍ APRENDIENDO</span><h2>Herramientas para <em>avanzar.</em></h2><p>Complementá tu estudio con los materiales de Ciencias disponibles para la convocatoria 02-2026.</p></div><div className="resource-cards"><a href="/recursos/practica-ciencias-02-2026.pdf" target="_blank" rel="noreferrer"><span className="resource-icon"><BookOpen size={21} /></span><span><strong>Práctica de Ciencias</strong><small>PDF · Convocatoria 02-2026</small></span><Download size={18} /></a><a href="/recursos/tabla-ciencias-02-2026.pdf" target="_blank" rel="noreferrer"><span className="resource-icon"><Compass size={21} /></span><span><strong>Tabla de especificaciones</strong><small>PDF · Convocatoria 02-2026</small></span><Download size={18} /></a></div></section>
          <div className="source-note"><Clock3 size={15} /> Contenido inicial basado en la Guía Visual de Estudio de Ciencias y materiales proporcionados para la convocatoria 02-2026. Consultá al MEP para información oficial actualizada.</div>
        </div>
      </main>
      {selectedVideo && <VideoDialog video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
      <footer><div className="footer-inner"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><BookOpen size={19} /></span><span>educación<span className="brand-dot">.</span><br /><small>ABIERTA CR</small></span></a><p>Un espacio para aprender, crecer y seguir adelante.</p><span>HECHO PARA APRENDER <span className="footer-heart">♥</span> EN COSTA RICA</span></div></footer>
    </>
  );
}
