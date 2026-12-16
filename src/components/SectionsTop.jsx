import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import LightRays from './LightRays.jsx';
import ShinyText from './ShinyText.jsx';
import CircularText from './CircularText.jsx';
import ScrollVelocity from './ScrollVelocity.jsx';
import SpotlightCard from './SpotlightCard.jsx';
import CountUp from './CountUp.jsx';
import Magnet from './Magnet.jsx';
import { Title, Reveal } from './Layout.jsx';
import { SITE, IMG, PILLARS, SPACES, MENU, MARQUEE, wa } from '../data.js';
import { scrollToId, reducedMotion } from '../lib.js';
import { Arrow, Plus, Check, Crown, WaIcon } from './Icons.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const money = n => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/* ---------- ¿Abierto ahora? (hora de Panamá) ---------- */
export function useOpenStatus() {
  const [s, setS] = useState({ open: false, txt: '' });
  useEffect(() => {
    const calc = () => {
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Panama' }));
      const d = now.getDay();
      const h = now.getHours() + now.getMinutes() / 60;
      const [a, b] = SITE.hours[d];
      const fmt = x => {
        const hh = Math.floor(x), mm = Math.round((x - hh) * 60);
        const h12 = ((hh + 11) % 12) + 1;
        return `${h12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${hh < 12 ? 'a.m.' : 'p.m.'}`;
      };
      if (h >= a && h < b) setS({ open: true, txt: `Abierto ahora · cierra a las ${fmt(b)}` });
      else {
        const next = h < a ? `hoy a las ${fmt(a)}` : `mañana a las ${fmt(SITE.hours[(d + 1) % 7][0])}`;
        setS({ open: false, txt: `Cerrado · abre ${next}` });
      }
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, []);
  return s;
}

/* ---------- Hero ---------- */
export function Hero({ ready }) {
  const root = useRef(null);
  const status = useOpenStatus();
  const [badge, setBadge] = useState(190);
  useEffect(() => {
    const f = () => setBadge(window.innerWidth < 700 ? 120 : 190);
    f();
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);

  useGSAP(
    () => {
      if (!ready) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('.hero-bg img', { scale: 1.25 }, { scale: 1.05, duration: 2.4 })
        .fromTo('.hero-line > span', { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.11 }, 0.15)
        .fromTo('.hero-k, .hero-p, .hero-cta, .hero-status', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6)
        .fromTo('.medal', { autoAlpha: 0, scale: 0.6, rotate: -40 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.6 }, 0.5)
        .fromTo('.hero-stats > div', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.9);
      if (!reducedMotion()) {
        gsap.to('.hero-bg img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero-copy', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      }
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section id="hero" ref={root}>
      <div className="hero-bg" aria-hidden="true">
        <img src={IMG.facadeNight} alt="" fetchpriority="high" />
      </div>
      <div className="hero-fx" aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColor="#e3c27a"
          raysSpeed={0.6}
          lightSpread={0.9}
          rayLength={2.4}
          rayDensity={1}
          raySharpness={0.4}
          glow={0.55}
          haze={0.3}
          intensity={1.1}
          followMouse
          mouseInfluence={0.18}
        />
      </div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <div className="mono kicker hero-k">Barbería & Spa para caballeros · 100% panameños</div>
          <h1 className="h-xl hero-h" aria-label="Afuera, corte y barba. Adentro, paz y esperanza.">
            <span className="hero-line" aria-hidden="true">
              <span>Afuera,</span>
            </span>
            <span className="hero-line" aria-hidden="true">
              <span>corte y barba.</span>
            </span>
            <span className="hero-line gold" aria-hidden="true">
              <span>
                <em>Adentro,</em>
              </span>
            </span>
            <span className="hero-line gold" aria-hidden="true">
              <span>
                <em>paz y esperanza.</em>
              </span>
            </span>
          </h1>
          <p className="hero-p">
            En <ShinyText text="BER · El Real" color="#e3c27a" shineColor="#fff6dc" speed={3} className="shine-inline" /> el cuidado masculino se vive
            en privado: cabinas de barbería con TV, spa, masajes, faciales y pedicure en San Francisco.
          </p>
          <div className="hero-cta">
            <Magnet padding={60} magnetStrength={4}>
              <a href="#carta" className="btn" onClick={e => scrollToId('#carta', e)}>
                Arma tu cita <Arrow />
              </a>
            </Magnet>
            <Magnet padding={60} magnetStrength={4}>
              <a href={wa('Hola BER, quisiera hacer una cita para atenderme.')} className="btn ghost" target="_blank" rel="noopener">
                <WaIcon /> WhatsApp
              </a>
            </Magnet>
          </div>
          <div className={`hero-status mono ${status.open ? 'open' : ''}`}>
            <i /> {status.txt}
          </div>
        </div>
        <div className="medal" aria-hidden="true">
          <CircularText
            text="BARBERÍA • SPA • SPEAKEASY • CALLE 74 • "
            size={badge}
            fontSize={badge / 13}
            fontWeight={600}
            letterSpacing={1}
            spinDuration={24}
            onHover="speedUp"
            className="medal-ct"
          />
          <div className="medal-core">
            <Crown />
            <b>BER</b>
          </div>
        </div>
      </div>
      <div className="wrap hero-stats">
        <div>
          <b>
            <CountUp to={3} duration={1.6} />
          </b>
          <span>cabinas privadas de spa</span>
        </div>
        <div>
          <b>
            <CountUp to={35} duration={2} suffix="+" />
          </b>
          <span>servicios en la carta</span>
        </div>
        <div>
          <b>
            <CountUp to={7} duration={1.6} />
          </b>
          <span>días a la semana</span>
        </div>
        <div>
          <b>
            <CountUp to={9300} duration={2.4} separator="," suffix="+" />
          </b>
          <span>seguidores en Instagram</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee (ScrollVelocity de React Bits) ---------- */
export function Marquee({ light = false, velocity = 55, texts = [MARQUEE.join(' ♛ ') + ' ♛'] }) {
  return (
    <div className={`marquee ${light ? 'light' : ''}`} aria-hidden="true">
      <ScrollVelocity texts={texts} velocity={velocity} className="mq-text" numCopies={5} skewWithVelocity={6} gap={40} />
    </div>
  );
}

/* ---------- La casa: cuatro pilares que se encienden con el scroll ---------- */
export function House() {
  const root = useRef(null);
  const [act, setAct] = useState(0);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: '.house-pin',
          start: 'top top',
          end: `+=${PILLARS.length * 70}%`,
          pin: true,
          scrub: true,
          onUpdate: self => setAct(Math.min(PILLARS.length - 1, Math.floor(self.progress * PILLARS.length * 0.999)))
        });
        gsap.fromTo('.house-photo img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.house-pin', start: 'top top', end: `+=${PILLARS.length * 70}%`, scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <section id="casa" ref={root}>
      <div className="house-pin wrap">
        <div className="house-l">
          <Reveal>
            <div className="mono kicker">La casa · Nosotros</div>
          </Reveal>
          <ul className="pillars">
            {PILLARS.map((p, i) => (
              <li key={p.w} className={i === act ? 'on' : i < act ? 'past' : ''} onMouseEnter={() => setAct(i)}>
                <span className="num">0{i + 1}</span>
                <span className="w">{p.w}.</span>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="house-r">
          <div className="house-photo">
            <img src={IMG.facadeDay} alt="Fachada de BER Barbería El Real en Calle 74, San Francisco" loading="lazy" />
            <div className="house-cap">
              <Crown />
              <p>
                “En BER hemos creado una experiencia diferente: un espacio donde el cuidado personal, la relajación y la privacidad se
                encuentran en un mismo lugar.”
              </p>
            </div>
          </div>
          <div className="house-desc" aria-live="polite">
            <span className="mono">0{act + 1} / 04</span>
            <p key={act}>{PILLARS[act].d}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Recorrido: tarjetas que se apilan ---------- */
export function Spaces() {
  const root = useRef(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const cards = gsap.utils.toArray('.space');
      cards.forEach((c, i) => {
        if (i === cards.length - 1) return;
        gsap.to(c.querySelector('.space-in'), {
          scale: 0.9 + i * 0.012,
          filter: 'brightness(.45)',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true }
        });
      });
    },
    { scope: root }
  );
  return (
    <section id="recorrido" className="wrap" ref={root}>
      <div className="sec-head">
        <Reveal>
          <div className="mono kicker">El recorrido BER</div>
        </Reveal>
        <Title lines={['Seis espacios,', { t: 'un solo ritual.', cls: 'gold' }]} />
        <Reveal delay={0.1}>
          <p className="lead">Cada rincón está pensado para tu comodidad y tu privacidad. Desliza y recorre la casa.</p>
        </Reveal>
      </div>
      <div className="spaces">
        {SPACES.map((s, i) => (
          <article className="space" key={s.t} style={{ '--i': i }}>
            <div className="space-in">
              <div className="space-txt">
                <span className="roman">{s.n}</span>
                <h3 className="h-md">{s.t}</h3>
                <p>{s.d}</p>
                <span className="mono idx">
                  {String(i + 1).padStart(2, '0')} / {String(SPACES.length).padStart(2, '0')}
                </span>
              </div>
              <div className="space-img">
                <img src={s.img} alt={s.t} loading="lazy" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Firma de la casa (los tres "Real") ---------- */
const SIGN = [
  { id: 'corte-real', t: 'Corte Real', p: 27.5, d: 'Corte con lavado y black mask facial. Nuestro corte insignia.', img: IMG.blackMask },
  { id: 'masaje-real', t: 'Masaje Real', p: 129.6, d: '90 minutos de cuerpo completo, personalizado, en cabina privada.', img: IMG.massage },
  { id: 'facial-real', t: 'Facial Real', p: 97.2, d: 'Limpieza profunda y resultados visibles. El lujo facial a otro nivel.', img: IMG.led }
];

export function Signature({ cart, toggle }) {
  return (
    <section id="firma" className="wrap">
      <div className="sec-head center">
        <Reveal>
          <div className="mono kicker">Firma de la casa</div>
        </Reveal>
        <Title lines={[{ t: 'Lo más Real', cls: 'gold' }, 'de BER']} align="center" />
      </div>
      <div className="sign-grid">
        {SIGN.map((s, i) => {
          const on = cart.includes(s.id);
          return (
            <Reveal key={s.id} delay={i * 0.1}>
              <SpotlightCard className="sign" spotlightColor="rgba(227,194,122,.28)" theme="dark" style={{ '--spotlight-card-surface': '#0e0d0b' }}>
                <div className="sign-img">
                  <img src={s.img} alt={s.t} loading="lazy" />
                </div>
                <div className="sign-body">
                  <Crown />
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <div className="sign-foot">
                    <b className="price">
                      <CountUp to={s.p} from={0} duration={1.8} decimals={2} prefix="$" />
                    </b>
                    <button className={`add ${on ? 'on' : ''}`} onClick={() => toggle(s.id)} aria-pressed={on}>
                      {on ? <Check /> : <Plus />} {on ? 'En tu cita' : 'Agregar'}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- La Carta Real ---------- */
export function Carta({ cart, toggle }) {
  const [tab, setTab] = useState(0);
  const panel = useRef(null);
  const cat = MENU[tab];
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(panel.current.querySelectorAll('.item'), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
      gsap.fromTo(panel.current.querySelector('.carta-img img'), { scale: 1.15, autoAlpha: 0.2 }, { scale: 1, autoAlpha: 1, duration: 1.1, ease: 'expo.out' });
    },
    { dependencies: [tab], scope: panel }
  );
  return (
    <section id="carta" className="wrap">
      <div className="carta-head">
        <div>
          <Reveal>
            <div className="mono kicker">Menú de servicios</div>
          </Reveal>
          <Title lines={['La Carta', { t: 'Real.', cls: 'gold' }]} />
        </div>
        <Reveal delay={0.1}>
          <p className="lead">
            Toca <span className="plus-i">+</span> para sumar servicios a tu cita. Al final te la enviamos lista por WhatsApp, con el total.
          </p>
        </Reveal>
      </div>
      <div className="carta">
        <div className="tabs" role="tablist" aria-label="Categorías">
          {MENU.map((c, i) => (
            <button key={c.k} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>
              <span className="mono">{['I', 'II', 'III', 'IV', 'V'][i]}</span>
              <b>{c.t}</b>
              <em>{c.items.filter(it => cart.includes(it.id)).length || ''}</em>
            </button>
          ))}
        </div>
        <div className="carta-panel" ref={panel} role="tabpanel">
          <div className="carta-img">
            <img src={cat.img} alt={cat.t} loading="lazy" />
            <div className="carta-cap">
              <h3>{cat.t}</h3>
              <p>{cat.sub}</p>
            </div>
          </div>
          <ul className="items">
            {cat.items.map(it => {
              const on = cart.includes(it.id);
              return (
                <li key={it.id} className={`item ${on ? 'on' : ''}`}>
                  <button onClick={() => toggle(it.id)} aria-pressed={on} aria-label={`${on ? 'Quitar' : 'Agregar'} ${it.n}`}>
                    <span className="it-top">
                      <span className="it-n">
                        {it.crown && <Crown />}
                        {it.n}
                        {it.top && <small className="badge">Más pedido</small>}
                      </span>
                      <span className="dots" />
                      <span className="it-p">
                        {it.from && <small>desde </small>}
                        {money(it.p)}
                      </span>
                      <span className="it-add">{on ? <Check /> : <Plus />}</span>
                    </span>
                    <span className="it-d">{it.d}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="note mono">Precios publicados por BER · pueden variar sin aviso · consulta por WhatsApp</p>
    </section>
  );
}
