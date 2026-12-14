import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || "xljnjqkp";

/* ---------- Links ---------- */
const YT = "https://www.youtube.com/@gabbytoonzofficial";
const SHOWREEL_URL = YT; // swap for a specific showreel video link anytime
const PHOTO = "/gabby.jpg"; // hero portrait (public/gabby.jpg)
const AVATAR = "/avatar.jpg"; // small round logo (public/avatar.jpg)

// Opens the channel's own search for the title, so every card lands on the right video.
// To point a card at one exact video, replace its url with https://youtu.be/VIDEO_ID
const yt = (title) => `${YT}/search?query=${encodeURIComponent(title)}`;

// Pulls the video ID out of a YouTube link so thumbnails come from the url automatically.
const ytId = (u) => u?.match(/(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/)?.[1] || null;

const SOCIALS = [
  { id: "tiktok", name: "TikTok", handle: "@gabbytoonz_1", stat: "60.6K+ Followers", cta: "Follow for daily toon shorts", url: "https://www.tiktok.com/@gabbytoonz_1", color: "#EF4444" },
  { id: "youtube", name: "YouTube", handle: "@gabbytoonzofficial", stat: "780+ Subscribers", cta: "Subscribe for full animated episodes", url: YT, color: "#F59E0B" },
  { id: "instagram", name: "Instagram", handle: "@gabbytoonz_", stat: "13.8K+ Followers", cta: "Behind-the-scenes & artwork", url: "https://www.instagram.com/gabbytoonz_", color: "#8B5CF6" },
  { id: "facebook", name: "Facebook", handle: "Gabby Toonz", stat: "Digital Creator", cta: "Catch updates and drops", url: "https://web.facebook.com/profile.php?id=100087523537724", color: "#6366F1" },
  { id: "pinterest", name: "Pinterest", handle: "@Gabbyart", stat: null, cta: "Art boards & toon inspiration", url: "https://www.pinterest.com/Gabbyart/", color: "#E60023" },
];

const WORK = [
  { title: "Guess Who", tag: "Short Series", views: "2.3K Views", cat: "Series", hue: 265, url: "https://www.youtube.com/shorts/AnJrP5XRy78" },
  { title: "When You Skip a Prayer", tag: "Comedy Short", views: "2.3K Views", cat: "Shorts", hue: 35, url: "https://www.youtube.com/shorts/njYFVdf0Dbc" },
  { title: "POV: If actors were smart in movies", tag: "Relatable Toon", views: "16K Views", cat: "Shorts", hue: 5, url: "https://www.youtube.com/shorts/mrtEz870GTs" },
  { title: "Jesus is King", tag: "Toon Comedy", views: "1.5k Views", cat: "Shorts", hue: 320, url: "https://www.youtube.com/shorts/TIXwqkKqmy8" },
  { title: "Ronaldo For No Reason", tag: "Sports Toon", views: "1.2K Views", cat: "Shorts", hue: 150, url: "https://www.youtube.com/shorts/WE3UT4hBFCs" },
  { title: "Custom Character Commission", tag: "Commission", views: "Client work", cat: "Commissions", hue: 45, url: null }, // no video: opens the booking form
];
const FILTERS = ["All", "Shorts", "Series", "Commissions"];

const font = `@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@500;700;800&display=swap');
.f-display{font-family:'Lilita One','Arial Rounded MT Bold',system-ui,sans-serif;letter-spacing:.01em}
body{font-family:'Nunito',system-ui,sans-serif}
.pop{box-shadow:5px 5px 0 0 var(--c,#8B5CF6)}
.shine{background:linear-gradient(100deg,var(--s1),var(--s2),var(--s3),var(--s1));background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:300% 0}}
@media (prefers-reduced-motion:reduce){.shine{animation:none}}`;

const Icon = ({ d, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={d} /></svg>
);
const PLAY = "M8 5v14l11-7z";
const STAR = "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6z";

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("gt-theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button onClick={onToggle} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title={isDark ? "Light mode" : "Dark mode"}
      className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink/30 text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}

function Avatar({ size = 40 }) {
  return (
    <img src={AVATAR} alt="Gabby Toonz" width={size} height={size}
      className="rounded-full border-2 border-ink object-cover" style={{ width: size, height: size }} />
  );
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Navbar({ theme, onToggleTheme }) {
  const links = [["Home", "home"], ["Reel", "reel"], ["Portfolio", "work"], ["Socials", "socials"], ["Book Commission", "book"]];
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-paper/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button onClick={() => go("home")} className="flex items-center gap-2" aria-label="Gabby Toonz home">
          <motion.span whileHover={{ rotate: [0, -12, 12, 0] }}><Avatar /></motion.span>
          <span className="f-display text-xl text-accent [text-shadow:2px_2px_0_#8B5CF6,4px_4px_0_#EF4444]">GABBY TOONZ</span>
        </button>
        <ul className="ml-6 hidden gap-6 text-sm font-bold text-ink/80 lg:flex">
          {links.map(([l, id]) => (
            <li key={id}><button onClick={() => go(id)} className="rounded px-1 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">{l}</button></li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          {SOCIALS.slice(0, 3).map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}
              className="hidden h-9 w-9 items-center justify-center rounded-full border-2 border-ink/20 text-xs font-extrabold text-ink hover:border-accent sm:flex">{s.name.slice(0, 2)}</a>
          ))}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} onClick={() => go("book")}
            className="rounded-full border-2 border-ink bg-red-500 px-5 py-2 text-sm font-extrabold text-white pop" style={{ "--c": "#F59E0B" }}>Book Me</motion.button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-14 lg:grid-cols-2">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="relative">
        <p className="mb-3 inline-block rounded-full border-2 border-accent px-3 py-1 text-sm font-extrabold text-accent">Commissions are open</p>
        <h1 className="f-display shine text-6xl leading-none sm:text-7xl xl:text-8xl">GABBY TOONZ</h1>
        <p className="mt-3 text-xl font-extrabold text-ink">Bringing Stories to Life with Playful 2D/3D Toon Animation</p>
        <p className="mt-3 max-w-xl text-ink/70">2D/3D Animator & Content Creator crafting viral animated stories, flyers, relatable toon shorts, and custom commissions.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
          {SOCIALS.filter((s) => s.stat).map((s) => (
            <li key={s.id} className="rounded-2xl border-2 bg-ink/5 p-3" style={{ borderColor: s.color }}>
              <p className="f-display text-lg text-ink">{s.stat}</p>
              <p className="text-xs font-bold text-ink/60">{s.name} · {s.handle}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} href={SHOWREEL_URL} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 rounded-full border-2 border-ink bg-violet-500 px-6 py-3 font-extrabold text-white pop" style={{ "--c": "#F59E0B" }}>
            <Icon d={PLAY} /> Watch Showreel</motion.a>
          <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => go("book")}
            className="rounded-full border-2 border-accent px-6 py-3 font-extrabold text-accent hover:bg-accent/10">Request Custom Animation</motion.button>
        </div>
      </div>

      <div id="reel" className="relative mx-auto w-full max-w-lg scroll-mt-24">
        <motion.div animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-ink bg-paper2 pop" style={{ "--c": "#EF4444" }}>
          <img src={PHOTO} alt="Portrait of Gabby Toonz" className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
          <div className="absolute inset-x-0 top-0 flex items-center gap-2 border-b-2 border-white/20 bg-black/50 px-4 py-2 text-xs font-extrabold text-white/90">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> REEL 2026 · Gabby Toonz
          </div>
          <motion.span animate={reduce ? {} : { rotate: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute left-4 bottom-20 text-5xl" aria-hidden="true">🎬</motion.span>
          <motion.span animate={reduce ? {} : { scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute right-6 top-16 text-amber-400" aria-hidden="true"><Icon d={STAR} className="w-10 h-10" /></motion.span>
          <a href={SHOWREEL_URL} target="_blank" rel="noreferrer" aria-label="Watch showreel on YouTube"
            className="absolute bottom-5 right-5 grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-red-500 text-white shadow-xl transition hover:scale-110"><Icon d={PLAY} className="w-8 h-8" /></a>
          <span className="absolute left-5 top-14 rounded-2xl rounded-bl-none border-2 border-white bg-white px-3 py-1 text-sm font-extrabold text-black">Yo! 👋</span>
        </motion.div>
      </div>
    </section>
  );
}

function Thumb({ id, short }) {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const [failed, setFailed] = useState(false);
  if (failed) return null; // falls back to the colored gradient behind it
  const onError = () => (src.includes("maxresdefault") ? setSrc(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`) : setFailed(true));
  return short ? (
    <>
      {/* blurred, zoomed copy fills the wide card; the sharp vertical frame sits on top */}
      <img src={src} alt="" aria-hidden="true" onError={onError} className="absolute inset-0 h-full w-full scale-[3.2] object-cover opacity-80 blur-2xl" />
      <div className="absolute inset-0 bg-black/30" />
      <img src={src} alt="" loading="lazy" onError={onError} className="absolute left-1/2 top-0 h-full max-w-none -translate-x-1/2" />
    </>
  ) : (
    <img src={src} alt="" loading="lazy" onError={onError} className="absolute inset-0 h-full w-full object-cover" />
  );
}

function WorkCard({ w }) {
  const id = ytId(w.url);
  const inner = (
    <>
      <div className="relative aspect-video overflow-hidden rounded-3xl border-4 border-ink pop transition group-hover:-translate-y-1" style={{ "--c": `hsl(${w.hue} 90% 60%)`, background: `linear-gradient(135deg,hsl(${w.hue} 70% 35%),#11131E)` }}>
        {id && <Thumb id={id} short={/\/shorts\//.test(w.url)} />}
        <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100" style={{ background: "repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 8px,transparent 8px 16px)" }} />
        <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-white text-black transition group-hover:scale-125 group-hover:bg-amber-400"><Icon d={PLAY} className="w-7 h-7" /></span></span>
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-extrabold text-white">{w.views}</span>
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-ink">{w.title}</h3>
      <p className="text-sm font-bold text-accent">{w.tag}</p>
      <p className="mt-1 text-xs font-extrabold text-ink/60 group-hover:text-accent">{w.url ? "Watch on YouTube ↗" : "Request one like this ↓"}</p>
    </>
  );
  return w.url ? (
    <a href={w.url} target="_blank" rel="noreferrer" aria-label={`Watch ${w.title} on YouTube`} className="group block w-full text-left">{inner}</a>
  ) : (
    <button onClick={() => go("book")} className="group block w-full text-left">{inner}</button>
  );
}

function Showreel() {
  const [filter, setFilter] = useState("All");
  const items = WORK.filter((w) => filter === "All" || w.cat === filter);
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-ink sm:text-5xl">Featured work</h2>
      <div role="tablist" aria-label="Filter work" className="mt-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition ${filter === f ? "border-amber-400 bg-amber-400 text-black" : "border-ink/20 text-ink/80 hover:border-ink"}`}>{f}</button>
        ))}
      </div>
      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((w) => (
            <motion.li key={w.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <WorkCard w={w} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}

function Socials() {
  return (
    <section id="socials" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-ink sm:text-5xl">Find Gabby everywhere</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {SOCIALS.map((s) => (
          <li key={s.id}>
            <motion.a whileHover={{ y: -6, rotate: -1 }} href={s.url} target="_blank" rel="noreferrer"
              className="block h-full rounded-3xl border-4 border-ink bg-ink/5 p-5 backdrop-blur pop" style={{ "--c": s.color }}>
              <p className="f-display text-2xl text-ink">{s.name}</p>
              <p className="break-words font-bold" style={{ color: `color-mix(in oklab, ${s.color}, var(--ink) var(--handle-mix))` }}>{s.handle}</p>
              <p className="mt-3 text-sm text-ink/70">{s.cta}</p>
            </motion.a>
          </li>
        ))}
        <li className="sm:col-span-2 lg:col-span-5">
          <a href="https://wa.me/@gabbytoonz_" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl border-4 border-ink bg-emerald-500 px-6 py-4 font-extrabold text-black pop" style={{ "--c": "#F59E0B" }}>
            <span>WhatsApp Direct: open for commissions</span><span aria-hidden="true">💬</span></a>
        </li>
      </ul>
    </section>
  );
}

const input = "mt-1 w-full rounded-xl border-2 border-ink/20 bg-paper px-4 py-3 text-ink placeholder-ink/40 focus:border-accent focus:outline-none disabled:opacity-50";

function Booking() {
  const [state, handleSubmit] = useForm(FORM_ID);
  if (state.succeeded)
    return (
      <section id="book" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16">
        <motion.div initial={{ scale: 0.8, rotate: -3 }} animate={{ scale: 1, rotate: 0 }} className="rounded-3xl border-4 border-ink bg-violet-600 p-10 text-center pop" style={{ "--c": "#F59E0B" }} role="status">
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-6xl" aria-hidden="true">🎉</motion.div>
          <h2 className="f-display mt-3 text-4xl text-white">Thanks, Gabby received your request!</h2>
          <p className="mt-2 font-bold text-white/90">Check your inbox soon.</p>
        </motion.div>
      </section>
    );
  return (
    <section id="book" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-ink sm:text-5xl">Ready to Bring Your Idea to Life? Book a Custom Animation</h2>
      <p className="mt-2 font-bold text-accent">Commissions are OPEN! Let’s animate your story, commercial, meme, or character.</p>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-5 rounded-3xl border-4 border-ink bg-ink/5 p-6 backdrop-blur pop sm:grid-cols-2" style={{ "--c": "#8B5CF6" }}>
        <label className="font-extrabold text-ink">Full name
          <input name="name" required autoComplete="name" className={input} disabled={state.submitting} /></label>
        <label className="font-extrabold text-ink">Email address
          <input name="email" type="email" required autoComplete="email" className={input} disabled={state.submitting} />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-sm text-red-500" /></label>
        <label className="font-extrabold text-ink">Project type
          <select name="project_type" className={input} disabled={state.submitting} defaultValue="3D Animated Short">
            {["3D Animated Short", "Character Design/Rigging", "Commercial Animation", "Social Media Toon/Reel", "Other"].map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="font-extrabold text-ink">Estimated budget
          <select name="budget" className={input} disabled={state.submitting} defaultValue="Not sure yet">
            {["Under $100", "$100 – $300", "$300 – $750", "$750+", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="font-extrabold text-ink sm:col-span-2">Storyboard / project details
          <textarea name="details" required rows={5} placeholder="Tell Gabby the story, characters, length and deadline." className={input} disabled={state.submitting} />
          <ValidationError prefix="Details" field="details" errors={state.errors} className="text-sm text-red-500" /></label>
        <label className="font-extrabold text-ink sm:col-span-2">Reference link (storyboard, Drive, YouTube)
          <input name="reference_url" type="url" placeholder="https://" className={input} disabled={state.submitting} /></label>
        <ValidationError errors={state.errors} className="text-sm text-red-500 sm:col-span-2" />
        <div className="sm:col-span-2">
          <button type="submit" disabled={state.submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-red-500 px-6 py-3 text-lg font-extrabold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60">
            {state.submitting && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />}
            {state.submitting ? "Sending..." : "Send my request"}</button>
          <p className="mt-3 text-center text-xs font-bold text-ink/60">Powered by Formspree</p>
        </div>
      </form>
    </section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="min-h-screen bg-gradient-to-b from-paper to-paper2 text-ink">
      <style>{font}</style>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Showreel />
        <Socials />
        <Booking />
      </main>
      <footer className="border-t-2 border-ink/10 px-4 py-8 text-center text-sm font-bold text-ink/60">
        <p>© 2026 Gabby Toonz. All rights animated.</p>
        <p className="mt-2 flex flex-wrap justify-center gap-4">
          {SOCIALS.map((s) => <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="hover:text-accent">{s.name}</a>)}
          <a href="mailto:hello@gabbytoonz.com" className="hover:text-accent">Contact</a>
          <button onClick={() => go("book")} className="hover:text-accent">Commission terms</button>
        </p>
      </footer>
    </div>
  );
}
