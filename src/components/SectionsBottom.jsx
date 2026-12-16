import { useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Threads from './Threads.jsx';
import StarBorder from './StarBorder.jsx';
import SpotlightCard from './SpotlightCard.jsx';
import { Title, Reveal } from './Layout.jsx';
import { money, useOpenStatus } from './SectionsTop.jsx';
import { SITE, IMG, WEDDING, SPEAKEASY, TEAM, FOUNDERS, ALL_ITEMS, wa } from '../data.js';
import { reducedMotion, toast } from '../lib.js';
import { Arrow, Check, Close, Crown, Lock, WaIcon, PinIcon, WazeIcon, PhoneIcon, IgIcon, FbIcon, BagIcon } from './Icons.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Novios & friends (sección clara, tipo invitación) ---------- */
export function Wedding() {
  return (
    <section id="novios" className="wrap ivory">
      <div className="wed-grid">
        <div className="wed-l">
          <Reveal>
            <div className="mono kicker">¿Te vas a casar?</div>
          </Reveal>
          <Title lines={['El Novio', { t: '& friends', cls: 'gold' }]} />
          <Reveal delay={0.1}>
            <p className="lead">
              Momentos importantes merecen una preparación a la altura. Ven con tu cortejo al spa o llevamos la experiencia BER hasta donde
              estén el día de la boda.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="wed-photo">
              <img src={IMG.robe} alt="Cliente en bata relajándose en BER" loading="lazy" />
            </div>
          </Reveal>
        </div>
        <div className="wed-cards">
          {WEDDING.map((w, i) => (
            <Reveal key={w.n} delay={i * 0.1}>
              <article className={`invite ${w.main ? 'main' : ''}`}>
                <div className="inv-top">
                  <span className="mono">Paquete 0{i + 1}</span>
                  {w.main && <span className="mono star">★ Completo</span>}
                </div>
                <h3>{w.n}</h3>
                <div className="inv-price">
                  <b>{money(w.p)}</b>
                  {w.per && <small>{w.per}</small>}
                </div>
                <ul>
                  {w.inc.map(x => (
                    <li key={x}>
                      <Check /> {x}
                    </li>
                  ))}
                </ul>
                <p>{w.note}</p>
                <a className="inv-cta" href={wa(`Hola BER, me interesa el paquete "${w.n}" para una boda. ¿Me dan información?`)} target="_blank" rel="noopener">
                  Reservar paquete <Arrow />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Speakeasy con teclado de clave ---------- */
export function Speakeasy() {
  const root = useRef(null);
  const [code, setCode] = useState('');
  const [state, setState] = useState('idle'); // idle | bad | open
  const press = k => {
    if (state === 'open') return;
    if (k === 'del') return setCode(c => c.slice(0, -1));
    const next = (code + k).slice(0, 4);
    setCode(next);
    if (next.length === 4) {
      if (next === SPEAKEASY.code) {
        setState('open');
        toast('🔑 Bienvenido al Speakeasy BER');
      } else {
        setState('bad');
        setTimeout(() => {
          setState('idle');
          setCode('');
        }, 650);
      }
    }
  };
  useGSAP(
    () => {
      if (state !== 'open' || reducedMotion()) return;
      gsap
        .timeline()
        .to('.door-l', { rotateY: -100, duration: 1.4, ease: 'power3.inOut' })
        .to('.door-r', { rotateY: 100, duration: 1.4, ease: 'power3.inOut' }, '<')
        .fromTo('.door-glow', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '<.3');
    },
    { scope: root, dependencies: [state] }
  );
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
  return (
    <section id="speakeasy" className="wrap" ref={root}>
      <div className="speak-fx" aria-hidden="true">
        <Threads color={[0.89, 0.76, 0.48]} amplitude={1.2} distance={0.25} lineCount={55} thickness={0.5} speed={0.35} angle={-12} opacity={0.45} enableMouseInteraction />
      </div>
      <div className="speak-grid">
        <div className="speak-l">
          <Reveal>
            <div className="mono kicker">Salón privado · Previa reserva</div>
          </Reveal>
          <Title lines={['Speakeasy', { t: 'BER.', cls: 'gold' }]} className="h-xl" />
          <Reveal delay={0.1}>
            <p className="lead">
              El espacio más exclusivo y secreto de la ciudad para celebrar con estilo: cumpleaños, aniversarios, graduaciones, boda civil,
              presentaciones de marca o eventos privados. Coctelería de autor y hasta 30 invitados.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="amen">
              {SPEAKEASY.amenities.map(a => (
                <li key={a}>{a}</li>
              ))}
              <li className="opt">{SPEAKEASY.extras}</li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="speak-r">
          <div className={`door ${state}`}>
            <div className="door-glow">
              <img src={IMG.speak2} alt="Celebración privada en el Speakeasy BER" loading="lazy" />
              <span className="mono">Bienvenido</span>
            </div>
            <div className="door-l" />
            <div className="door-r" />
            <div className="pad" aria-label="Teclado de la entrada">
              <div className="pad-top">
                <Lock open={state === 'open'} />
                <span className="mono">{state === 'open' ? 'Acceso concedido' : state === 'bad' ? 'Clave incorrecta' : 'Ingresa la clave'}</span>
              </div>
              <div className="pad-dots">
                {[0, 1, 2, 3].map(i => (
                  <i key={i} className={i < code.length ? 'f' : ''} />
                ))}
              </div>
              <div className="keys">
                {keys.map(k => (
                  <button
                    key={k}
                    className={`key ${k === 'ok' || k === 'del' ? 'fn' : ''}`}
                    onClick={() => (k === 'ok' ? null : press(k))}
                    aria-label={k === 'del' ? 'Borrar' : k === 'ok' ? 'Entrar' : k}
                    disabled={k === 'ok'}
                  >
                    {k === 'del' ? '←' : k === 'ok' ? <Crown /> : k}
                  </button>
                ))}
              </div>
              <div className="pad-hint mono">Pista: la calle donde estamos · 4 dígitos</div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="packs">
        {SPEAKEASY.packs.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.1}>
            <SpotlightCard className={`pack ${p.main ? 'main' : ''}`} spotlightColor="rgba(227,194,122,.25)" theme="dark" style={{ '--spotlight-card-surface': '#120f0c' }}>
              <span className="mono">Paquete “{p.n}”</span>
              <h3>{p.s}</h3>
              <div className="pk-price">{money(p.p)}</div>
              <span className="mono hrs">{p.h}</span>
              <ul>
                {p.inc.map(x => (
                  <li key={x}>
                    <Check /> {x}
                  </li>
                ))}
              </ul>
              <a href={wa(`Hola BER, quiero cotizar el Speakeasy con el paquete "${p.n}". Fecha tentativa: `)} target="_blank" rel="noopener" className="pk-cta">
                Cotizar <Arrow />
              </a>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <p className="note mono">Precios sujetos a ITBMS · paquetes sujetos a cotización</p>
    </section>
  );
}

/* ---------- Equipo ---------- */
export function Team() {
  const root = useRef(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(
        '.tm',
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.team-grid', start: 'top 80%' } }
      );
    },
    { scope: root }
  );
  return (
    <section id="equipo" className="wrap" ref={root}>
      <div className="team-head">
        <div>
          <Reveal>
            <div className="mono kicker">Somos un equipo · Somos BER</div>
          </Reveal>
          <Title lines={['Las manos', { t: 'detrás del ritual.', cls: 'gold' }]} />
        </div>
        <Reveal delay={0.1}>
          <div className="founders">
            <img src={FOUNDERS.img} alt={FOUNDERS.n} loading="lazy" />
            <div>
              <p>“Todo lo que somos y lo que hemos construido se lo debemos a Él.”</p>
              <span className="mono">{FOUNDERS.n} · fundadores</span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="team-grid">
        {TEAM.map(t => (
          <figure className="tm" key={t.n} tabIndex={0}>
            <img src={t.img} alt={`${t.n}, ${t.r} en BER`} loading="lazy" />
            <figcaption>
              <span className="mono">{t.r}</span>
              <b>{t.n}</b>
              <q>{t.q}</q>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Beneficios: fidelidad, gift cards y empresas ---------- */
export function Perks() {
  const [stamps, setStamps] = useState(3);
  const [gift, setGift] = useState(50);
  const full = stamps >= 10;
  return (
    <section id="beneficios" className="wrap">
      <div className="sec-head center">
        <Reveal>
          <div className="mono kicker">Beneficios BER</div>
        </Reveal>
        <Title lines={['Volver siempre', { t: 'tiene premio.', cls: 'gold' }]} align="center" />
      </div>
      <div className="perks">
        <Reveal>
          <article className="perk loyal">
            <span className="mono">Tarjeta de fidelidad</span>
            <h3>10 sellos = corte gratis</h3>
            <p>Pide tu tarjeta en tu próxima visita. Toca la tarjeta para sellarla.</p>
            <button className={`stamp-card ${full ? 'full' : ''}`} onClick={() => setStamps(s => (s >= 10 ? 0 : s + 1))} aria-label={`Tarjeta con ${stamps} de 10 sellos`}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className={i < stamps ? 'on' : ''} style={{ '--d': `${i * 30}ms` }}>
                  {i === 9 ? 'FREE' : <Crown />}
                </span>
              ))}
              <em>{full ? '¡Corte gratis!' : `${stamps}/10`}</em>
            </button>
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <article className="perk giftc">
            <span className="mono">Gift cards</span>
            <h3>El regalo ideal para él</h3>
            <p>Tú regalas y él se lleva el placer de disfrutar. Desde $20 hasta $250.</p>
            <div className="gcard">
              <Crown />
              <b>BER</b>
              <span className="mono">Gift card</span>
              <strong>${gift}</strong>
            </div>
            <input type="range" min="20" max="250" step="5" value={gift} onChange={e => setGift(+e.target.value)} aria-label="Monto de la gift card" />
            <a className="btn sm" href={wa(`Hola BER, quiero comprar una gift card de $${gift}.`)} target="_blank" rel="noopener">
              Regalar ${gift} <Arrow />
            </a>
          </article>
        </Reveal>
        <Reveal delay={0.2}>
          <article className="perk corp">
            <span className="mono">Planes corporativos</span>
            <h3>Tu equipo, presentable y en equilibrio</h3>
            <p>¿Tienes un equipo de trabajo? Armamos planes de barbería y bienestar para empresas.</p>
            <img src={IMG.lounge} alt="Sala de espera de BER" loading="lazy" />
            <a className="btn ghost sm" href={wa('Hola BER, quisiera información sobre los planes corporativos.')} target="_blank" rel="noopener">
              Pedir información <Arrow />
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Visítanos + agenda por WhatsApp ---------- */
const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const QUICK = ['corte', 'corte-afeitada', 'corte-real', 'exfoliacion', 'pedi-spa', 'masaje-real'];

function slotsFor(dateStr) {
  if (!dateStr) return [];
  const d = new Date(dateStr + 'T12:00:00').getDay();
  const [a, b] = SITE.hours[d];
  const out = [];
  for (let h = Math.ceil(a * 2) / 2; h <= b - 1; h += 1) {
    const hh = Math.floor(h), mm = h % 1 ? '30' : '00';
    const h12 = ((hh + 11) % 12) + 1;
    out.push(`${h12}:${mm} ${hh < 12 ? 'a.m.' : 'p.m.'}`);
  }
  return out;
}

export function Visit({ cart, toggle, clear }) {
  const status = useOpenStatus();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [err, setErr] = useState('');
  const chosen = useMemo(() => cart.map(id => ALL_ITEMS.find(i => i.id === id)).filter(Boolean), [cart]);
  const total = chosen.reduce((s, i) => s + i.p, 0);
  const slots = slotsFor(date);
  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Panama' }));
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const submit = e => {
    e.preventDefault();
    if (!chosen.length) return setErr('Elige al menos un servicio.');
    if (!name.trim()) return setErr('Escribe tu nombre.');
    setErr('');
    const fecha = date ? new Date(date + 'T12:00:00').toLocaleDateString('es-PA', { weekday: 'long', day: 'numeric', month: 'long' }) : 'a coordinar';
    const lines = [
      `Hola BER 👑, quisiera hacer una cita para atenderme.`,
      ``,
      `*Nombre:* ${name.trim()}`,
      `*Servicios:*`,
      ...chosen.map(i => `• ${i.n} — ${i.from ? 'desde ' : ''}${money(i.p)}`),
      `*Total aprox.:* ${money(Math.round(total * 100) / 100)}`,
      `*Día:* ${fecha}`,
      `*Hora:* ${time || 'a coordinar'}`
    ];
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <section id="visita" className="wrap">
      <div className="sec-head">
        <Reveal>
          <div className="mono kicker">Agenda tu cita</div>
        </Reveal>
        <Title lines={['Te esperamos', { t: 'en la Calle 74.', cls: 'gold' }]} />
      </div>
      <div className="visit">
        <Reveal>
          <form className="book" onSubmit={submit} noValidate>
            <div className="fld">
              <div className="lab">
                <span>Tu cita</span>
                {chosen.length > 0 && (
                  <button type="button" className="clear mono" onClick={clear}>
                    Vaciar
                  </button>
                )}
              </div>
              {chosen.length ? (
                <ul className="chosen">
                  {chosen.map(i => (
                    <li key={i.id}>
                      <span>{i.n}</span>
                      <b>
                        {i.from && <small>desde </small>}
                        {money(i.p)}
                      </b>
                      <button type="button" onClick={() => toggle(i.id)} aria-label={`Quitar ${i.n}`}>
                        <Close />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty">Aún no eliges servicios. Agrega desde la Carta Real o con un toque aquí:</p>
              )}
              <div className="quick">
                {QUICK.map(id => {
                  const it = ALL_ITEMS.find(i => i.id === id);
                  const on = cart.includes(id);
                  return (
                    <button type="button" key={id} className={`chip ${on ? 'on' : ''}`} onClick={() => toggle(id)} aria-pressed={on}>
                      {on && <Check />} {it.n}
                    </button>
                  );
                })}
              </div>
              <div className="total">
                <span className="mono">Total aproximado</span>
                <b>{money(Math.round(total * 100) / 100)}</b>
              </div>
            </div>
            <div className="row2">
              <div className="fld">
                <label htmlFor="bDate">Día</label>
                <input
                  id="bDate"
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={e => {
                    setDate(e.target.value);
                    setTime('');
                  }}
                />
              </div>
              <div className="fld">
                <label htmlFor="bName">Tu nombre</label>
                <input id="bName" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="¿Cómo te llamas?" autoComplete="given-name" />
              </div>
            </div>
            {slots.length > 0 && (
              <div className="fld">
                <div className="lab">
                  <span>Hora preferida</span>
                  <span className="mono">{time || '—'}</span>
                </div>
                <div className="slots">
                  {slots.map(s => (
                    <button type="button" key={s} className={`chip ${time === s ? 'on' : ''}`} onClick={() => setTime(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {err && <div className="err">{err}</div>}
            <StarBorder as="button" type="submit" className="sb-btn" color="#e3c27a" radius={999} thickness={1.5} backgroundColor="#e3c27a" textColor="#0b0a08" borderColor="rgba(227,194,122,.35)">
              <WaIcon /> Enviar mi cita por WhatsApp
            </StarBorder>
            <p className="small">Te confirmamos disponibilidad por WhatsApp. Llega 10 minutos antes.</p>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="info">
            <div className={`status ${status.open ? 'open' : ''}`}>
              <i /> {status.txt}
            </div>
            <div className="addr">
              <span className="mono">Dirección</span>
              <b>{SITE.address}</b>
              <span>{SITE.city}</span>
            </div>
            <table className="hours">
              <tbody>
                {[1, 2, 3, 4, 5, 6, 0].map(d => {
                  const [a, b] = SITE.hours[d];
                  const f = x => `${Math.floor(x)}:${x % 1 ? '30' : '00'}`;
                  return (
                    <tr key={d} className={today.getDay() === d ? 'today' : ''}>
                      <td>{DAYS[d]}</td>
                      <td>
                        {f(a)} a.m. – {f(b - 12)} p.m.
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="contact">
              <a href={`tel:+507${SITE.phone.replace('-', '')}`}>
                <PhoneIcon /> {SITE.phone}
              </a>
              <a href={wa()} target="_blank" rel="noopener">
                <WaIcon /> {SITE.cel}
              </a>
              <a href={SITE.maps} target="_blank" rel="noopener">
                <PinIcon /> Google Maps
              </a>
              <a href={SITE.waze} target="_blank" rel="noopener">
                <WazeIcon /> Waze
              </a>
            </div>
            <div className="map">
              <iframe
                title="Mapa de BER Barbería El Real"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Calle+74+Este,+San+Francisco,+Panam%C3%A1&z=16&output=embed"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="wrap">
      <div className="ft-big" aria-hidden="true">
        <Crown />
        <span>BER</span>
      </div>
      <div className="ft-grid">
        <div>
          <b className="ft-name">Barbería & Spa El Real</b>
          <p>Privacidad. Cuidado. Bienestar. Experiencia.</p>
          <p className="mono">100% panameños</p>
        </div>
        <div>
          <span className="mono">Visítanos</span>
          <p>
            {SITE.address}
            <br />
            {SITE.city}
          </p>
          <p>
            Lun–Sáb 9:30 a.m. – 7:00 p.m.
            <br />
            Dom 10:00 a.m. – 4:00 p.m.
          </p>
        </div>
        <div>
          <span className="mono">Síguenos</span>
          <div className="ft-soc">
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <IgIcon />
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook">
              <FbIcon />
            </a>
            <a href={wa()} target="_blank" rel="noopener" aria-label="WhatsApp">
              <WaIcon />
            </a>
            <a href={SITE.catalog} target="_blank" rel="noopener" aria-label="Catálogo">
              <BagIcon />
            </a>
          </div>
          <p>
            {SITE.phone} · {SITE.cel}
          </p>
        </div>
      </div>
      <div className="ft-bot mono">
        <span>© {new Date().getFullYear()} BER · Barbería El Real</span>
        <span>Barbería · Spa & Masajes · Faciales · Pedicure & Manicure · Sala privada</span>
      </div>
    </footer>
  );
}
