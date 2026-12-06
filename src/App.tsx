import { useEffect, useRef, useState, type CSSProperties } from 'react';

type IconName = 'wifi' | 'settings' | 'sun' | 'left' | 'right' | 'up' | 'home' | 'volume' | 'close' | 'check';
function Icon({ name, className = 'w-6 h-6' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    wifi: <><path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="20" r=".7" /></>,
    settings: <><path d="m9 3-.6 2.2-2 .9-2-.6L2 9l1.6 1.6v2.8L2 15l2.4 3.5 2-.6 2 .9L9 21h6l.6-2.2 2-.9 2 .6L22 15l-1.6-1.6v-2.8L22 9l-2.4-3.5-2 .6-2-.9L15 3Z" /><circle cx="12" cy="12" r="3" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    left: <path d="m14 6-6 6 6 6" />,
    right: <path d="m10 6 6 6-6 6" />,
    up: <path d="m6 14 6-6 6 6M12 8v13" />,
    home: <><path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-8h6v8" /></>,
    volume: <><path d="M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} aria-hidden="true">{paths[name]}</svg>;
}

const apps = [
  { name: 'यूट्यूब', en: 'YouTube', description: 'अपनी पसंद के वीडियो देखें', english: 'Watch something you love', color: '#faeeeb', ink: '#b4372b' },
  { name: 'नेटफ्लिक्स', en: 'Netflix', description: 'फ़िल्मों और कहानियों की दुनिया', english: 'A world of films and stories', color: '#eee9e3', ink: '#bd2636' },
  { name: 'जियोहॉटस्टार', en: 'JioHotstar', description: 'खेल, फ़िल्में और बहुत कुछ', english: 'Sports, movies, and a little more', color: '#e7e7f2', ink: '#474a7b' },
];
const defaultAppIndex = 1;

const themes = [
  { id: 'ivory', en: 'Warm Ivory', hi: 'हल्का क्रीम', background: '#f7f6ef', surface: '#faf8f2', accent: '#405b36', glow: '#e7ebd9', wash: '#ebe6d9' },
  { id: 'sage', en: 'Garden Sage', hi: 'शांत हरा', background: '#e8efe5', surface: '#f2f6ef', accent: '#36543e', glow: '#cedfc6', wash: '#e5ecdb' },
  { id: 'sky', en: 'Quiet Sky', hi: 'खुला आसमान', background: '#e8eff5', surface: '#f2f6fa', accent: '#365772', glow: '#d0e3ef', wash: '#e5e8f2' },
  { id: 'sand', en: 'Soft Sand', hi: 'नरम सुनहरा', background: '#f2e8db', surface: '#faf4eb', accent: '#725339', glow: '#e8d6bb', wash: '#efdfd2' },
];

function AppLogo({ index }: { index: number }) {
  if (index === 0) return <svg viewBox="0 0 100 70" className="h-14 w-20 shrink-0" aria-hidden="true"><rect x="4" y="5" width="92" height="60" rx="19" fill="#d54b3f" /><path d="m42 22 25 13-25 14Z" fill="#fffaf3" /></svg>;
  if (index === 1) return <span aria-hidden="true" className="font-sans text-[76px] font-black leading-none tracking-[-9px] text-[#bd2636]">N</span>;
  return <div aria-hidden="true" className="flex flex-col items-center text-[#424774]"><span className="text-[44px] leading-none">✦</span><span className="mt-1 text-xl font-bold tracking-tight">JioHotstar</span></div>;
}

function Dialog({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const panel = ref.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('button, input, select, [tabindex="0"]') || []);
    focusables()[0]?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
        const elements = focusables();
        const current = elements.indexOf(document.activeElement as HTMLElement);
        const direction = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
        elements[(current + direction + elements.length) % elements.length]?.focus();
      }
      if (event.key === 'Tab') {
        const elements = focusables();
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', handler);
    return () => { document.removeEventListener('keydown', handler); previous?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27382c]/35 p-5 backdrop-blur-sm" onClick={close}>
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[32px] bg-[var(--theme-surface)] p-7 shadow-2xl md:p-10">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h2 id="dialog-title" className="text-2xl font-semibold">{title}</h2>
        <button onClick={close} aria-label="Close dialog" className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#eaece2] focus-visible:ring-2 focus-visible:ring-[#536b4b]"><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </div>;
}

function Panchang({ hindi }: { hindi: boolean }) {
  const details = [
    ['वार', 'रविवार', '', 'Weekday', 'Sunday', ''],
    ['नक्षत्र', 'स्वाति', 'दोपहर 1:38 तक', 'Nakshatra', 'Swati', 'Until 1:38 PM'],
    ['योग', 'शोभन', 'प्रातः 7:41 तक', 'Yoga', 'Shobhana', 'Until 7:41 AM'],
    ['करण', 'गर', 'दोपहर 1:34 तक', 'Karana', 'Gara', 'Until 1:34 PM'],
  ];
  return <aside aria-labelledby="panchang-title" className="w-full min-w-0 select-none rounded-2xl border border-[#934429] bg-[#6b210f] p-3 text-sm text-[#fff0e5] sm:p-4">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[#f5cbb3]">
      <h2 id="panchang-title" className="font-semibold">{hindi ? 'हिन्दू पंचांग · तिथि' : 'Hindu Panchang · Tithi'}</h2>
      <span>{hindi ? 'संदर्भ नमूना' : 'Reference snapshot'}</span>
    </div>
    <p className="mt-1 text-xl font-semibold text-[#ffbd62]">{hindi ? 'कृष्ण त्रयोदशी' : 'Krishna Trayodashi'}</p>
    <p className="text-[#f5cbb3]">{hindi ? '7 दिस॰, रात्रि 2:22 तक' : 'Until 2:22 AM, 7 Dec'}</p>
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-medium">
      <span>{hindi ? 'सूर्योदय 6:59 प्रातः' : 'Sunrise 6:59 AM'}</span>
      <span>{hindi ? 'सूर्यास्त 5:24 सायं' : 'Sunset 5:24 PM'}</span>
    </div>
    <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#934429] bg-[#934429] sm:grid-cols-4">
      {details.map(([label, value, end, enLabel, enValue, enEnd]) => <div key={label} className="bg-[#6b210f] px-2 py-2">
        <dt className="text-[#f5cbb3]">{hindi ? label : enLabel}</dt>
        <dd className="font-semibold">{hindi ? value : enValue}</dd>
        <dd className="text-[#f5cbb3]">{hindi ? end : enEnd}</dd>
      </div>)}
    </dl>
    <dl className="mt-2 grid gap-2 min-[420px]:grid-cols-2">
      <div className="rounded-lg bg-[#663722] px-2 py-2"><dt className="font-semibold">{hindi ? 'अभिजीत मुहूर्त · शुभ' : 'Abhijit Muhurat · Auspicious'}</dt><dd>{hindi ? '11:51 प्रातः – 12:32 दोपहर' : '11:51 AM – 12:32 PM'}</dd></div>
      <div className="rounded-lg bg-[#80311f] px-2 py-2"><dt className="font-semibold">{hindi ? 'राहु काल · अशुभ' : 'Rahu Kaal · Inauspicious'}</dt><dd>{hindi ? '4:06 – 5:24 सायं' : '4:06 – 5:24 PM'}</dd></div>
    </dl>
    <p className="mt-2 text-[#f5cbb3]">{hindi ? 'पंचांग के समय स्थान पर निर्भर करते हैं।' : 'Panchang timings depend on location.'}</p>
  </aside>;
}

export default function App() {
  const [selected, setSelected] = useState(defaultAppIndex);
  const [now, setNow] = useState(new Date());
  const [dialog, setDialog] = useState<'settings' | 'wifi' | 'app' | null>(null);
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('sahaj-language') || 'hi'; } catch { return 'hi'; } });
  const [large, setLarge] = useState(() => { try { return localStorage.getItem('sahaj-large') === 'true'; } catch { return false; } });
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem('sahaj-theme');
      return themes.some(theme => theme.id === saved) ? saved! : 'ivory';
    } catch { return 'ivory'; }
  });
  const [settingsTab, setSettingsTab] = useState<'theme' | 'general'>('theme');
  const theme = themes.find(item => item.id === themeId) || themes[0];
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const settings = useRef<HTMLButtonElement>(null);
  const hindi = language === 'hi';
  useEffect(() => { tiles.current[defaultAppIndex]?.focus({ preventScroll: true }); }, []);
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => { try { localStorage.setItem('sahaj-language', language); localStorage.setItem('sahaj-large', String(large)); } catch { /* Preferences remain available for this session. */ } }, [language, large]);
  useEffect(() => { try { localStorage.setItem('sahaj-theme', themeId); } catch { /* Theme remains available for this session. */ } }, [themeId]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (dialog || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(event.key)) return;
      if ((document.activeElement as HTMLElement)?.closest('header, footer')) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          tiles.current[selected]?.focus({ preventScroll: true });
        }
        return;
      }
      event.preventDefault();
      if (event.key === 'ArrowUp') { settings.current?.focus(); return; }
      if (event.key === 'ArrowDown') return;
      if (event.key === 'Enter') { setDialog('app'); return; }
      const next = (selected + (event.key === 'ArrowRight' ? 1 : -1) + apps.length) % apps.length;
      setSelected(next);
      tiles.current[next]?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [dialog, selected]);
  const time = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).split(' ')[0];
  const hour = now.getHours();
  const period = hour < 12 ? 'सुबह' : hour < 17 ? 'दोपहर' : hour < 20 ? 'शाम' : 'रात';
  const date = now.toLocaleDateString(hindi ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const current = apps[selected];
  const close = () => setDialog(null);
  return (
    <main lang={hindi ? 'hi' : 'en'} className={`relative flex min-h-dvh flex-col overflow-x-clip text-[#344237] transition-colors duration-300 motion-reduce:transition-none selection:bg-[#dce5d4] ${large ? 'text-lg' : 'text-base'}`} style={{ fontFamily: "'DM Sans', 'Noto Sans Devanagari', sans-serif", backgroundColor: theme.background, '--theme-surface': theme.surface, '--theme-accent': theme.accent } as CSSProperties}>
      <div aria-hidden="true" style={{ backgroundColor: theme.glow }} className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full blur-[100px]" />
      <div aria-hidden="true" style={{ backgroundColor: theme.wash }} className="pointer-events-none absolute -right-40 top-12 h-[540px] w-[540px] rounded-full blur-[110px]" />
      <header className="relative z-10 grid shrink-0 grid-cols-[1fr_auto_1fr] items-start gap-x-2 gap-y-4 px-3 pt-[clamp(12px,4dvh,44px)] md:px-12 lg:grid-cols-[1fr_auto_minmax(0,420px)_auto] lg:gap-x-5 lg:px-10 xl:px-16">
        <button onClick={() => setDialog('wifi')} className="flex min-h-14 items-center gap-3 justify-self-start rounded-2xl px-3 text-left transition-colors hover:bg-[#e9eddf] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536b4b]" aria-label={hindi ? 'इंटरनेट की जानकारी' : 'Network information'}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7ecdf] text-[#4f6848]"><Icon name="wifi" className="h-6 w-6" /></span>
          <span className="hidden lg:block"><span className="block font-medium">{hindi ? 'इंटरनेट से जुड़े हैं' : 'Internet connected'}</span><span className="mt-1 flex items-center gap-1.5 text-xs text-[#5a6856]"><span className="h-1.5 w-1.5 rounded-full bg-[#5b774d]" />{hindi ? 'सब ठीक है' : 'All looking good'}</span></span>
        </button>
        <section className="min-w-0 select-none text-center lg:self-center" aria-label={hindi ? 'दिन और समय' : 'Date and time'}>
          <div className="flex items-baseline justify-center gap-2 md:gap-4"><span className="text-[clamp(36px,9dvh,64px)] font-light leading-[1.15] tracking-[-2px] md:text-[clamp(44px,12dvh,104px)]">{time}</span><span className="text-sm font-normal text-[#64705c] md:text-xl">{hindi ? period : hour >= 12 ? 'PM' : 'AM'}</span></div>
          <p className="mt-1 text-sm text-[#626b5c] md:mt-3 md:text-base">{date}</p>
        </section>
        <div className="col-span-full col-start-1 row-start-2 mx-auto w-full max-w-xl lg:col-span-1 lg:col-start-3 lg:row-start-1"><Panchang hindi={hindi} /></div>
        <button ref={settings} onClick={() => setDialog('settings')} aria-label={hindi ? 'सेटिंग्स' : 'Settings'} className="flex min-h-11 items-center gap-3 justify-self-end rounded-full border border-[#dce0d2] px-3 transition-colors hover:bg-[#e6ebdd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536b4b] md:min-h-14 md:px-5"><Icon name="settings" className="h-5 w-5" /><span className="hidden text-sm font-medium sm:block">{hindi ? 'सेटिंग्स' : 'Settings'}</span></button>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-3 pt-6 md:px-12 lg:px-16" aria-label={hindi ? 'आपके ऐप्स' : 'Your apps'}>
        <div className="text-center" aria-live="polite">
          <h1 className={`${large ? 'text-4xl' : 'text-3xl'} font-medium leading-relaxed`}>{hindi ? current.name : current.en}</h1>
          <p className="mt-1 text-sm text-[#69715f]">{hindi ? current.description : current.english}</p>
        </div>
        <div className="mx-auto mt-[clamp(16px,4dvh,48px)] grid w-full max-w-4xl shrink-0 grid-cols-3 items-center gap-3 md:gap-5 lg:gap-7" role="group" aria-label={hindi ? 'आपके ऐप्स' : 'Your apps'}>
          {apps.map((app, index) => (
            <button key={app.en} ref={el => { tiles.current[index] = el; }} onFocus={() => setSelected(index)} onClick={() => { setSelected(index); setDialog('app'); }} aria-label={`${hindi ? app.name : app.en} — ${hindi ? 'खोलें' : 'Open'}`} aria-pressed={selected === index} style={{ backgroundColor: app.color, color: app.ink }} className={`relative flex h-[clamp(96px,17dvh,148px)] min-w-0 flex-col items-center justify-center gap-2 rounded-[20px] border transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#879873] motion-reduce:transition-none md:h-[clamp(112px,26dvh,240px)] md:gap-4 md:rounded-[25px] ${selected === index ? 'z-10 -translate-y-1 border-[#748767] shadow-[0_16px_36px_-12px_#5c71415c] ring-[4px] ring-[#f7f6ef] outline-2 outline-offset-[5px] outline-[#879873] md:scale-x-105 md:scale-y-110' : 'border-transparent hover:-translate-y-1 hover:shadow-md'}`}>
              <div className="flex h-[clamp(32px,8dvh,80px)] items-center justify-center [&>svg]:max-h-full [&>svg]:max-w-full [&>span]:text-[clamp(36px,9dvh,76px)] [&>div>span:first-child]:text-2xl [&>div>span:last-child]:text-sm md:[&>div>span:first-child]:text-4xl md:[&>div>span:last-child]:text-xl"><AppLogo index={index} /></div>
              <span className={`${large ? 'text-base md:text-xl' : 'text-sm md:text-base'} font-medium`}>{hindi ? app.name : app.en}</span>
              {selected === index && <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#4f6546] text-white"><Icon name="check" className="h-4 w-4" /></span>}
              {selected === index && (
                <span className="pointer-events-none absolute -bottom-20 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white shadow-[0_4px_14px_#405b3626]" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="currentColor" className="h-11 w-11 shrink-0">
                    <path d="M18 5a3 3 0 0 1 4 0l12 12a3 3 0 0 1-4 4l-7-7v19a3 3 0 0 1-6 0V14l-7 7a3 3 0 0 1-4-4Z" />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
        <div aria-hidden="true" className="h-24 shrink-0" />
      </section>

      {dialog === 'settings' && <Dialog title={hindi ? 'अपने हिसाब से बनाएँ' : 'Make yourself at home'} close={close}>
        <div role="tablist" aria-label={hindi ? 'सेटिंग्स के विकल्प' : 'Settings categories'} className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-[#e8ebdf] p-1.5">
          {(['theme', 'general'] as const).map(tab => (
            <button key={tab} id={`tab-${tab}`} role="tab" aria-selected={settingsTab === tab} aria-controls={`panel-${tab}`} onClick={() => setSettingsTab(tab)} className={`min-h-11 rounded-xl px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-[#536b4b] ${settingsTab === tab ? 'bg-white text-[#344237] shadow-sm' : 'text-[#54614c]'}`}>
              {tab === 'theme' ? (hindi ? 'रंग और थीम' : 'Look & feel') : (hindi ? 'भाषा और अक्षर' : 'Language & text')}
            </button>
          ))}
        </div>
        {settingsTab === 'theme' ? <section role="tabpanel" id="panel-theme" aria-labelledby="tab-theme">
          <p className="mb-4 text-sm text-[#56634f]">{hindi ? 'जो रंग आँखों को भाए, उसे चुनें।' : 'Choose the colours that feel right for you.'}</p>
          <div className="grid grid-cols-2 gap-3">
            {themes.map(option => (
              <button key={option.id} onClick={() => setThemeId(option.id)} aria-pressed={themeId === option.id} className={`min-h-24 overflow-hidden rounded-2xl border-2 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536b4b] focus-visible:ring-offset-2 ${themeId === option.id ? 'border-[#526b46]' : 'border-[#d3d9cb]'}`} style={{ backgroundColor: option.surface }}>
                <span aria-hidden="true" className="mb-2 flex h-10 items-center justify-center gap-2 rounded-lg" style={{ backgroundColor: option.background }}>
                  {[option.accent, '#e0e8d9', '#e7e7f2'].map((color, index) => <span key={index} className="h-5 w-7 rounded-md" style={{ backgroundColor: color }} />)}
                </span>
                <span className="flex items-center justify-between gap-1 text-sm font-medium text-[#344237]">{hindi ? option.hi : option.en}{themeId === option.id && <Icon name="check" className="h-5 w-5" />}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-4 text-sm text-[#56634f]">{hindi ? `चुनी हुई थीम: ${theme.hi}` : `Current theme: ${theme.en}`}</p>
        </section> : <section role="tabpanel" id="panel-general" aria-labelledby="tab-general">
        <p className="mb-3 font-medium">{hindi ? 'भाषा / Language' : 'Language / भाषा'}</p>
        <div className="mb-7 grid grid-cols-2 gap-3">{[['hi', 'हिन्दी'], ['en', 'English']].map(([value, label]) => <button key={value} onClick={() => setLanguage(value)} aria-pressed={language === value} className={`flex min-h-14 items-center justify-between rounded-2xl border px-5 focus-visible:ring-2 focus-visible:ring-[#536b4b] ${language === value ? 'border-[#6f805f] bg-[#e2e9d9]' : 'border-[#d8ddce]'}`}>{label}{language === value && <Icon name="check" className="h-5 w-5" />}</button>)}</div>
        <button onClick={() => setLarge(!large)} aria-pressed={large} className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-[#eceee4] px-5 focus-visible:ring-2 focus-visible:ring-[#536b4b]"><span>{hindi ? 'बड़े अक्षर' : 'Larger app labels'}</span><span className={`flex h-7 w-12 items-center rounded-full p-1 ${large ? 'justify-end bg-[#526b46]' : 'justify-start bg-[#929987]'}`}><span className="h-5 w-5 rounded-full bg-white" /></span></button>
        </section>}
        <p className="mt-6 text-sm text-[#65705d]">{hindi ? 'आपकी पसंद इस डिवाइस पर सहेजी जाती है।' : 'Your preferences are saved on this device.'}</p>
      </Dialog>}
      {dialog === 'wifi' && <Dialog title={hindi ? 'इंटरनेट की जानकारी' : 'Network information'} close={close}>
        <div className="mb-5 flex items-center gap-4 rounded-2xl bg-[#e3eadc] p-5"><Icon name="wifi" /><div><p className="font-medium">{hindi ? 'कनेक्शन का नमूना' : 'Connection preview'}</p><p className="mt-1 text-sm text-[#58664f]">{hindi ? 'यह लॉन्चर का डेमो है' : 'This is a launcher demonstration'}</p></div></div>
        <p className="text-base leading-relaxed text-[#65705d]">{hindi ? 'असली टीवी पर यहाँ आपके वाई-फ़ाई की जानकारी और नेटवर्क सेटिंग्स दिखेंगी। यह वेब प्रीव्यू आपके टीवी का नेटवर्क नहीं बदल सकता।' : 'On your TV, this area would show Wi-Fi details and network settings. This web preview cannot change your TV’s connection.'}</p>
      </Dialog>}
      {dialog === 'app' && <Dialog title={hindi ? current.name : current.en} close={close}>
        <div className="flex flex-col items-center rounded-2xl p-8" style={{ backgroundColor: current.color, color: current.ink }}><AppLogo index={selected} /><p className="mt-5 font-medium">{hindi ? current.description : current.english}</p></div>
        <p className="mt-6 text-sm leading-relaxed text-[#65705d]">{hindi ? 'यह एक प्रीव्यू है। असली टीवी पर यहाँ ऐप खुलेगा। इस डेमो में वीडियो नहीं चलाए जाते।' : 'This is a preview. On a real TV, your app would open here. This demo does not play videos.'}</p>
        <button onClick={close} className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#4f6546] px-5 text-white focus-visible:ring-2 focus-visible:ring-[#536b4b] focus-visible:ring-offset-2"><Icon name="home" className="h-5 w-5" />{hindi ? 'होम पर वापस जाएँ' : 'Back to home'}</button>
      </Dialog>}
    </main>
  );
}
