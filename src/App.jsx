import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || "xljnjqkp";

const SOCIALS = [
  { id: "tiktok", name: "TikTok", handle: "@gabbytoonz_1", stat: "60.6K+ Followers", cta: "Follow for daily toon shorts", url: "https://www.tiktok.com/@gabbytoonz_1", color: "#EF4444" },
  { id: "youtube", name: "YouTube", handle: "@gabbytoonzofficial", stat: "780+ Subscribers", cta: "Subscribe for full animated episodes", url: "https://www.youtube.com/@gabbytoonzofficial", color: "#F59E0B" },
  { id: "instagram", name: "Instagram", handle: "@gabbytoonz_", stat: "13.8K+ Followers", cta: "Behind-the-scenes & artwork", url: "https://www.instagram.com/gabbytoonz_", color: "#8B5CF6" },
  { id: "facebook", name: "Facebook", handle: "Gabby Toonz", stat: "Digital Creator", cta: "Catch updates and drops", url: "https://www.facebook.com/Gabby Toonz", color: "#6366F1" },
];

const WORK = [
  { title: "Guess Who", tag: "Short Series", views: "2.3K Views", cat: "Series", hue: 265 },
  { title: "When You Skip a Prayer", tag: "Comedy Short", views: "2.3K Views", cat: "Shorts", hue: 35 },
  { title: "My Cousin After Begging to Stay the Night", tag: "Relatable Toon", views: "16K Views", cat: "Shorts", hue: 5 },
  { title: "Him vs Her After an Argument", tag: "Toon Comedy", views: "800+ Views", cat: "Shorts", hue: 320 },
  { title: "Ronaldo For No Reason", tag: "Sports Toon", views: "87K Views", cat: "Shorts", hue: 150 },
  { title: "Custom Character Commission", tag: "Commission", views: "Client work", cat: "Commissions", hue: 45 },
];
const FILTERS = ["All", "Shorts", "Series", "Commissions"];

const font = `@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@500;700;800&display=swap');
.f-display{font-family:'Lilita One','Arial Rounded MT Bold',system-ui,sans-serif;letter-spacing:.01em}
body{font-family:'Nunito',system-ui,sans-serif}
.pop{box-shadow:5px 5px 0 0 var(--c,#8B5CF6)}
.shine{background:linear-gradient(100deg,#F59E0B,#EF4444,#8B5CF6,#F59E0B);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:300% 0}}
@media (prefers-reduced-motion:reduce){.shine{animation:none}}`;

const Icon = ({ d, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={d} /></svg>
);
const PLAY = "M8 5v14l11-7z";
const STAR = "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6z";

function Avatar({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Gabby Toonz character">
      <circle cx="32" cy="32" r="30" fill="#8B5CF6" stroke="#fff" strokeWidth="3" />
      <path d="M16 26c0-12 8-16 16-16s16 4 16 16c-6-4-26-4-32 0z" fill="#1b1230" />
      <circle cx="32" cy="36" r="14" fill="#8d5a3b" />
      <path d="M16 28c4-3 28-3 32 0v-3c-4-9-28-9-32 0z" fill="#1b1230" />
      <circle cx="26" cy="35" r="2.2" fill="#fff" /><circle cx="38" cy="35" r="2.2" fill="#fff" />
      <circle cx="26.5" cy="35.4" r="1" fill="#111" /><circle cx="38.5" cy="35.4" r="1" fill="#111" />
      <path d="M25 42q7 6 14 0" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M22 52q10 7 20 0" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Navbar() {
  const links = [["Home", "home"], ["Reel", "reel"], ["Portfolio", "work"], ["Socials", "socials"], ["Book Commission", "book"]];
  return (
    <header className="sticky top-0 z-40 border-b-2 border-white/10 bg-[#0A0B10]/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button onClick={() => go("home")} className="flex items-center gap-2" aria-label="Gabby Toonz home">
          <motion.span whileHover={{ rotate: [0, -12, 12, 0] }}><Avatar /></motion.span>
          <span className="f-display text-xl text-amber-400 [text-shadow:2px_2px_0_#8B5CF6,4px_4px_0_#EF4444]">GABBY TOONZ</span>
        </button>
        <ul className="ml-6 hidden gap-6 text-sm font-bold text-white/80 lg:flex">
          {links.map(([l, id]) => (
            <li key={id}><button onClick={() => go(id)} className="rounded px-1 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">{l}</button></li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          {SOCIALS.slice(0, 3).map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}
               className="hidden h-9 w-9 items-center justify-center rounded-full border-2 border-white/20 text-xs font-extrabold text-white hover:border-amber-400 sm:flex">{s.name.slice(0, 2)}</a>
          ))}
          <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} onClick={() => go("book")}
            className="rounded-full border-2 border-white bg-red-500 px-5 py-2 text-sm font-extrabold text-white pop" style={{ "--c": "#F59E0B" }}>Book Me</motion.button>
        </div>
      </nav>
    </header>
  );
}

function Hero({ onPlay }) {
  const reduce = useReducedMotion();
  return (
    <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-14 lg:grid-cols-2">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="relative">
        <p className="mb-3 inline-block rounded-full border-2 border-amber-400 px-3 py-1 text-sm font-extrabold text-amber-400">Commissions are open</p>
        <h1 className="f-display shine text-6xl leading-none sm:text-7xl xl:text-8xl">GABBY TOONZ</h1>
        <p className="mt-3 text-xl font-extrabold text-white">Bringing Stories to Life with Playful 3D Toon Animation</p>
        <p className="mt-3 max-w-xl text-white/70">3D Animator & Content Creator crafting viral animated stories, relatable toon shorts, and custom commissions.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
          {SOCIALS.map((s) => (
            <li key={s.id} className="rounded-2xl border-2 bg-white/5 p-3" style={{ borderColor: s.color }}>
              <p className="f-display text-lg text-white">{s.stat}</p>
              <p className="text-xs font-bold text-white/60">{s.name} · {s.handle}</p>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => onPlay(WORK[4])}
            className="flex items-center gap-2 rounded-full border-2 border-white bg-violet-500 px-6 py-3 font-extrabold text-white pop" style={{ "--c": "#F59E0B" }}>
            <Icon d={PLAY} /> Watch Showreel</motion.button>
          <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => go("book")}
            className="rounded-full border-2 border-amber-400 px-6 py-3 font-extrabold text-amber-400 hover:bg-amber-400/10">Request Custom Animation</motion.button>
        </div>
      </div>

      <div id="reel" className="relative mx-auto w-full max-w-lg scroll-mt-24">
        <motion.div animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-[#1b1240] to-[#11131E] pop" style={{ "--c": "#EF4444" }}>
          <div className="absolute inset-x-0 top-0 flex items-center gap-2 border-b-2 border-white/20 bg-black/40 px-4 py-2 text-xs font-extrabold text-white/70">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> REEL 2026 · Signature character
          </div>
          <motion.div animate={reduce ? {} : { rotate: [0, 3, -3, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute inset-0 grid place-items-center pt-8">
            <Avatar size={260} />
          </motion.div>
          <motion.span animate={reduce ? {} : { rotate: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 2.5 }} className="absolute left-4 bottom-20 text-5xl" aria-hidden="true">🎬</motion.span>
          <motion.span animate={reduce ? {} : { scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute right-6 top-16 text-amber-400" aria-hidden="true"><Icon d={STAR} className="w-10 h-10" /></motion.span>
          <button onClick={() => onPlay(WORK[4])} aria-label="Play showreel"
            className="absolute bottom-5 right-5 grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-red-500 text-white shadow-xl hover:scale-110 transition"><Icon d={PLAY} className="w-8 h-8" /></button>
          <span className="absolute left-5 top-14 rounded-2xl rounded-bl-none border-2 border-white bg-white px-3 py-1 text-sm font-extrabold text-black">Yo! 👋</span>
        </motion.div>
      </div>
    </section>
  );
}

function Showreel({ onPlay }) {
  const [filter, setFilter] = useState("All");
  const items = WORK.filter((w) => filter === "All" || w.cat === filter);
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-white sm:text-5xl">Featured work</h2>
      <div role="tablist" aria-label="Filter work" className="mt-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`rounded-full border-2 px-4 py-1.5 text-sm font-extrabold transition ${filter === f ? "border-amber-400 bg-amber-400 text-black" : "border-white/20 text-white/80 hover:border-white"}`}>{f}</button>
        ))}
      </div>
      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((w) => (
            <motion.li key={w.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <button onClick={() => onPlay(w)} className="group block w-full text-left">
                <div className="relative aspect-video overflow-hidden rounded-3xl border-4 border-white pop transition group-hover:-translate-y-1" style={{ "--c": `hsl(${w.hue} 90% 60%)`, background: `linear-gradient(135deg,hsl(${w.hue} 70% 35%),#11131E)` }}>
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100" style={{ background: "repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 8px,transparent 8px 16px)" }} />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-white text-black transition group-hover:scale-125 group-hover:bg-amber-400"><Icon d={PLAY} className="w-7 h-7" /></span></span>
                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-extrabold text-white">{w.views}</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-white">{w.title}</h3>
                <p className="text-sm font-bold text-amber-400">{w.tag}</p>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}

function VideoModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  return (
    <AnimatePresence>
      {item && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={item.title}>
          <motion.div initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }} onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl border-4 border-white bg-[#11131E] p-4 pop">
            <div className="grid aspect-video place-items-center rounded-2xl text-center" style={{ background: `linear-gradient(135deg,hsl(${item.hue} 70% 35%),#0A0B10)` }}>
              <div><Icon d={PLAY} className="mx-auto mb-3 h-16 w-16 text-white" />
                <p className="f-display text-2xl text-white">{item.title}</p>
                <p className="mt-1 text-sm font-bold text-white/70">Mock player: swap in your video embed here</p></div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm font-bold text-amber-400">{item.tag} · {item.views}</p>
              <button autoFocus onClick={onClose} className="rounded-full border-2 border-white px-4 py-1 text-sm font-extrabold text-white hover:bg-white hover:text-black">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Socials() {
  return (
    <section id="socials" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-white sm:text-5xl">Find Gabby everywhere</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SOCIALS.map((s) => (
          <li key={s.id}>
            <motion.a whileHover={{ y: -6, rotate: -1 }} href={s.url} target="_blank" rel="noreferrer"
              className="block h-full rounded-3xl border-4 border-white bg-white/5 p-5 backdrop-blur pop" style={{ "--c": s.color }}>
              <p className="f-display text-2xl text-white">{s.name}</p>
              <p className="font-bold" style={{ color: s.color }}>{s.handle}</p>
              <p className="mt-3 text-sm text-white/70">{s.cta}</p>
            </motion.a>
          </li>
        ))}
        <li className="sm:col-span-2 lg:col-span-4">
          <a href="https://wa.me/@gabbytoonz" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl border-4 border-white bg-emerald-500 px-6 py-4 font-extrabold text-black pop" style={{ "--c": "#F59E0B" }}>
            <span>WhatsApp Direct: open for commissions</span><span aria-hidden="true">💬</span></a>
        </li>
      </ul>
    </section>
  );
}

const input = "mt-1 w-full rounded-xl border-2 border-white/20 bg-[#0A0B10] px-4 py-3 text-white placeholder-white/40 focus:border-amber-400 focus:outline-none disabled:opacity-50";

function Booking() {
  const [state, handleSubmit] = useForm(FORM_ID);
  if (state.succeeded)
    return (
      <section id="book" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16">
        <motion.div initial={{ scale: 0.8, rotate: -3 }} animate={{ scale: 1, rotate: 0 }} className="rounded-3xl border-4 border-white bg-violet-600 p-10 text-center pop" style={{ "--c": "#F59E0B" }} role="status">
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-6xl" aria-hidden="true">🎉</motion.div>
          <h2 className="f-display mt-3 text-4xl text-white">Thanks, Gabby received your request!</h2>
          <p className="mt-2 font-bold text-white/90">Check your inbox soon.</p>
        </motion.div>
      </section>
    );
  return (
    <section id="book" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16">
      <h2 className="f-display text-4xl text-white sm:text-5xl">Ready to Bring Your Idea to Life? Book a Custom Animation</h2>
      <p className="mt-2 font-bold text-amber-400">Commissions are OPEN! Let’s animate your story, commercial, meme, or character.</p>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-5 rounded-3xl border-4 border-white bg-white/5 p-6 backdrop-blur pop sm:grid-cols-2" style={{ "--c": "#8B5CF6" }}>
        <label className="font-extrabold text-white">Full name
          <input name="name" required autoComplete="name" className={input} disabled={state.submitting} /></label>
        <label className="font-extrabold text-white">Email address
          <input name="email" type="email" required autoComplete="email" className={input} disabled={state.submitting} />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-sm text-red-400" /></label>
        <label className="font-extrabold text-white">Project type
          <select name="project_type" className={input} disabled={state.submitting} defaultValue="3D Animated Short">
            {["3D Animated Short", "Character Design/Rigging", "Commercial Animation", "Social Media Toon/Reel", "Other"].map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="font-extrabold text-white">Estimated budget
          <select name="budget" className={input} disabled={state.submitting} defaultValue="Not sure yet">
            {["Under $100", "$100 – $300", "$300 – $750", "$750+", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="font-extrabold text-white sm:col-span-2">Storyboard / project details
          <textarea name="details" required rows={5} placeholder="Tell Gabby the story, characters, length and deadline." className={input} disabled={state.submitting} />
          <ValidationError prefix="Details" field="details" errors={state.errors} className="text-sm text-red-400" /></label>
        <label className="font-extrabold text-white sm:col-span-2">Reference link (storyboard, Drive, YouTube)
          <input name="reference_url" type="url" placeholder="https://" className={input} disabled={state.submitting} /></label>
        <ValidationError errors={state.errors} className="text-sm text-red-400 sm:col-span-2" />
        <div className="sm:col-span-2">
          <button type="submit" disabled={state.submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white bg-red-500 px-6 py-3 text-lg font-extrabold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60">
            {state.submitting && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />}
            {state.submitting ? "Sending..." : "Send my request"}</button>
          <p className="mt-3 text-center text-xs font-bold text-white/50">Powered by Formspree</p>
        </div>
      </form>
    </section>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(null);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0B10] to-[#11131E] text-white">
      <style>{font}</style>
      <Navbar />
      <main>
        <Hero onPlay={setPlaying} />
        <Showreel onPlay={setPlaying} />
        <Socials />
        <Booking />
      </main>
      <footer className="border-t-2 border-white/10 px-4 py-8 text-center text-sm font-bold text-white/60">
        <p>© 2026 Gabby Toonz. All rights animated.</p>
        <p className="mt-2 flex flex-wrap justify-center gap-4">
          {SOCIALS.slice(0, 3).map((s) => <a key={s.id} href={s.url} className="hover:text-amber-400">{s.name}</a>)}
          <a href="mailto:hello@gabbytoonz.com" className="hover:text-amber-400">Contact</a>
          <button onClick={() => go("book")} className="hover:text-amber-400">Commission terms</button>
        </p>
      </footer>
      <VideoModal item={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}
