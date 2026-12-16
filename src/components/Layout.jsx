import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitText from './SplitText.jsx';
import AnimatedContent from './AnimatedContent.jsx';
import { SITE, wa } from '../data.js';
import { scrollToId, reducedMotion } from '../lib.js';
import { IgIcon, FbIcon, WaIcon, BagIcon, PinIcon, WazeIcon, Crown } from './Icons.jsx';

gsap.registerPlugin(useGSAP);

/* Título multilínea con el SplitText de React Bits */
export function Title({ lines, as: Tag = 'h2', className = 'h-lg', effect = 'rise', align = 'left', style }) {
  const plain = lines.map(l => (typeof l === 'string' ? l : l.t)).join(' ');
  const [done, setDone] = useState({});
  return (
    <Tag className={`title ${className}`} style={style} aria-label={plain}>
      {lines.map((l, i) => {
        const t = typeof l === 'string' ? l : l.t;
        const cls = typeof l === 'string' ? '' : l.cls || '';
        return (
          <span key={i} className={`tl ${cls} ${done[i] ? 'done' : ''}`} aria-hidden="true">
            <SplitText
              text={t}
              tag="span"
              splitType="words"
              textAlign={align}
              effect={effect}
              mask
              delay={80}
              duration={1.1}
              rootMargin="-60px"
              onLetterAnimationComplete={() => setDone(d => (d[i] ? d : { ...d, [i]: true }))}
            />
          </span>
        );
      })}
    </Tag>
  );
}

export const Reveal = ({ children, delay = 0, distance = 40, className = '' }) => (
  <AnimatedContent distance={distance} duration={1} ease="power3.out" delay={delay} className={className} threshold={0.12}>
    {children}
  </AnimatedContent>
);

/* ---------- Preloader: se dibuja la corona y se abren las puertas ---------- */
export function Preloader({ onReveal, onDone }) {
  const root = useRef(null);
  useGSAP(
    () => {
      if (reducedMotion()) {
        onReveal();
        onDone();
        return;
      }
      gsap
        .timeline({ onComplete: onDone })
        .fromTo('.crown path, .crown circle', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.06 })
        .fromTo('.pre-ber span', { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, '-=.5')
        .fromTo('.pre-sub', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '-=.4')
        .to('.pre-line i', { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, '<')
        .to('.pre-inner', { autoAlpha: 0, scale: 0.96, duration: 0.45, delay: 0.25 })
        .call(onReveal)
        .to('.gate.l', { xPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '<.05')
        .to('.gate.r', { xPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<');
    },
    { scope: root }
  );
  return (
    <div id="pre" ref={root} aria-hidden="true">
      <div className="gate l" />
      <div className="gate r" />
      <div className="pre-inner">
        <Crown draw />
        <div className="pre-ber">
          <span>B</span>
          <span>E</span>
          <span>R</span>
        </div>
        <div className="pre-line">
          <i />
        </div>
        <div className="pre-sub mono">Bienvenido, caballero</div>
      </div>
    </div>
  );
}

/* ---------- Header ---------- */
const NAV = [
  ['#casa', 'La casa'],
  ['#carta', 'Carta'],
  ['#novios', 'Novios'],
  ['#speakeasy', 'Speakeasy'],
  ['#equipo', 'Equipo'],
  ['#visita', 'Visítanos']
];

export function Header({ scrollY, dir, count }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);
  const go = (id, e) => {
    setOpen(false);
    scrollToId(id, e);
  };
  const hide = dir === 'down' && scrollY > 320 && !open;
  return (
    <>
      <header className={`top ${scrollY > 40 ? 'solid' : ''} ${hide ? 'hide' : ''}`}>
        <a href="#hero" className="logo" onClick={e => go('#hero', e)} aria-label="BER Barbería & Spa El Real, inicio">
          <span className="mark">
            <Crown />
            <b>BER</b>
          </span>
          <span className="lt">
            <b>El Real</b>
            <small>Barbería · Spa</small>
          </span>
        </a>
        <nav className="links" aria-label="Principal">
          {NAV.map(([h, l]) => (
            <a key={h} href={h} onClick={e => go(h, e)}>
              {l}
            </a>
          ))}
        </nav>
        <a href="#visita" className="btn sm" onClick={e => go('#visita', e)}>
          Agendar cita{count > 0 && <em className="count">{count}</em>}
        </a>
        <button className="burger" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <i />
          <i />
        </button>
      </header>
      <div id="mmenu" aria-hidden={!open}>
        <Crown />
        {NAV.map(([h, l], i) => (
          <a key={h} href={h} onClick={e => go(h, e)} style={{ '--i': i }}>
            <small>0{i + 1}</small>
            {l}
          </a>
        ))}
        <div className="mono">{SITE.address} · Panamá</div>
      </div>
    </>
  );
}

/* ---------- Barra lateral de redes (cetro con corona = progreso) ---------- */
const RAIL = [
  { k: 'Instagram', u: SITE.instagram, i: <IgIcon /> },
  { k: 'Facebook', u: SITE.facebook, i: <FbIcon /> },
  { k: 'WhatsApp', u: wa('Hola BER, quisiera hacer una cita para atenderme.'), i: <WaIcon /> },
  { k: 'Catálogo de productos', u: SITE.catalog, i: <BagIcon /> },
  { k: 'Google Maps', u: SITE.maps, i: <PinIcon /> },
  { k: 'Waze', u: SITE.waze, i: <WazeIcon /> }
];

export function SocialRail({ progress }) {
  return (
    <aside id="rail" aria-label="Redes sociales y contacto" style={{ '--p': progress }}>
      <div className="scepter" aria-hidden="true">
        <Crown />
        <div className="staff">
          <i style={{ transform: `scaleY(${progress})` }} />
        </div>
      </div>
      <ul>
        {RAIL.map(r => (
          <li key={r.k}>
            <a href={r.u} target="_blank" rel="noopener" aria-label={r.k}>
              {r.i}
              <span className="lbl">{r.k}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="handle" aria-hidden="true">
        @{SITE.handle}
      </div>
    </aside>
  );
}

/* ---------- Cursor con anillo dorado ---------- */
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const c = ref.current;
    let cx = 0, cy = 0, tx = 0, ty = 0, raf;
    const move = e => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const over = e => c.classList.toggle('big', !!e.target.closest('a,button,.item,.pack,.key,.tm'));
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      c.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, []);
  return <div id="cur" ref={ref} aria-hidden="true" />;
}

export function Toast() {
  return <div id="toast" role="status" aria-live="polite" />;
}

/* ---------- Píldora flotante con la cita en construcción ---------- */
export function CartPill({ items, total }) {
  const on = items.length > 0;
  return (
    <a href="#visita" className={`cart-pill ${on ? 'on' : ''}`} onClick={e => scrollToId('#visita', e)} aria-hidden={!on} tabIndex={on ? 0 : -1}>
      <Crown />
      <span>
        <b>{items.length}</b> {items.length === 1 ? 'servicio' : 'servicios'}
      </span>
      <span className="sum">${total.toFixed(2)}</span>
      <span className="go">Agendar</span>
    </a>
  );
}
