/* =========================================================
   BER · Barbería & Spa El Real — contenido editable
   Todo lo que cambia (precios, teléfonos, fotos, equipo) está aquí.
   Fuente: su Instagram @barberiaelreal, su Linktree y su sitio Wix.
   ========================================================= */

export const SITE = {
  name: 'BER · Barbería & Spa El Real',
  short: 'BER',
  tagline: 'Barbería & Spa para caballeros',
  handle: 'barberiaelreal',
  wa: '50768060125', // WhatsApp de citas (Linktree)
  phone: '398-0910',
  cel: '6806-0125',
  address: 'Calle 74 Este, San Francisco',
  city: 'Ciudad de Panamá',
  instagram: 'https://www.instagram.com/barberiaelreal/',
  facebook: 'https://www.facebook.com/BarberiaElReal',
  catalog: 'https://wa.me/c/50768060125',
  maps: 'https://www.google.com/maps/search/?api=1&query=BER+Barber%C3%ADa+El+Real+Calle+74+Este+San+Francisco+Panam%C3%A1',
  waze: 'https://waze.com/ul?q=Calle%2074%20Este%20San%20Francisco%20Panam%C3%A1&navigate=yes',
  // Horario: 0 = domingo … 6 = sábado  ·  [abre, cierra] en horas decimales
  hours: { 0: [10, 16], 1: [9.5, 19], 2: [9.5, 19], 3: [9.5, 19], 4: [9.5, 19], 5: [9.5, 19], 6: [9.5, 19] }
};

export const wa = (msg = '') => `https://wa.me/${SITE.wa}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;

/* Fotos: las del propio negocio (su sitio Wix), recortadas por el CDN de Wix */
const W = (id, w = 1200, h = 900) => `https://static.wixstatic.com/media/76c72d_${id}/v1/fill/w_${w},h_${h},al_c,q_80/ber.jpg`;

export const IMG = {
  logo: W('237c5b38954349f2bb58f475d51b4a35~mv2.jpg', 400, 400),
  facadeNight: W('2fd66be8044941398bd2352aaf553e97~mv2.png', 1400, 1400),
  facadeDay: W('1a5a18dc359d492d9dff43811a0272d0~mv2.png', 1200, 1200),
  robe: W('fe11d609ee384c1da189db03e58f740e~mv2.png', 1000, 1250),
  pedi: W('ec277977505641f78ca421e4e6d62ee1~mv2.png', 1000, 1250),
  blackMask: W('03d5f890286a4f52b5e71379b12a8c39~mv2.jpg', 1000, 1250),
  beard: W('b8bcd7dba64f456d9065fe384b8f5abe~mv2.png', 1000, 1250),
  shave: W('8cde161d4e4146a9baa2e3b252a25fd3~mv2.jpg', 1400, 1000),
  massage: W('241ee2ea78374467b15d6a7791daa3f8~mv2.jpg', 1000, 1250),
  lounge: W('c769910f91b543ee8695719f943f215a~mv2.png', 1000, 1250),
  led: W('cf98d27bd40b4c8b915f58b1fc5f83e0~mv2.jpeg', 1000, 1250),
  bodyCare: W('1d43545ac80f4d58a866e5b78a9d7979~mv2.png', 1000, 1250),
  wax: W('1920ab0857e94c059f9174a2e995e412~mv2.jpg', 1000, 1250),
  speak1: W('705aea3274fa48198db6150b23c82a4f~mv2.png', 1400, 900),
  speak2: W('90397b5425ab48a1a3bb13f028586cc3~mv2.png', 1000, 1000),
  speak3: W('680e12dc48034e62b23a87ee64c16a63~mv2.png', 1000, 1000),
  loyalty: W('8f9d6baebbd2492dbb874e8385e76447~mv2.png', 1004, 591)
};

/* Frases tomadas de sus publicaciones y de su "Nosotros" */
export const PILLARS = [
  { w: 'Privacidad', d: 'Cabinas privadas de barbería con TV, para que no te pierdas tu partido mientras te consientes.' },
  { w: 'Cuidado', d: 'Técnica clásica de barbero, productos premium y atención al último detalle de tu imagen.' },
  { w: 'Bienestar', d: 'Spa con 3 cabinas privadas, masajes, faciales y un área de lavado con luz tenue para desconectarte.' },
  { w: 'Experiencia', d: 'Cada visita se cuida como algo personal: cómoda, discreta y hecha a tu medida.' }
];

/* Los espacios de BER (su recorrido) */
export const SPACES = [
  { n: 'I', t: 'Cabinas de barbería', d: 'Salones privados equipados con TV. Tu corte, tu partido, tu momento.', img: IMG.beard },
  { n: 'II', t: 'Lavado & exfoliación', d: 'Luz tenue, agua tibia y masaje capilar para soltar el estrés del día.', img: IMG.shave },
  { n: 'III', t: 'Spa de lujo', d: '3 cabinas privadas, sala de espera cómoda y baño completo.', img: IMG.massage },
  { n: 'IV', t: 'Salón de manos & pies', d: 'Sillas de masaje con TV y atención personalizada para tus pies.', img: IMG.pedi },
  { n: 'V', t: 'Boutique masculina', d: 'Productos premium de cuidado personal para mantener tu estilo en casa.', img: IMG.robe },
  { n: 'VI', t: 'Sala privada', d: 'Un speakeasy secreto para reuniones, celebraciones y eventos.', img: IMG.speak1 }
];

/* ---------- La Carta Real (precios de su menú) ---------- */
export const MENU = [
  {
    k: 'barberia',
    t: 'Barbería',
    sub: 'Corte y barba · técnica clásica con productos premium',
    img: IMG.beard,
    items: [
      { id: 'corte', n: 'Corte', p: 20, d: 'Incluye lavado de cabello.' },
      { id: 'corte-afeitada', n: 'Corte y Afeitada', p: 35.75, d: 'Incluye vapor y lavado. Renueva tu imagen de pies a cabeza.', top: true },
      { id: 'corte-real', n: 'Corte Real', p: 27.5, d: 'Nuestro corte insignia: lavado + black mask facial.', crown: true },
      { id: 'afeitada', n: 'Afeitada', p: 18, d: 'Ritual clásico con vapor y toallas calientes.' },
      { id: 'bigote', n: 'Bigote / Candado', p: 10.99, d: 'Delineado perfecto hasta el último detalle.' },
      { id: 'black-mask', n: 'Black Mask', p: 8, d: 'Carbón activado contra puntos negros e impurezas.' }
    ]
  },
  {
    k: 'capilar',
    t: 'Capilar',
    sub: 'Especialidades para tu cabello y barba',
    img: IMG.shave,
    items: [
      { id: 'exfoliacion', n: 'Exfoliación Capilar', p: 20, d: 'Masaje capilar con humectación. Estimula la circulación.', top: true },
      { id: 'tinte', n: 'Tinte', p: 27, d: 'Cubre tus canas con un acabado natural.' },
      { id: 'ampollas', n: 'Ampollas', p: 8, d: 'Anti-caída, revitalizante, resequedad o canas.' },
      { id: 'relajante-cabello', n: 'Relajante de Cabello', p: 40, d: 'Suaviza las ondas para un look controlado.' },
      { id: 'relajante-barba', n: 'Relajante de Barba', p: 18, d: 'Humectación profunda: barba suave y con buen aroma.' },
      { id: 'cera-zona', n: 'Depilación con cera', p: 5, d: 'Por zona: oídos, nariz o cejas.' }
    ]
  },
  {
    k: 'masajes',
    t: 'Masajes',
    sub: 'Una pausa que transforma tu día',
    img: IMG.massage,
    items: [
      { id: 'masaje-real', n: 'Masaje Real · 90 min', p: 129.6, d: 'Cuerpo completo, personalizado, para recargar energía.', top: true, crown: true },
      { id: 'reflexologia', n: 'Reflexología Podal', p: 37.8, d: 'Presión en puntos del pie para relajar todo el cuerpo.' },
      { id: 'relajante', n: 'Masaje Relajante · 30 min', p: 47.52, d: 'Libera el estrés y renueva tu energía.' },
      { id: 'deep', n: 'Deep Tissue', p: 75.6, d: 'Presión profunda para tensiones acumuladas.' },
      { id: 'deportivo', n: 'Masaje Deportivo', p: 95.04, d: 'Enfocado en zonas localizadas. Para hombres activos.' },
      { id: 'terapeutico', n: 'Terapéutico · 60 min', p: 103, d: 'Varias técnicas combinadas con aromaterapia.' },
      { id: 'thai', n: 'Thai en Tatami', p: 150, d: 'Tradicional, en el suelo. 30 min $150 · 60 min $180.', from: true },
      { id: 'cuatro-manos', n: 'Masaje a 4 Manos', p: 162, d: 'Dos masajistas durante toda la terapia.' }
    ]
  },
  {
    k: 'faciales',
    t: 'Faciales',
    sub: 'Cuidado facial y depilación en ambiente privado',
    img: IMG.led,
    items: [
      { id: 'facial-real', n: 'Facial Real', p: 97.2, d: 'Limpieza profunda y resultados visibles. Experiencia insignia.', crown: true },
      { id: 'facial-express', n: 'Facial Express', p: 25, d: 'Limpia y renueva tu rostro en poco tiempo.' },
      { id: 'hidratante', n: 'Facial Hidratante', p: 53, d: 'Piel limpia y renovada.' },
      { id: 'limpieza', n: 'Limpieza Profunda', p: 59.4, d: 'Elimina impurezas de la piel.' },
      { id: 'antiedad', n: 'Facial Antiedad', p: 81, d: 'Tratamiento para una piel más firme.' },
      { id: 'drenaje', n: 'Drenaje Linfático', p: 86.4, d: 'Activa el sistema linfático del rostro.' },
      { id: 'cera', n: 'Depilación con cera', p: 20, d: 'Piernas, abdomen, espalda, brazos, glúteos o completo.', from: true },
      { id: 'maquina', n: 'Reducción con máquina', p: 10, d: 'Por zona o cuerpo completo.', from: true }
    ]
  },
  {
    k: 'manos-pies',
    t: 'Manos & Pies',
    sub: 'El cuidado no termina en la cabeza',
    img: IMG.pedi,
    items: [
      { id: 'pedi-spa', n: 'Pedicure Spa', p: 25, d: 'Incluye masaje de piernas con crema mentolada.', top: true },
      { id: 'manicure', n: 'Manicure Regular', p: 13.99, d: 'Manos cuidadas y en orden.' },
      { id: 'pedicure', n: 'Pedicure Regular', p: 19.99, d: 'Cuidado esencial para pies sanos y frescos.' },
      { id: 'anti-hongo', n: 'Tratamiento Anti-hongo', p: 10, d: 'Precio final según evaluación.', from: true },
      { id: 'encarnada', n: 'Uña Encarnada', p: 50, d: 'Requiere evaluación previa.' }
    ]
  }
];

export const ALL_ITEMS = MENU.flatMap(c => c.items.map(i => ({ ...i, cat: c.t })));

/* ---------- Novios ---------- */
export const WEDDING = [
  { n: 'El Novio', p: 150, inc: ['Corte Real', 'Afeitada', 'Manicure', 'Pedicure Spa', 'Masaje relajante'], note: 'La experiencia completa para el día más importante.', main: true },
  { n: 'Sus Amigos', p: 115, inc: ['Corte Real', 'Afeitada', 'Masaje relajante'], note: 'Para que todo el cortejo llegue igual de impecable.' },
  { n: 'A domicilio', p: 50, per: '/ hora', inc: ['Novio, amigos y familia', 'Donde estén', 'Ciudad capital'], note: 'Llevamos la experiencia BER hasta tu boda.' }
];

/* ---------- Speakeasy ---------- */
export const SPEAKEASY = {
  code: '0074', // Calle 74 😉 — solo es un juego de la página
  amenities: ['Aire acondicionado', '3 pantallas de TV', 'Barra tipo bar', 'Sistema de sonido', 'Snack bar', 'Baño privado', 'Wi-Fi', 'Parking gratuito', 'Entrada con clave personal'],
  extras: 'Karaoke y mesa de billar opcionales',
  packs: [
    { n: 'Puerta trasera', s: 'Solo salón', p: 150, h: '3 horas · hasta 25 personas', inc: ['Uso exclusivo del salón', 'Todas las amenidades', 'Mesas y sillas'] },
    { n: 'Clave plata', s: 'Salón + bebidas', p: 290, h: '3 horas · hasta 25 personas', inc: ['Salón y amenidades', 'Agua y refrescos', 'Hielo'] },
    { n: 'Clave oro', s: 'Salón + catering + bebidas + DJ', p: 520, h: '4 horas · hasta 25 personas', inc: ['Catering y bebidas', 'DJ todo el evento', 'Bartender'], main: true }
  ]
};

/* ---------- Equipo (fotos de su página "Nosotros") ---------- */
const T = id => W(id, 640, 800);
export const TEAM = [
  { n: 'Tomás', r: 'Barbero', q: 'Experiencia, técnica y pasión por crear una imagen que refleje tu personalidad.', img: T('6fc27978bac9454e9dbd49eb27ce40d9~mv2.png') },
  { n: 'Gioser', r: 'Barbero', q: 'Dedicados a cuidar tu imagen y convertir cada visita en una experiencia de calidad.', img: T('048dc2025b6a4b56bdd41e2170389ac2~mv2.png') },
  { n: 'Marisabel', r: 'Barbera', q: 'Especialista en barbería clásica y cuidado de barba.', img: T('cab5cdd165f04f9cb5f33096069bb908~mv2.jpeg') },
  { n: 'Juan', r: 'Barbero', q: 'Experto en estilo, precisión y cuidado masculino.', img: T('313fdda3eefb4001a6150c621bd83895~mv2.png') },
  { n: 'Ana Karina', r: 'Spa', q: 'Especialista en crear momentos de relajación, bienestar y desconexión.', img: T('8af8a139ed9d4f54acb183059bf81535~mv2.jpg') },
  { n: 'Patricia', r: 'Spa', q: 'Momentos de relajación, bienestar y desconexión.', img: T('2be0e914e52949d9a15f1e9d6de0d1f1~mv2.png') },
  { n: 'Paola', r: 'Spa · Pedi-spa', q: 'Cuidado y dedicación para que hasta el último detalle esté impecable.', img: T('16f7a79f6971481dac1aa85c664de9f3~mv2.jpg') }
];

export const FOUNDERS = { n: 'Rodrigo & Melissa', img: W('fbb5cff6c1874639932150117b120055~mv2.jpg', 640, 800) };

export const MARQUEE = ['Cortes', 'Barba', 'Faciales', 'Masajes', 'Pedicure', 'Grooming masculino', 'Relajación', 'Bienestar'];
