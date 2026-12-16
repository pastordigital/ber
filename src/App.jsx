import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClickSpark from './components/ClickSpark.jsx';
import { Preloader, Header, SocialRail, Cursor, Toast, CartPill } from './components/Layout.jsx';
import { Hero, Marquee, House, Spaces, Signature, Carta } from './components/SectionsTop.jsx';
import { Wedding, Speakeasy, Team, Perks, Visit, Footer } from './components/SectionsBottom.jsx';
import { ALL_ITEMS } from './data.js';
import { scroller, reducedMotion, toast } from './lib.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [scroll, setScroll] = useState({ y: 0, dir: 'up', p: 0 });
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('ber-cita') || '[]');
    } catch (e) {
      return [];
    }
  });
  const last = useRef(0);

  useEffect(() => {
    try {
      sessionStorage.setItem('ber-cita', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  const toggle = useCallback(id => {
    setCart(c => {
      const on = c.includes(id);
      const it = ALL_ITEMS.find(i => i.id === id);
      if (it) toast(on ? `Quitaste ${it.n}` : `♛ ${it.n} agregado a tu cita`);
      return on ? c.filter(x => x !== id) : [...c, id];
    });
  }, []);
  const clear = useCallback(() => setCart([]), []);
  const total = useMemo(() => cart.reduce((s, id) => s + (ALL_ITEMS.find(i => i.id === id)?.p || 0), 0), [cart]);

  /* Lenis + ScrollTrigger */
  useEffect(() => {
    const onScroll = y => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const dir = y > last.current ? 'down' : 'up';
      last.current = y;
      setScroll(s => {
        const p = max > 0 ? Math.min(1, y / max) : 0;
        if (Math.abs(s.y - y) < 2 && s.dir === dir) return s;
        return { y, dir, p };
      });
    };
    if (reducedMotion()) {
      const f = () => onScroll(window.scrollY);
      addEventListener('scroll', f, { passive: true });
      return () => removeEventListener('scroll', f);
    }
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    scroller.lenis = lenis;
    lenis.on('scroll', ({ scroll: y }) => {
      ScrollTrigger.update();
      onScroll(y);
    });
    const tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('loading', !loaded);
    if (scroller.lenis) loaded ? scroller.lenis.start() : scroller.lenis.stop();
    if (loaded) ScrollTrigger.refresh();
  }, [loaded]);

  useEffect(() => {
    const f = () => ScrollTrigger.refresh();
    window.addEventListener('load', f);
    return () => window.removeEventListener('load', f);
  }, []);

  return (
    <ClickSpark sparkColor="#e3c27a" sparkSize={10} sparkRadius={24} sparkCount={8} duration={450}>
      <div className="grain" aria-hidden="true" />
      {!loaded && <Preloader onReveal={() => setReady(true)} onDone={() => setLoaded(true)} />}
      <Cursor />
      <Header scrollY={scroll.y} dir={scroll.dir} count={cart.length} />
      <SocialRail progress={scroll.p} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <House />
        <Spaces />
        <Signature cart={cart} toggle={toggle} />
        <Carta cart={cart} toggle={toggle} />
        <Wedding />
        <Marquee light velocity={-45} texts={['Novios ♛ Cumpleaños ♛ Aniversarios ♛ Eventos privados ♛ Gift cards ♛']} />
        <Speakeasy />
        <Team />
        <Perks />
        <Visit cart={cart} toggle={toggle} clear={clear} />
      </main>
      <Footer />
      <CartPill items={cart} total={total} />
      <Toast />
    </ClickSpark>
  );
}
