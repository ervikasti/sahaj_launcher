import { useEffect, useRef, useState } from 'react';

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
  { name: 'लाइव टीवी', en: 'Live TV', description: 'आपके पसंदीदा चैनल, एक जगह', english: 'Your favourite channels, all together', color: '#e0e8d9', ink: '#496145' },
  { name: 'जियोहॉटस्टार', en: 'JioHotstar', description: 'खेल, फ़िल्में और बहुत कुछ', english: 'Sports, movies, and a little more', color: '#e7e7f2', ink: '#474a7b' },
  { name: 'संगीत', en: 'Music', description: 'हर पल के लिए एक धुन', english: 'A melody for every moment', color: '#f1e5d6', ink: '#87613e' },
];

function AppLogo({ index }: { index: number }) {
  if (index === 0) return <svg viewBox="0 0 100 70" className="h-14 w-20 shrink-0" aria-hidden="true"><rect x="4" y="5" width="92" height="60" rx="19" fill="#d54b3f" /><path d="m42 22 25 13-25 14Z" fill="#fffaf3" /></svg>;
  if (index === 1) return <span aria-hidden="true" className="font-sans text-[76px] font-black leading-none tracking-[-9px] text-[#bd2636]">N</span>;
  if (index === 2) return <svg viewBox="0 0 90 80" className="h-20 w-24 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="m31 6 14 14L60 6" /><rect x="9" y="22" width="72" height="48" rx="12" /><path d="m38 35 19 11-19 11Z" fill="currentColor" stroke="none" /><path d="M33 77h24" /></svg>;
  if (index === 3) return <div aria-hidden="true" className="flex flex-col items-center text-[#424774]"><span className="text-[44px] leading-none">✦</span><span className="mt-1 text-xl font-bold tracking-tight">JioHotstar</span></div>;
  return <svg viewBox="0 0 80 80" className="h-19 w-19 shrink-0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true"><path d="M30 54V20l31-7v34M30 30l31-7" /><ellipse cx="21" cy="56" rx="9" ry="7" fill="currentColor" /><ellipse cx="52" cy="49" rx="9" ry="7" fill="currentColor" /></svg>;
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
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[32px] bg-[#faf8f2] p-7 shadow-2xl md:p-10">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h2 id="dialog-title" className="text-2xl font-semibold">{title}</h2>
        <button onClick={close} aria-label="Close dialog" className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#eaece2] focus-visible:ring-2 focus-visible:ring-[#536b4b]"><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </div>;
}

export default function App() {
  const [selected, setSelected] = useState(2);
  const [now, setNow] = useState(new Date());
  const [dialog, setDialog] = useState<'settings' | 'wifi' | 'app' | null>(null);
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('sahaj-language') || 'hi'; } catch { return 'hi'; } });
  const [large, setLarge] = useState(() => { try { return localStorage.getItem('sahaj-large') === 'true'; } catch { return false; } });
  const [channel, setChannel] = useState('डीडी नेशनल');
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const settings = useRef<HTMLButtonElement>(null);
  const hindi = language === 'hi';
  useEffect(() => { tiles.current[2]?.focus({ preventScroll: true }); }, []);
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => { try { localStorage.setItem('sahaj-language', language); localStorage.setItem('sahaj-large', String(large)); } catch { /* Preferences remain available for this session. */ } }, [language, large]);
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
    <main lang={hindi ? 'hi' : 'en'} className={`relative flex min-h-screen flex-col overflow-x-hidden bg-[#f7f6ef] text-[#344237] selection:bg-[#dce5d4] ${large ? 'text-lg' : 'text-base'}`} style={{ fontFamily: "'DM Sans', 'Noto Sans Devanagari', sans-serif" }}>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#e7ebd9]/45 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-12 h-[540px] w-[540px] rounded-full bg-[#ebe6d9]/45 blur-[110px]" />
      <header className="relative z-10 flex items-start justify-between px-6 pt-8 md:px-12 md:pt-11 lg:px-16">
        <button onClick={() => setDialog('wifi')} className="flex min-h-14 items-center gap-3 rounded-2xl px-3 text-left transition-colors hover:bg-[#e9eddf] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536b4b]" aria-label={hindi ? 'इंटरनेट की जानकारी' : 'Network information'}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7ecdf] text-[#4f6848]"><Icon name="wifi" className="h-6 w-6" /></span>
          <span className="hidden sm:block"><span className="block font-medium">{hindi ? 'इंटरनेट से जुड़े हैं' : 'Internet connected'}</span><span className="mt-1 flex items-center gap-1.5 text-xs text-[#5a6856]"><span className="h-1.5 w-1.5 rounded-full bg-[#5b774d]" />{hindi ? 'सब ठीक है' : 'All looking good'}</span></span>
        </button>
        <div className="absolute left-1/2 top-11 hidden -translate-x-1/2 items-center gap-2 text-sm text-[#6b705f] md:flex"><span className="h-1 w-1 rounded-full bg-[#7f8c70]" />{hindi ? 'थोड़ा ठहरें। अपना समय लें।' : 'Slow down. Make yourself at home.'}</div>
        <button ref={settings} onClick={() => setDialog('settings')} className="flex min-h-14 items-center gap-3 rounded-full border border-[#dce0d2] px-5 transition-colors hover:bg-[#e6ebdd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#536b4b]"><Icon name="settings" className="h-5 w-5" /><span className="text-sm font-medium">{hindi ? 'सेटिंग्स' : 'Settings'}</span></button>
      </header>

      <section className="relative mx-auto mt-9 text-center md:mt-10" aria-label={hindi ? 'दिन और समय' : 'Date and time'}>
        <div className="mb-2 flex items-center justify-center gap-2 text-[#777050]"><Icon name="sun" className="h-5 w-5" /><span className="text-sm">{hindi ? 'आपका अपना घर' : 'Your own little home'}</span></div>
        <div className="flex items-baseline justify-center gap-4"><span className="text-[76px] font-light leading-[1.15] tracking-[-5px] md:text-[104px]">{time}</span><span className="text-xl font-normal text-[#64705c]">{hindi ? period : hour >= 12 ? 'PM' : 'AM'}</span></div>
        <p className="mt-3 text-base text-[#626b5c]">{date}</p>
      </section>

      <section className="relative z-10 mx-auto mt-12 w-full max-w-[1440px] px-6 md:mt-14 md:px-12 lg:px-16" aria-label={hindi ? 'आपके ऐप्स' : 'Your apps'}>
        <div className="text-center" aria-live="polite">
          <h1 className={`${large ? 'text-4xl' : 'text-3xl'} font-medium leading-relaxed`}>{hindi ? current.name : current.en}</h1>
          <p className="mt-1 text-sm text-[#69715f]">{hindi ? current.description : current.english}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-5 lg:gap-7" role="group" aria-label={hindi ? 'आपके ऐप्स' : 'Your apps'}>
          {apps.map((app, index) => (
            <button key={app.en} ref={el => { tiles.current[index] = el; }} onFocus={() => setSelected(index)} onClick={() => { setSelected(index); setDialog('app'); }} aria-label={`${hindi ? app.name : app.en} — ${hindi ? 'खोलें' : 'Open'}`} aria-pressed={selected === index} style={{ backgroundColor: app.color, color: app.ink }} className={`relative flex min-h-44 min-w-0 flex-col items-center justify-center gap-6 rounded-[25px] border transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#879873] motion-reduce:transition-none md:min-h-48 lg:min-h-52 ${selected === index ? 'z-10 -translate-y-1 border-[#748767] shadow-[0_16px_36px_-12px_#5c71415c] ring-[4px] ring-[#f7f6ef] outline-2 outline-offset-[5px] outline-[#879873] md:scale-x-105 md:scale-y-110' : 'border-transparent hover:-translate-y-1 hover:shadow-md'}`}>
              <AppLogo index={index} />
              <span className={`${large ? 'text-xl' : 'text-base'} font-medium`}>{hindi ? app.name : app.en}</span>
              {selected === index && <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#4f6546] text-white"><Icon name="check" className="h-4 w-4" /></span>}
              {selected === index && <span className="absolute -bottom-10 left-1/2 hidden -translate-x-1/2 text-[#586d49] md:block"><Icon name="up" className="h-6 w-6" /></span>}
            </button>
          ))}
        </div>
        <div className="mt-14 flex items-center justify-center gap-3 text-sm text-[#67705e]">
          <span className="h-px w-8 bg-[#d4d9c9]" /><span>{hindi ? 'देखने के लिए OK दबाएँ' : 'Press OK to start watching'}</span><span className="h-px w-8 bg-[#d4d9c9]" />
        </div>
      </section>

      <footer className="relative mt-auto flex flex-wrap items-center justify-between gap-5 px-7 pb-7 pt-14 text-[#65705d] md:px-14 lg:px-18">
        <div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e4e9db]"><Icon name="home" className="h-4 w-4" /></span><span className="text-lg font-medium tracking-wide text-[#4a5e43]">{hindi ? 'सहज' : 'sahaj'}<span className="ml-3 border-l border-[#d5dacb] pl-3 text-xs font-normal tracking-normal text-[#6b725f]">{hindi ? 'सबके लिए, सरल।' : 'Simply, for everyone.'}</span></span></div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <span className="flex items-center gap-2"><span className="flex"><Icon name="left" className="h-6 w-6 rounded-md border border-[#d4d9cb] bg-[#eeeee5] p-1" /><Icon name="right" className="ml-1 h-6 w-6 rounded-md border border-[#d4d9cb] bg-[#eeeee5] p-1" /></span>{hindi ? 'ऐप चुनें' : 'Choose an app'}</span>
          <span className="flex items-center gap-2"><kbd className="rounded-md border border-[#d4d9cb] bg-[#eeeee5] px-1.5 py-1 text-xs">OK</kbd>{hindi ? 'खोलें' : 'Open'}</span>
          <span className="hidden items-center gap-2 sm:flex"><kbd className="rounded-md border border-[#d4d9cb] bg-[#eeeee5] px-1.5 py-1 text-xs">esc</kbd>{hindi ? 'वापस जाएँ' : 'Go back'}</span>
        </div>
      </footer>

      {dialog === 'settings' && <Dialog title={hindi ? 'अपने हिसाब से बनाएँ' : 'Make yourself at home'} close={close}>
        <p className="mb-7 text-sm text-[#65705d]">{hindi ? 'छोटे बदलाव, और भी आसान अनुभव।' : 'Small changes for a simpler experience.'}</p>
        <p className="mb-3 font-medium">{hindi ? 'भाषा / Language' : 'Language / भाषा'}</p>
        <div className="mb-7 grid grid-cols-2 gap-3">{[['hi', 'हिन्दी'], ['en', 'English']].map(([value, label]) => <button key={value} onClick={() => setLanguage(value)} aria-pressed={language === value} className={`flex min-h-14 items-center justify-between rounded-2xl border px-5 focus-visible:ring-2 focus-visible:ring-[#536b4b] ${language === value ? 'border-[#6f805f] bg-[#e2e9d9]' : 'border-[#d8ddce]'}`}>{label}{language === value && <Icon name="check" className="h-5 w-5" />}</button>)}</div>
        <button onClick={() => setLarge(!large)} aria-pressed={large} className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-[#eceee4] px-5 focus-visible:ring-2 focus-visible:ring-[#536b4b]"><span>{hindi ? 'बड़े अक्षर' : 'Larger app labels'}</span><span className={`flex h-7 w-12 items-center rounded-full p-1 ${large ? 'justify-end bg-[#526b46]' : 'justify-start bg-[#929987]'}`}><span className="h-5 w-5 rounded-full bg-white" /></span></button>
        <p className="mt-6 text-sm text-[#65705d]">{hindi ? 'आपकी पसंद इस डिवाइस पर सहेजी जाती है।' : 'Your preferences are saved on this device.'}</p>
      </Dialog>}
      {dialog === 'wifi' && <Dialog title={hindi ? 'इंटरनेट की जानकारी' : 'Network information'} close={close}>
        <div className="mb-5 flex items-center gap-4 rounded-2xl bg-[#e3eadc] p-5"><Icon name="wifi" /><div><p className="font-medium">{hindi ? 'कनेक्शन का नमूना' : 'Connection preview'}</p><p className="mt-1 text-sm text-[#58664f]">{hindi ? 'यह लॉन्चर का डेमो है' : 'This is a launcher demonstration'}</p></div></div>
        <p className="text-base leading-relaxed text-[#65705d]">{hindi ? 'असली टीवी पर यहाँ आपके वाई-फ़ाई की जानकारी और नेटवर्क सेटिंग्स दिखेंगी। यह वेब प्रीव्यू आपके टीवी का नेटवर्क नहीं बदल सकता।' : 'On your TV, this area would show Wi-Fi details and network settings. This web preview cannot change your TV’s connection.'}</p>
      </Dialog>}
      {dialog === 'app' && <Dialog title={hindi ? current.name : current.en} close={close}>
        <div className="flex flex-col items-center rounded-2xl p-8" style={{ backgroundColor: current.color, color: current.ink }}><AppLogo index={selected} /><p className="mt-5 font-medium">{hindi ? current.description : current.english}</p></div>
        {selected === 2 && <div className="mt-6"><p className="mb-3 font-medium">{hindi ? 'चैनल चुनें' : 'Choose a channel'}</p><div className="grid grid-cols-2 gap-3">{['डीडी नेशनल', 'डीडी न्यूज़', 'डीडी भारती', 'डीडी किसान'].map(item => <button key={item} onClick={() => setChannel(item)} aria-pressed={channel === item} className={`min-h-12 rounded-xl border px-3 focus-visible:ring-2 focus-visible:ring-[#536b4b] ${channel === item ? 'border-[#6f805f] bg-[#e2e9d9]' : 'border-[#d8ddce]'}`}>{item}</button>)}</div><p aria-live="polite" className="mt-4 text-sm text-[#58664f]">{hindi ? `चुना गया चैनल: ${channel}` : `Selected channel: ${channel}`}</p></div>}
        <p className="mt-6 text-sm leading-relaxed text-[#65705d]">{hindi ? 'यह एक प्रीव्यू है। असली टीवी पर यहाँ ऐप खुलेगा। वीडियो या लाइव चैनल इस डेमो में नहीं चलाए जाते।' : 'This is a preview. On a real TV, your app would open here. Videos and live channels are not streamed in this demo.'}</p>
        <button onClick={close} className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#4f6546] px-5 text-white focus-visible:ring-2 focus-visible:ring-[#536b4b] focus-visible:ring-offset-2"><Icon name="home" className="h-5 w-5" />{hindi ? 'होम पर वापस जाएँ' : 'Back to home'}</button>
      </Dialog>}
    </main>
  );
}
