const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const IgIcon = () => (
  <svg viewBox="0 0 24 24" {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);
export const FbIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.8.3-1.4 1.4-1.4h1.5V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7v2.2H8.2v2.9h2.4V21h2.9Z" /></svg>
);
export const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 .9-1 2.3s1 2.7 1.1 2.9c.2.2 2 3 4.8 4.2 1.8.8 2.5.8 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.5-.3Z" /></svg>
);
export const BagIcon = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
);
export const PinIcon = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const WazeIcon = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M20 11a8 8 0 0 0-16 0c0 1.8-1 3-2 3.5 1 1.5 3 2.5 5 2.5a3 3 0 0 0 5.5.5h1.5A3 3 0 0 0 19 16a8 8 0 0 0 1-5Z" /><circle cx="9.5" cy="10" r=".9" fill="currentColor" /><circle cx="14.5" cy="10" r=".9" fill="currentColor" /><path d="M9.5 13a3.5 3.5 0 0 0 5 0" /></svg>
);
export const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
);
export const Arrow = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Plus = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M12 5v14M5 12h14" /></svg>
);
export const Check = () => (
  <svg viewBox="0 0 24 24" {...s} strokeWidth="2.2"><path d="m5 12 5 5 9-10" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Lock = ({ open }) => (
  <svg viewBox="0 0 24 24" {...s}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d={open ? 'M8 11V7a4 4 0 0 1 7.5-2' : 'M8 11V7a4 4 0 0 1 8 0v4'} />
  </svg>
);

/* Corona del logo BER, dibujable con stroke */
export const Crown = ({ className = '', draw = false }) => (
  <svg className={`crown ${draw ? 'draw' : ''} ${className}`} viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path pathLength="1" d="M14 66 L8 22 L36 44 L60 10 L84 44 L112 22 L106 66 Z" />
    <path pathLength="1" d="M18 74 H102" />
    <circle pathLength="1" cx="8" cy="20" r="4" />
    <circle pathLength="1" cx="60" cy="8" r="4.5" />
    <circle pathLength="1" cx="112" cy="20" r="4" />
    <path pathLength="1" d="M46 58 L60 46 L74 58 L60 66 Z" />
  </svg>
);
