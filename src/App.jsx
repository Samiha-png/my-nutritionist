import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Cake, Camera, Cherry, Coffee, Gift, Heart, Leaf,
  Mail, Music2, Pause, Play, PawPrint, Sparkles, Star, Sun, WandSparkles, X
} from "lucide-react";


/* ─────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────── */
const photos = [
  { file: "pic1.jpeg", caption: "A little moment, a big memory ♡", label: "memory no. 01" },
  { file: "pic2.jpeg", caption: "The kind of days I wish I could replay.", label: "memory no. 02" },
  { file: "pic3.JPG", caption: "My favourite kind of chaos.", label: "memory no. 03" },
  { file: "pic4.jpeg", caption: "More memories waiting to happen ✨", label: "memory no. 04" },
];

const catPhotos = [
  { file: "stela.JPG", caption: "the little boss of the house" },
  { file: "stela2.JPG", caption: "professional napper" },
  { file: "stela3.jpeg", caption: "tiny paws, big personality" },
];

const coffeeQuotes = [
  { quote: "Coffee first, feelings later. — Afsah's official motto", who: "house rule" },
  { quote: "You can't buy happiness, but you can buy coffee. And that's basically the same thing.", who: "a very wise person" },
  { quote: "A nutritionist who runs on caffeine — balance, Darling. Balance.", who: "us, every morning" },
  { quote: "One more cup and I can conquer the whole day. Or at least the first hour.", who: "you, probably" },
  { quote: "Coffee is a language in itself. Ours is fluent.", who: "bestie code" },
];

const latteRecipe = [
  { step: "01", title: "The Base", text: "Two shots of espresso — because you're a double-shot kind of woman." },
  { step: "02", title: "The Milk", text: "Steamed oat milk, extra foam. Dairy-free, drama-free." },
  { step: "03", title: "The Magic", text: "A drizzle of caramel and a tiny pinch of cinnamon — the birthday edition." },
  { step: "04", title: "The Finish", text: "Served with love, a side of birthday cake, and a reminder that you're iconic." },
];

const catMomMessages = [
  { emoji: "🐱", text: "You feed them before you feed yourself. That's love, Darling." },
  { emoji: "🐾", text: "You speak fluent meow. We both know it." },
  { emoji: "😸", text: "Your cats chose you. That's the biggest compliment in the world." },
  { emoji: "🧶", text: "A cat mom is still a mom. And you're a great one." },
  { emoji: "🫶", text: "The way your face lights up when you talk about them — that's the good stuff." },
  { emoji: "🐈", text: "Officially: nutritionist. Unofficially: cat staff." },
];

const confessions = [
  "What's the most chaotic thing we've ever done together?",
  "If we were both cats, what breeds would we be?",
  "What's a memory from school you still think about?",
  "If you had to describe me in one word, what would it be?",
  "What's the best coffee we've ever had together?",
  "What's something you want to do together before next year's birthday?",
  "Who's the funnier one — me or you? Be honest.",
  "What's the one thing you'd change about our friendship?",
  "What's the biggest lesson our school years taught you?",
  "If you could relive one day from 2018, which would it be?",
];

const confessionAnswers = [
  "The answer is always you. Obviously. 💅",
  "Honestly? This is one of my favourite questions. Let's talk about it over coffee. ☕",
  "You. It's always been you. The answer is you. 🫶",
  "I'm not saying I'm right… but I'm right. 💁‍♀️",
  "Oh Darling, you already know the answer to that. 😉",
  "I've been thinking about this too — let's do it. ✨",
  "Me. But I'll let you think it's you. 😌",
  "Nothing. It's already perfect. ♡",
];

const catPawSpots = [
  { id: 0, left: "6%", top: "18%", secret: "You're the kind of friend I could call at 2am and you'd pick up. — ♡" },
  { id: 1, left: "89%", top: "34%", secret: "Twin elder daughters. Twin responsibilities. Twin hearts. ♡" },
  { id: 2, left: "14%", top: "58%", secret: "Best coffee dates happen with you. Every time. ☕" },
  { id: 3, left: "82%", top: "66%", secret: "I still think about something you said to me back in 2018. You never know how much your words mean to people. ♡" },
  { id: 4, left: "48%", top: "12%", secret: "Aquarius and Capricorn — an unlikely match the universe absolutely got right. ♒♑" },
  { id: 5, left: "92%", top: "88%", secret: "If I could pick one person to be stuck in an elevator with, it's you. You'd make it fun. ♡" },
];

const defaultTimeline = [
  { id: 1, year: "2018", tag: "THE BEGINNING", title: "The day our story started", desc: "Every lovely story has a first page. Ours started on a school day in 2018 — and it turned out to be one of my favourite pages." },
  { id: 2, year: "2018 — 2020", tag: "THE SCHOOL DAYS", title: "The laughs we didn't plan", desc: "Shared classes, shared snacks, shared secrets. The silly conversations and spontaneous moments that became everything." },
  { id: 3, year: "2020 — 2022", tag: "THE GROWING YEARS", title: "Still figuring life out, together", desc: "Different chapters, same friendship. The little check-ins, the long calls, the 'I'm proud of you' moments." },
  { id: 4, year: "NOW", tag: "RIGHT NOW", title: "Still making memories", desc: "Another year, another chapter, and so many more moments waiting for us. I wouldn't trade any of it." },
];

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
function getCountdown() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 11, 30, 0, 0, 0);
  if (target <= now) target = new Date(year + 1, 11, 30, 0, 0, 0);
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isToday: now.getMonth() === 11 && now.getDate() === 30
  };
}

/* ─────────────────────────────────────────────
   DECORATIVE COMPONENTS
───────────────────────────────────────────── */
function FloatingDecor() {
  const pieces = ["✦", "🌿", "✧", "🍃", "⋆", "♡"];
  return (
    <div className="floating-layer" aria-hidden="true">
      {Array.from({ length: 19 }, (_, i) => (
        <motion.span
          key={i}
          className={`float float-${i % 6}`}
          style={{ left: `${(i * 17 + 5) % 97}%`, top: `${(i * 30 + 7) % 94}%` }}
          animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? 10 : -10, 0], opacity: [.4, .85, .4] }}
          transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: i * .2 }}
        >
          {pieces[i % pieces.length]}
        </motion.span>
      ))}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function PawTrail({ onFound, foundIds }) {
  return (
    <div className="paw-trail" aria-label="Hidden cat paws">
      {catPawSpots.map(spot => (
        <button
          key={spot.id}
          className={`hidden-paw ${foundIds.includes(spot.id) ? "found" : ""}`}
          style={{ left: spot.left, top: spot.top }}
          onClick={() => onFound(spot)}
          aria-label="Hidden cat paw"
        >
          🐾
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function App() {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showBestieLetter, setShowBestieLetter] = useState(false);
  const [candles, setCandles] = useState(3);
  const [confetti, setConfetti] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown());
  const [musicOn, setMusicOn] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [activeCatPhoto, setActiveCatPhoto] = useState(null);
  const [openedGift, setOpenedGift] = useState(null);
  const [openWhen, setOpenWhen] = useState(null);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [caught, setCaught] = useState(0);
  const [gameOn, setGameOn] = useState(false);
  const [gameDone, setGameDone] = useState(false);
  const [berrySpot, setBerrySpot] = useState({ left: 48, top: 42 });
  const [foundHearts, setFoundHearts] = useState([]);
  const [bouquetShown, setBouquetShown] = useState(false);
  const [fortune, setFortune] = useState("");

  const [activeCoffeeQuote, setActiveCoffeeQuote] = useState(null);
  const [latteStep, setLatteStep] = useState(0);
  const [catMessageIdx, setCatMessageIdx] = useState(0);
  const [foundPaws, setFoundPaws] = useState([]);
  const [pawSecret, setPawSecret] = useState(null);
  const [confessionQ, setConfessionQ] = useState(null);
  const [confessionA, setConfessionA] = useState(null);
  const [timeline, setTimeline] = useState(() => {
    if (typeof window === "undefined") return defaultTimeline;
    try {
      const saved = window.localStorage.getItem("afsah-timeline");
      return saved ? JSON.parse(saved) : defaultTimeline;
    } catch {
      return defaultTimeline;
    }
  });
  const [editingTimeline, setEditingTimeline] = useState(false);
  const [draftTimeline, setDraftTimeline] = useState(timeline);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("afsah-timeline", JSON.stringify(timeline));
    } catch {}
  }, [timeline]);

  const burst = () => {
    setConfetti(true);
    window.setTimeout(() => setConfetti(false), 2400);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handlePawFound = (spot) => {
    setFoundPaws(prev => prev.includes(spot.id) ? prev : [...prev, spot.id]);
    setPawSecret(spot.secret);
    window.setTimeout(() => setPawSecret(null), 5000);
  };

  const nextCatMessage = () => setCatMessageIdx(i => (i + 1) % catMomMessages.length);

  const rollConfession = () => {
    const q = confessions[Math.floor(Math.random() * confessions.length)];
    setConfessionQ(q);
    setConfessionA(null);
  };

  const revealConfessionAnswer = () => {
    setConfessionA(confessionAnswers[Math.floor(Math.random() * confessionAnswers.length)]);
  };

  const startEditTimeline = () => {
    setDraftTimeline(timeline);
    setEditingTimeline(true);
  };

  const saveTimeline = () => {
    setTimeline(draftTimeline);
    setEditingTimeline(false);
  };

  const cancelTimeline = () => {
    setDraftTimeline(timeline);
    setEditingTimeline(false);
  };

  const updateDraft = (id, field, value) => {
    setDraftTimeline(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addDraftEvent = () => {
    const nextId = Math.max(0, ...draftTimeline.map(t => t.id)) + 1;
    setDraftTimeline(prev => [...prev, {
      id: nextId, year: "YEAR", tag: "NEW CHAPTER", title: "A new memory", desc: "Write your own memory here."
    }]);
  };

  const removeDraftEvent = (id) => {
    setDraftTimeline(prev => prev.filter(t => t.id !== id));
  };

  const activeLatte = latteRecipe[latteStep];
  const activeCatMsg = catMomMessages[catMessageIdx];

  return (
    <main>
      <FloatingDecor />

      <PawTrail onFound={handlePawFound} foundIds={foundPaws} />

      <AnimatePresence>
        {pawSecret && (
          <motion.div className="paw-toast" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            <PawPrint size={16}/> <span>{pawSecret}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="nav">
        <a className="brand" href="#home">
          <span className="brand-icon">🌿</span>
          <span>a little universe</span>
        </a>
        <div className="nav-links">
          <button onClick={() => scrollTo("birthday")}>Celebration</button>
          <button onClick={() => scrollTo("coffee")}>Coffee</button>
          <button onClick={() => scrollTo("cats")}>Cats</button>
          <button onClick={() => scrollTo("memories")}>Memories</button>
          <button onClick={() => scrollTo("letter")}>The Letter</button>
        </div>
        <button className={`music-button ${musicOn ? "is-on" : ""}`} onClick={() => setMusicOn(!musicOn)} title="Music toggle">
          {musicOn ? <Pause size={14}/> : <Play size={14}/>} <span>{musicOn ? "pause" : "play"}</span>
        </button>
      </nav>
      {/* ───────────── HERO ───────────── */}
      <section className="hero" id="home">
        {/* Animated background blobs */}
        <div className="hero-blob hero-blob-1" aria-hidden="true"></div>
        <div className="hero-blob hero-blob-2" aria-hidden="true"></div>
        <div className="hero-blob hero-blob-3" aria-hidden="true"></div>
        <div className="hero-grain" aria-hidden="true"></div>

        <div className="hero-inner">
          {/* Left: copy */}
          <div className="hero-copy">
            <span className="hero-stamp">
              <span className="hero-stamp-dot"></span>
              DECEMBER 30 · NUTRITION QUEEN'S DAY
            </span>
            <p className="script-line">for my Darling,</p>
            <h1>
              Happy Birthday,<br />
              <em>Afsah.</em>
            </h1>
            <p className="hero-description">
              A tiny corner of the internet, made with a whole lot of love —
              and a little extra goodness — just to celebrate you, Bestie.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => { setOpened(true); burst(); scrollTo("birthday"); }}
              >
                open your surprise <Heart size={15} fill="currentColor" />
              </button>
              <button className="ghost-button" onClick={() => scrollTo("letter")}>
                read the letter
              </button>
            </div>

            {/* Trust bar */}
            <div className="hero-trust">
              <div className="hero-trust-item">
                <span className="trust-icon">🎓</span>
                <span>Since 2018</span>
              </div>
              <span className="trust-sep">·</span>
              <div className="hero-trust-item">
                <span className="trust-icon">🥑</span>
                <span>Nutritionist</span>
              </div>
              <span className="trust-sep">·</span>
              <div className="hero-trust-item">
                <span className="trust-icon">🐾</span>
                <span>Cat mom</span>
              </div>
              <span className="trust-sep">·</span>
              <div className="hero-trust-item">
                <span className="trust-icon">♑</span>
                <span>Capricorn</span>
              </div>
            </div>

            <div className="scroll-hint">
              <span className="scroll-line"></span>
              <span>scroll to explore</span>
            </div>
          </div>

          {/* Right: layered art */}
          <div className="hero-art">
            {/* Floating badge */}
            <div className="hero-badge hero-badge-top">
              <span className="badge-emoji">☕</span>
              <span className="badge-text">coffee<br/>powered</span>
            </div>

            {/* Orbital system */}
            <div className="hero-orbit-system">
              <div className="hero-ring ring-1"></div>
              <div className="hero-ring ring-2"></div>
              <div className="hero-ring ring-3"></div>

              {/* Orbiting icons */}
              <div className="orbit-spinner orbit-spinner-1">
                <span className="orbit-item">🍓</span>
              </div>
              <div className="orbit-spinner orbit-spinner-2">
                <span className="orbit-item">🍒</span>
              </div>
              <div className="orbit-spinner orbit-spinner-3">
                <span className="orbit-item">🌿</span>
              </div>

              {/* Center sun disc */}
              <div className="sun-disc">
                <div className="sun-disc-ring"></div>
                <span className="sun-glyph">✦</span>
                <span className="sun-caption">a day as lovely<br/>as you are</span>
              </div>
            </div>

            {/* Floating polaroid photos */}
            <div className="hero-polaroid hero-polaroid-1">
              <div className="polaroid-photo">
                <span>🐱</span>
              </div>
              <p className="polaroid-caption">cat mom</p>
            </div>
            <div className="hero-polaroid hero-polaroid-2">
              <div className="polaroid-photo">
                <span>☕</span>
              </div>
              <p className="polaroid-caption">coffee lover</p>
            </div>

            {/* Sparkle accents */}
            <span className="hero-sparkle sparkle-1">✦</span>
            <span className="hero-sparkle sparkle-2">✧</span>
            <span className="hero-sparkle sparkle-3">✦</span>
          </div>
        </div>

        <div className="hero-bottom-note">
          THE WORLD IS A LITTLE SWEETER WITH YOU IN IT <span>♡</span>
        </div>
      </section>

      {/* ───────────── BIRTHDAY ───────────── */}
      <section className="birthday-section section-pad" id="birthday">
        <SectionTitle eyebrow="01 / THE MAIN EVENT" title={<>It's your day, <em>Darling.</em></>} subtitle="A little celebration for the girl who makes ordinary days feel special."/>
        <div className="birthday-grid">
          <motion.div className="birthday-card" whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="card-sparkle"><Sparkles size={17}/></div>
            <span className="tiny-label">A VERY IMPORTANT ANNOUNCEMENT</span>
            <h3>Today is all<br/>about <em>you.</em></h3>
            <p>May your greens be crisp, your coffee be perfect, your days be gentle, and your cake slice be extra generous.</p>
            <div className="card-footer"><span>with love, always</span><Heart size={17} fill="currentColor"/></div>
          </motion.div>
          <div className="countdown-card">
            <div className="countdown-top"><span>THE COUNTDOWN</span><Star size={17}/></div>
            <h3>{countdown.isToday ? "IT'S YOUR BIRTHDAY!" : "until your special day"}</h3>
            <div className="countdown">
              {[["days", countdown.days], ["hours", countdown.hours], ["mins", countdown.minutes], ["secs", countdown.seconds]].map(([label, value]) => (
                <div className="time-unit" key={label}>
                  <strong>{String(value).padStart(2, "0")}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="date-pill"><Cake size={15}/> DECEMBER 30 <span>·</span> CAPRICORN ♑</div>
            <p className="countdown-note">A new chapter, a fresh little orbit around the sun.</p>
          </div>
        </div>
        <div className="birthday-wish">
          <span className="wish-icon">✿</span>
          <p>Here's to more laughter, more adventures, more little wins, and a million reasons to smile.</p>
          <span className="wish-icon">✿</span>
        </div>
      </section>

      {/* ───────────── WELLNESS ───────────── */}
      <section className="wellness-section section-pad" id="wellness">
        <div className="wellness-heading">
          <SectionTitle eyebrow="02 / THE WELLNESS CORNER" title={<>A nutrition queen's<br/><em>daily dose of joy.</em></>} subtitle="Because even the wellness girl deserves a little extra sweetness."/>
          <div className="nutrition-seal"><Leaf size={23}/><span>GOODNESS<br/>INSIDE & OUT</span></div>
        </div>
        <div className="wellness-grid">
          {[
            ["01", "Vitamin Sea", "A whole ocean of calm, sunny days and peaceful little moments.", "🌊"],
            ["02", "Vitamin C(ute)", "Unlimited compliments, giggles and people who adore you.", "🍊"],
            ["03", "Daily Greens", "Fresh beginnings, growing dreams and room to bloom.", "🥑"],
            ["04", "Birthday Treats", "A generous serving of cake. No tracking, just celebrating.", "🍰"]
          ].map(([n, title, desc, emoji], i) => (
            <motion.article className="wellness-tile" key={n} whileHover={{ y: -7, rotate: i % 2 ? 1 : -1 }}>
              <span className="tile-number">{n}</span>
              <span className="tile-emoji">{emoji}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="tile-heart">♡</span>
            </motion.article>
          ))}
        </div>
        <p className="wellness-disclaimer">P.S. Birthday calories are made of happiness. That's the only science we're discussing today. ♡</p>
      </section>

      {/* ───────────── COFFEE CORNER ───────────── */}
      <section className="coffee-section section-pad" id="coffee">
        <SectionTitle
          eyebrow="02.5 / AFSAH'S COFFEE CORNER"
          title={<>A latte for the <em>birthday girl.</em></>}
          subtitle="Because no celebration of you is complete without coffee. And Darling? You love coffee."
        />

        <div className="coffee-grid">
          <div className="latte-card">
            <div className="latte-card-head">
              <Coffee size={20}/>
              <div>
                <span className="tiny-label">THE BIRTHDAY LATTE</span>
                <h3>Recipe for one very loved <em>bestie.</em></h3>
              </div>
            </div>
            <div className="latte-stepper">
              {latteRecipe.map((step, i) => (
                <button
                  key={step.step}
                  className={`latte-step ${i === latteStep ? "active" : ""} ${i < latteStep ? "done" : ""}`}
                  onClick={() => setLatteStep(i)}
                >
                  <span className="latte-step-num">{step.step}</span>
                  <span className="latte-step-title">{step.title}</span>
                </button>
              ))}
            </div>
            <div className="latte-detail">
              <span className="tiny-label">STEP {activeLatte.step}</span>
              <h4>{activeLatte.title}</h4>
              <p>{activeLatte.text}</p>
              <div className="latte-nav">
                <button className="outline-button" onClick={() => setLatteStep(s => (s - 1 + latteRecipe.length) % latteRecipe.length)}>← previous</button>
                <button className="outline-button" onClick={() => setLatteStep(s => (s + 1) % latteRecipe.length)}>next →</button>
              </div>
            </div>
          </div>

          <div className="coffee-quotes-card">
            <span className="tiny-label">CLICK A QUOTE</span>
            <h3>Little <em>coffee confessions.</em></h3>
            <div className="coffee-quote-list">
              {coffeeQuotes.map((q, i) => (
                <button
                  key={i}
                  className={`coffee-quote ${activeCoffeeQuote === i ? "active" : ""}`}
                  onClick={() => setActiveCoffeeQuote(activeCoffeeQuote === i ? null : i)}
                >
                  <span className="quote-mark">“</span>
                  <span>{q.quote}</span>
                  <small>— {q.who}</small>
                </button>
              ))}
            </div>
            {activeCoffeeQuote !== null && (
              <div className="coffee-quote-active">
                <span>☕ saved for later</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ───────────── CAT MOM CLUB ───────────── */}
      <section className="catmom-section section-pad" id="cats">
        <div className="catmom-heading">
          <SectionTitle
            eyebrow="03.5 / THE CAT MOM CLUB"
            title={<>The cat mom <em>herself.</em></>}
            subtitle="Because your cats are your children, and honestly? They chose the best mom."
          />
          <div className="cat-badge">
            <PawPrint size={22}/>
            <span>CAT MOM<br/>OF THE YEAR</span>
          </div>
        </div>

        <div className="paw-trail-decor" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <motion.span
              key={i}
              className="paw-print"
              animate={{ opacity: [0.2, 0.5, 0.2], x: [0, 6, 0] }}
              transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4 }}
            >
              🐾
            </motion.span>
          ))}
        </div>

        <div className="catmom-grid">
          <div className="cat-gallery">
            {catPhotos.map((photo, i) => (
              <motion.button
                key={photo.file}
                className={`cat-photo cat-photo-${i + 1}`}
                whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
                onClick={() => setActiveCatPhoto(photo)}
              >
                <div className="cat-photo-frame">
                  <img
                    src={`/photos/${photo.file}`}
                    alt={photo.caption}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="cat-photo-fallback">
                    <PawPrint size={26}/>
                    <span>ADD YOUR CAT PHOTO</span>
                    <small>{photo.file}</small>
                  </div>
                </div>
                <span className="cat-photo-caption">{photo.caption}</span>
              </motion.button>
            ))}
          </div>

          <div className="cat-message-card">
            <span className="tiny-label">A LITTLE CAT MOM TRUTH</span>
            <motion.div
              key={catMessageIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="cat-message-body"
            >
              <span className="cat-message-emoji">{activeCatMsg.emoji}</span>
              <p>{activeCatMsg.text}</p>
            </motion.div>
            <div className="cat-message-dots">
              {catMomMessages.map((_, i) => (
                <span key={i} className={i === catMessageIdx ? "active" : ""}/>
              ))}
            </div>
            <button className="outline-button" onClick={nextCatMessage}>next little truth →</button>
          </div>
        </div>

      </section>

      {/* ───────────── ELDER DAUGHTER CLUB ───────────── */}
      <section className="elderdaughter-section section-pad">
        <SectionTitle
          eyebrow="04.5 / THE ELDER DAUGHTER CLUB"
          title={<>The eldest <em>ones.</em></>}
          subtitle="For every 'take care of your sister' and 'be a good example' we've ever heard. We're the strongest ones."
        />
        <div className="elderdaughter-grid">
          <motion.div className="elder-card primary" whileHover={{ y: -5 }}>
            <span className="elder-emoji">👭</span>
            <span className="tiny-label">WHAT WE SHARE</span>
            <h3>Two eldest daughters,<br/><em>one quiet bond.</em></h3>
            <p>
              We know what it's like to be the example. To carry responsibility before we were even asked.
              To be the one people come to. To care for the family, the house, the siblings — and still
              somehow keep a little room for ourselves. We know, Afsah. I see you.
            </p>
            <div className="elder-pills">
              <span>eldest-daughter energy</span>
              <span>unspoken understanding</span>
              <span>responsibility &amp; soft hearts</span>
            </div>
          </motion.div>

          <motion.div className="elder-card secondary" whileHover={{ y: -5 }}>
            <span className="elder-emoji">🫶</span>
            <span className="tiny-label">A LITTLE MESSAGE</span>
            <h3>You're not the strong one<br/><em>to me.</em></h3>
            <p>
              With me, you don't have to be the eldest. You don't have to be the one who holds everything
              together. With me, you get to be the friend who talks too much, drinks too much coffee, and
              is allowed to be tired. That's our club, Darling. Just us.
            </p>
            <div className="elder-signoff">
              — from one eldest daughter to another <span>♡</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────────── AQUARIUS × CAPRICORN ───────────── */}
      <section className="aquarius-section section-pad">
        <SectionTitle
          eyebrow="05.5 / AQUARIUS × CAPRICORN"
          title={<>A friendship the <em>stars approved.</em></>}
          subtitle="You're a Capricorn. I'm an Aquarius. On paper we shouldn't work this well — but the universe has better plans."
        />
        <div className="aquarius-grid">
          <motion.div className="sign-card capricorn" whileHover={{ y: -5 }}>
            <div className="sign-symbol">♑</div>
            <span className="tiny-label">AFSAH · DEC 30</span>
            <h3>Capricorn</h3>
            <p>
              Grounded, steady, quietly powerful. You're the friend who actually answers the
              'are you okay?' text with honesty. You plan. You care. You show up. You carry the
              world on your shoulders — and you make it look graceful.
            </p>
            <div className="sign-traits">
              <span>earth sign</span><span>loyal</span><span>ambitious</span><span>warm</span>
            </div>
          </motion.div>

          <div className="aquarius-center">
            <motion.div
              className="aquarius-orbit"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <span className="orbit-icon orbit-1">♒</span>
              <span className="orbit-icon orbit-2">♑</span>
              <span className="orbit-icon orbit-3">✦</span>
              <span className="orbit-icon orbit-4">♡</span>
            </motion.div>
            <div className="aquarius-center-text">
              <span className="tiny-label">SINCE 2018</span>
              <h3>Bestie<br/><em>forever.</em></h3>
            </div>
          </div>

          <motion.div className="sign-card aquarius" whileHover={{ y: -5 }}>
            <div className="sign-symbol">♒</div>
            <span className="tiny-label">ME · YOUR BESTIE</span>
            <h3>Aquarius</h3>
            <p>
              Dreamy, curious, a little chaotic in the best way. I'm the friend who thinks
              'what if we do something completely different?' and somehow convinces you to
              come along. You keep me grounded — I keep you laughing. It works, Darling.
            </p>
            <div className="sign-traits">
              <span>air sign</span><span>creative</span><span>loyal</span><span>free-spirited</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────────── CAPRICORN (existing) ───────────── */}
      <section className="capricorn-section section-pad">
        <div className="zodiac-art">
          <div className="zodiac-orbit"></div>
          <div className="zodiac-star star-a">✦</div>
          <div className="zodiac-star star-b">✧</div>
          <div className="zodiac-symbol">♑</div>
          <span className="zodiac-date">DEC 22 — JAN 19</span>
        </div>
        <div className="zodiac-copy">
          <span className="eyebrow">03 / THE COSMIC CORNER</span>
          <h2>Capricorn girl,<br/><em>main character energy.</em></h2>
          <p>Grounded like the earth, ambitious in the sweetest way, and quietly powerful. Here's to the dreams you're building and the beautiful person you're becoming.</p>
          <div className="trait-list">
            <span>✦ determined</span>
            <span>✦ thoughtful</span>
            <span>✦ resilient</span>
            <span>✦ one of a kind</span>
          </div>
          <div className="zodiac-foot">BORN TO BLOOM, BUILT TO SHINE <span>♡</span></div>
        </div>
      </section>

      {/* ───────────── MEMORIES ───────────── */}
      <section className="memories-section section-pad" id="memories">
        <SectionTitle eyebrow="04 / LITTLE TIME CAPSULE" title={<>Our little <em>moments.</em></>} subtitle="A few spaces for the memories that deserve their own little frame."/>
        <div className="memory-grid">
          {photos.map((photo, i) => (
            <motion.button
              className={`memory-card memory-${i + 1}`}
              key={photo.file}
              onClick={() => setActivePhoto(photo)}
              whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }}
            >
              <div className="photo-placeholder">
                <img
                  src={`/photos/${photo.file}`}
                  alt={photo.caption}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />
                <div className="photo-fallback">
                  <Camera size={24}/>
                  <span>ADD YOUR PHOTO</span>
                  <small>{photo.file}</small>
                </div>
                <span className="photo-sticker">{i % 2 ? "♡" : "✿"}</span>
              </div>
              <span className="memory-label">{photo.label}</span>
              <span className="memory-caption">{photo.caption}</span>
            </motion.button>
          ))}
        </div>
      
      </section>

      {/* ───────────── SINCE 2018 — EDITABLE TIMELINE ───────────── */}
      <section className="since2018-section section-pad">
        <SectionTitle
          eyebrow="05 / SINCE 2018"
          title={<>Our story, <em>in chapters.</em></>}
          subtitle="School days in 2018 to now — editable, so you can add the moments only you two remember."
        />
        <div className="since2018-actions">
          {!editingTimeline ? (
            <button className="outline-button" onClick={startEditTimeline}>✎ edit our timeline</button>
          ) : (
            <div className="since2018-edit-actions">
              <button className="primary-button" onClick={saveTimeline}>save changes</button>
              <button className="outline-button" onClick={cancelTimeline}>cancel</button>
              <button className="outline-button" onClick={addDraftEvent}>+ add another chapter</button>
            </div>
          )}
        </div>

        <div className="timeline">
          {(editingTimeline ? draftTimeline : timeline).map((item) => (
            <div className="timeline-item" key={item.id}>
              <span className="timeline-dot">{item.year}</span>
              <div className="timeline-body">
                {editingTimeline ? (
                  <div className="timeline-edit">
                    <input
                      className="timeline-input"
                      value={item.year}
                      onChange={(e) => updateDraft(item.id, "year", e.target.value)}
                      placeholder="Year"
                    />
                    <input
                      className="timeline-input"
                      value={item.tag}
                      onChange={(e) => updateDraft(item.id, "tag", e.target.value)}
                      placeholder="Chapter tag"
                    />
                    <input
                      className="timeline-input"
                      value={item.title}
                      onChange={(e) => updateDraft(item.id, "title", e.target.value)}
                      placeholder="Title"
                    />
                    <textarea
                      className="timeline-textarea"
                      value={item.desc}
                      onChange={(e) => updateDraft(item.id, "desc", e.target.value)}
                      placeholder="Write the memory here..."
                    />
                    <button className="timeline-remove" onClick={() => removeDraftEvent(item.id)}>remove chapter</button>
                  </div>
                ) : (
                  <>
                    <small>{item.tag}</small>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="memory-tip">
          💡 Your edits save automatically in your browser. To share them, edit <code>defaultTimeline</code> in <code>src/App.jsx</code>.
        </p>
      </section>

      {/* ───────────── SURPRISES ───────────── */}
      <section className="surprise-section section-pad" id="surprises">
        <SectionTitle eyebrow="06 / LITTLE SURPRISES" title={<>Pick a little <em>happiness.</em></>} subtitle="Three tiny mystery gifts. Pick whichever one is calling your name."/>
        <div className="gift-grid">
          {[
            { emoji: "🌿", name: "a soft reminder", message: "You are allowed to take up space, dream loudly, rest deeply, and be loved exactly as you are." },
            { emoji: "🍓", name: "a strawberry wish", message: "May this year bring sweet surprises, kind people, brave beginnings, and the prettiest little adventures." },
            { emoji: "✨", name: "a secret compliment", message: "You make the ordinary feel special. Your presence is a gift, and your heart is one of your loveliest things." }
          ].map((gift, i) => (
            <motion.button
              className="mystery-gift"
              key={gift.name}
              whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }}
              onClick={() => setOpenedGift(gift)}
            >
              <span className="gift-emoji">{gift.emoji}</span>
              <span className="gift-ribbon">?</span>
              <strong>{gift.name}</strong>
              <small>tap to unwrap</small>
            </motion.button>
          ))}
        </div>
        {openedGift && (
          <div className="inline-reveal">
            <button className="inline-close" onClick={() => setOpenedGift(null)}><X size={15}/></button>
            <span>✦ YOUR LITTLE SURPRISE ✦</span>
            <p>{openedGift.message}</p>
          </div>
        )}
      </section>

      {/* ───────────── COFFEE & CONFESSIONS ───────────── */}
      <section className="confessions-section section-pad">
        <SectionTitle
          eyebrow="06.5 / COFFEE & CONFESSIONS"
          title={<>A little <em>gossip, Darling?</em></>}
          subtitle="Random questions, silly answers, and the kind of honesty only besties can have."
        />
        <div className="confessions-card">
          {!confessionQ ? (
            <div className="confessions-empty">
              <span>☕</span>
              <h3>Pull a question from the coffee jar</h3>
              <p>There's a jar of questions we've never properly answered. Want to try one?</p>
              <button className="primary-button" onClick={rollConfession}>pull a question ✨</button>
            </div>
          ) : (
            <div className="confessions-active">
              <span className="tiny-label">YOUR QUESTION</span>
              <h3>{confessionQ}</h3>
              {!confessionA ? (
                <button className="outline-button" onClick={revealConfessionAnswer}>tap to confess →</button>
              ) : (
                <>
                  <div className="confession-answer">
                    <span className="tiny-label">ANSWER</span>
                    <p>{confessionA}</p>
                  </div>
                  <button className="outline-button" onClick={rollConfession}>ask me something else ☕</button>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ───────────── OPEN WHEN ───────────── */}
      <section className="openwhen-section section-pad">
        <SectionTitle eyebrow="06 / FOR EVERY KIND OF DAY" title={<>Open when you <em>need it.</em></>} subtitle="Little notes for the days when you need a hug, a laugh, or a reminder."/>
        <div className="openwhen-grid">
          {[
            ["☁️", "you feel overwhelmed", "One thing at a time, darling. You don't have to figure out your whole life today. Breathe, drink some water, and give yourself the kindness you give everyone else."],
            ["🌷", "you need a confidence boost", "Look at you: still growing, still trying, still becoming. You are more capable than your doubts want you to believe."],
            ["🌙", "you can't fall asleep", "Let today be done. You did enough. Tomorrow can wait; right now, you deserve a peaceful rest and the softest dreams."],
            ["🎉", "you need a reason to smile", "Emergency reminder: you are iconic, deeply appreciated, and absolutely allowed to buy yourself a little treat. This is your official permission slip."],
          ].map(([emoji, title, message]) => (
            <button className="openwhen-card" key={title} onClick={() => setOpenWhen({ emoji, title, message })}>
              <span>{emoji}</span>
              <strong>Open when {title}</strong>
              <small>sealed with love · tap to open</small>
            </button>
          ))}
        </div>
      </section>

      {/* ───────────── FRIENDSHIP TIMELINE (existing) ───────────── */}
      <section className="friendship-section section-pad">
        <SectionTitle eyebrow="07 / OUR LITTLE STORY" title={<>A timeline of <em>us.</em></>} subtitle="The best memories are made of tiny moments. Add your own dates and stories here."/>
        <div className="timeline">
          {[
            ["THE BEGINNING", "The day our story started", "Every lovely story has a first page. This one turned out to be a favourite."],
            ["THE RANDOM DAYS", "The laughs we didn't plan", "The silly conversations, spontaneous moments, and memories that became everything."],
            ["RIGHT NOW", "Still making memories", "Another year, another chapter, and so many more moments waiting for us."]
          ].map(([tag, title, desc], i) => (
            <div className="timeline-item" key={tag}>
              <span className="timeline-dot">{i + 1}</span>
              <div>
                <small>{tag}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── QUIZ ───────────── */}
      <section className="quiz-section section-pad">
        <SectionTitle eyebrow="08 / FRIENDSHIP CHECK" title={<>How well do you know <em>your people?</em></>} subtitle="A tiny just-for-fun quiz. No pressure, Darling!"/>
        <div className="quiz-card">
          {!quizDone ? (
            <>
              <div className="quiz-progress">QUESTION {quizStep + 1} / 3</div>
              <h3>
                {[
                  "What's the most important birthday ingredient?",
                  "Pick the perfect kind of day:",
                  "What's your official birthday title?"
                ][quizStep]}
              </h3>
              <div className="quiz-options">
                {[
                  ["Cake, obviously", "A little adventure", "A full eight hours of sleep"],
                  ["Cute café + long chats", "A spontaneous road trip", "A cosy day in"],
                  ["The Nutrition Queen", "The Strawberry Princess", "The Capricorn Icon"]
                ][quizStep].map((option, i) => (
                  <button
                    key={option}
                    onClick={() => {
                      setQuizScore(v => v + ([0, 1, 2][quizStep] === i ? 1 : 0));
                      if (quizStep === 2) setQuizDone(true);
                      else setQuizStep(v => v + 1);
                    }}
                  >
                    {option}
                    <ArrowUpRight size={15}/>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="quiz-result">
              <span>✧</span>
              <h3>{quizScore === 3 ? "You understood the assignment!" : "A perfect score in being wonderful."}</h3>
              <p>{quizScore}/3 — the real answer is that you deserve all the good things.</p>
              <button className="outline-button" onClick={() => { setQuizStep(0); setQuizScore(0); setQuizDone(false); }}>
                play again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ───────────── SCRATCH ───────────── */}
      <section className="scratch-section section-pad">
        <SectionTitle eyebrow="09 / A SECRET JUST FOR YOU" title={<>A little note under the <em>stars.</em></>} subtitle="Tap the card to scratch away the stardust and reveal your surprise."/>
        <button className={`scratch-card ${scratchRevealed ? "revealed" : ""}`} onClick={() => setScratchRevealed(true)}>
          <span>{scratchRevealed ? "YOU MAKE LIFE MORE BEAUTIFUL" : "✦ ✧ ✦ ✧ ✦"}</span>
          <strong>{scratchRevealed ? "Never forget how loved you are, Afsah. ♡" : "SCRATCH / TAP TO REVEAL"}</strong>
          <small>{scratchRevealed ? "a little truth, just for you" : "a secret is waiting underneath"}</small>
        </button>
      </section>

      {/* ───────────── STRAWBERRY GAME ───────────── */}
      <section className="game-section section-pad">
        <SectionTitle eyebrow="10 / STRAWBERRY BREAK" title={<>Catch the <em>strawberries!</em></>} subtitle="Catch five strawberries before the little timer runs out. Ready, set, berry!"/>
        <div className="berry-game">
          <div className="game-score">🍓 CAUGHT: {caught} / 5</div>
          {!gameOn && !gameDone ? (
            <button
              className="primary-button"
              onClick={() => {
                setCaught(0);
                setGameDone(false);
                setGameOn(true);
                setBerrySpot({ left: 48, top: 42 });
                window.setTimeout(() => { setGameOn(false); setGameDone(true); }, 15000);
              }}
            >
              start the berry game
            </button>
          ) : gameOn ? (
            <button
              className="moving-berry"
              style={{ left: `${berrySpot.left}%`, top: `${berrySpot.top}%` }}
              onClick={() => {
                setCaught(v => Math.min(5, v + 1));
                setBerrySpot({ left: 8 + Math.random() * 82, top: 12 + Math.random() * 68 });
                if (caught + 1 >= 5) {
                  setGameOn(false);
                  setGameDone(true);
                }
              }}
              aria-label="Catch strawberry"
            >
              🍓
            </button>
          ) : (
            <div className="game-result">
              <h3>{caught >= 5 ? "Berry good job! 🍓" : "That was berry fun!"}</h3>
              <p>{caught >= 5 ? "You caught them all. A champion!" : "You caught " + caught + " strawberries. Try again?"}</p>
              <button
                className="outline-button"
                onClick={() => {
                  setCaught(0);
                  setGameDone(false);
                  setGameOn(true);
                  window.setTimeout(() => { setGameOn(false); setGameDone(true); }, 15000);
                }}
              >
                play again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ───────────── HEART HUNT ───────────── */}
      <section className="treasure-section section-pad">
        <SectionTitle eyebrow="11 / A TINY TREASURE HUNT" title={<>Find the hidden <em>hearts.</em></>} subtitle="Five little hearts are hiding in this garden. Tap each one as you find it."/>
        <div className="heart-hunt">
          <div className="hunt-count">FOUND {foundHearts.length} / 5 <span>♡</span></div>
          {[0, 1, 2, 3, 4].map((n) => (
            <button
              key={n}
              className={`hunt-heart hunt-heart-${n} ${foundHearts.includes(n) ? "found" : ""}`}
              onClick={() => setFoundHearts(v => v.includes(n) ? v : [...v, n])}
              aria-label={`Find hidden heart ${n + 1}`}
            >
              {foundHearts.includes(n) ? "♥" : "♡"}
            </button>
          ))}
          {foundHearts.length === 5 && (
            <p className="hunt-complete">You found every heart! That's how many little pieces of love are tucked into this page. ♡</p>
          )}
        </div>
      </section>

      {/* ───────────── FORTUNE ───────────── */}
      <section className="fortune-section section-pad">
        <SectionTitle eyebrow="12 / A LITTLE COSMIC MESSAGE" title={<>Your birthday <em>fortune.</em></>} subtitle="A tiny prediction from the universe. Tap whenever you need a little magic."/>
        <div className="fortune-card">
          <span>♑ ✧</span>
          <p>{fortune || "Your next little chapter is waiting to surprise you..."}</p>
          <button
            className="outline-button"
            onClick={() => setFortune([
              "A beautiful opportunity will find you when you least expect it.",
              "Your kindness is coming back to you in unexpected ways.",
              "A new adventure is closer than you think. Say yes to something lovely.",
              "The goals you are quietly working on are taking root. Keep going.",
              "A season of confidence, laughter, and sweet memories is on its way."
            ][Math.floor(Math.random() * 5)])}
          >
            reveal my fortune ✨
          </button>
        </div>
      </section>

      {/* ───────────── BOUQUET ───────────── */}
      <section className="bouquet-section section-pad">
        <div>
          <span className="eyebrow">13 / JUST BECAUSE</span>
          <h2>A bouquet that<br/><em>never fades.</em></h2>
          <p>Sending you a little garden of love, because you deserve flowers on your birthday and every ordinary day too.</p>
          <button className="primary-button" onClick={() => setBouquetShown(v => !v)}>
            {bouquetShown ? "hide your bouquet" : "send me flowers"} <Heart size={16}/>
          </button>
        </div>
        {bouquetShown && (
          <motion.div className="virtual-bouquet" initial={{ scale: .5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            💐<span>for my Darling, Afsah</span>
          </motion.div>
        )}
      </section>

      {/* ───────────── CAKE ───────────── */}
      <section className="cake-section section-pad">
        <div className="cake-copy">
          <span className="eyebrow">13 / MAKE A WISH</span>
          <h2>One more candle,<br/><em>one more wish.</em></h2>
          <p>Tap the candles to blow them out, Darling. Make a wish that's so big the universe has no choice but to listen.</p>
          <button className="outline-button" onClick={() => { setCandles(0); burst(); }}>
            blow out the candles ✨
          </button>
          {candles === 0 && <p className="wish-made">Wish sent to the universe. ♡</p>}
        </div>
        <div className="cake-illustration" role="img" aria-label="Birthday cake with candles">
          <div className="candle-row">
            {[0, 1, 2].map(i => (
              <button
                key={i}
                className={`candle ${candles <= i ? "off" : ""}`}
                onClick={() => setCandles(Math.max(0, candles - 1))}
                aria-label="Blow out candle"
              >
                <span className="flame">✦</span>
              </button>
            ))}
          </div>
          <div className="cake-top"><span>♡</span><span>✿</span><span>♡</span></div>
          <div className="cake-body">
            <div className="icing"></div>
            <div className="cake-dots">•　•　•　•　•</div>
          </div>
          <div className="cake-plate"></div>
          <span className="cake-side-note">made with<br/>extra love</span>
        </div>
      </section>

      {/* ───────────── LETTER ───────────── */}
      <section className="letter-section section-pad" id="letter">
        <div className="letter-envelope">
          <div className="letter-flower">✿</div>
          <span className="eyebrow">14 / SOMETHING FROM THE HEART</span>
          <h2>A little letter<br/><em>for my Darling.</em></h2>
          <p>Some people make life feel a little softer just by being in it. You're one of those people, Afsah.</p>
          <div className="letter-envelope-actions">
            <button className="primary-button" onClick={() => setShowLetter(true)}>
              open your letter <Mail size={16}/>
            </button>
            <button className="ghost-button" onClick={() => setShowBestieLetter(true)}>
              bestie forever letter <Heart size={14}/>
            </button>
          </div>
          <span className="envelope-postmark">SEALED WITH LOVE · ♡</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-star">✦</div>
        <p className="script-line">always remember, Darling...</p>
        <h2>You are loved.<br/><em>More than you know.</em></h2>
        <p className="footer-small">HAPPY 30TH OF DECEMBER · MADE WITH LOVE FOR AFSAH · SINCE 2018 ♡</p>
        <div className="footer-bottom">
          <span>♡ a little universe for Afsah</span>
          <span>made with love, just for you</span>
        </div>
      </footer>

      {/* ───────────── MODALS / OVERLAYS ───────────── */}
      <AnimatePresence>
        {opened && (
          <motion.div className="toast" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            <Sparkles size={17}/> Surprise unlocked, Darling!
            <button onClick={() => setOpened(false)}><X size={14}/></button>
          </motion.div>
        )}

        {showLetter && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowLetter(false)}>
            <motion.div className="letter-modal" initial={{ y: 30, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowLetter(false)}><X size={18}/></button>
              <span className="eyebrow">TO MY DARLING, AFSAH ♡</span>
              <h2>Happy Birthday,<br/><em>beautiful soul.</em></h2>
              <p>Dear Afsah,</p>
              <p>I hope this new year of your life brings you the kind of happiness that stays, the kind of love that feels like home, and the courage to chase every dream tucked inside your heart.</p>
              <p>Keep being your thoughtful, wonderful, one-of-a-kind self. The world is lucky to have you, and I'm lucky to know you.</p>
              <p>Here's to all the memories we've made and all the lovely ones still waiting for us.</p>
              <p className="letter-signoff">All my love, always. <span>♡</span></p>
              <p className="edit-note">You can personalize this letter in <code>src/App.jsx</code>.</p>
            </motion.div>
          </motion.div>
        )}

        {showBestieLetter && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBestieLetter(false)}>
            <motion.div className="letter-modal bestie-letter" initial={{ y: 30, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowBestieLetter(false)}><X size={18}/></button>
              <span className="eyebrow">A LETTER FOR MY BESTIE ♡</span>
              <h2>Bestie forever,<br/><em>from 2018 to always.</em></h2>
              <p>My dearest Darling,</p>
              <p>Do you remember when we first became friends? Back in 2018, when the world felt smaller and the days felt longer, and somehow we found each other. I don't think either of us knew, back then, that we were starting something that would last past every school day, every exam, every move, every season.</p>
              <p>You are the friend I didn't know I needed until I had you. You're the one who sees me clearly, who understands my family, who doesn't flinch at my chaos, who shows up. And you do it all while being a whole person — a nutritionist, a cat mom, an eldest daughter, a best friend. You hold so much, Afsah. And I hope you know how much you're held too.</p>
              <p>I'm so proud of you. I'm so lucky to know you. And I can't wait for all the versions of you that are still to come — the goals you'll hit, the places you'll see, the coffees we'll drink together, the memories we'll keep making.</p>
              <p>Here's to 2018. Here's to every year after. Here's to us, Darling.</p>
              <p className="letter-signoff">With all my love, always. <span>♡</span></p>
              <p className="edit-note">Personalize this letter in <code>src/App.jsx</code>.</p>
            </motion.div>
          </motion.div>
        )}

        {openWhen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenWhen(null)}>
            <motion.div className="letter-modal" initial={{ y: 25, scale: .96 }} animate={{ y: 0, scale: 1 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setOpenWhen(null)}><X size={18}/></button>
              <span className="eyebrow">A NOTE FOR YOU ♡</span>
              <h2>{openWhen.emoji}<br/><em>Open when...</em></h2>
              <h3>{openWhen.title}</h3>
              <p>{openWhen.message}</p>
              <p className="letter-signoff">you are never alone. ♡</p>
            </motion.div>
          </motion.div>
        )}

        {activePhoto && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePhoto(null)}>
            <motion.div className="photo-modal" initial={{ scale: .92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setActivePhoto(null)}><X size={18}/></button>
              <Camera size={28}/><h3>{activePhoto.label}</h3><p>{activePhoto.caption}</p>
              <small>Add a photo to public/photos/{activePhoto.file}</small>
            </motion.div>
          </motion.div>
        )}

        {activeCatPhoto && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveCatPhoto(null)}>
            <motion.div className="photo-modal" initial={{ scale: .92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setActiveCatPhoto(null)}><X size={18}/></button>
              <PawPrint size={28}/><h3>a very important cat</h3><p>{activeCatPhoto.caption}</p>
              <small>Add a photo to public/photos/{activeCatPhoto.file}</small>
            </motion.div>
          </motion.div>
        )}

        {confetti && (
          <div className="confetti-layer" aria-hidden="true">
            {Array.from({ length: 55 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 37) % 100}%`,
                  animationDelay: `${(i % 12) * 0.08}s`,
                  transform: `rotate(${i * 23}deg)`,
                }}
              >
                {["✦", "🌿", "✿", "·"][i % 4]}
              </i>
            ))}
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}