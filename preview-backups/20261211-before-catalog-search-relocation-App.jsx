import React, { useEffect, useState } from "react";
import {
  AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform
} from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, LogIn, Menu, ShoppingBag, Search, X, ZoomIn, ZoomOut, RotateCcw, SlidersHorizontal } from "lucide-react";

const works = [
  { id: 1, shape: "panorama", title: "Eternal Moment", image: "/BoltCanvas-Enhanced/assets/eternal-moment.jpeg", demoStatus: "available", techniqueEn: "Oil on board", techniqueIt: "Olio su tavola", completedEn: "September 4, 2025", completedIt: "4 settembre 2025", dimensions: "50 × 20 cm", priceSats: 1250000 },
  { id: 2, shape: "portrait", title: "Dock at Dusk", image: "/BoltCanvas-Enhanced/assets/dock-at-dusk.jpeg", demoStatus: "sold", techniqueEn: "Technique and date to be confirmed", techniqueIt: "Tecnica e data da confermare", dimensions: null, priceSats: 980000 },
  { id: 3, shape: "square", title: "Casolari Silenziosi", image: "/BoltCanvas-Enhanced/assets/casolari-silenziosi.jpeg", demoStatus: "archived", techniqueEn: "Technique and date to be confirmed", techniqueIt: "Tecnica e data da confermare", dimensions: null, priceSats: 1450000 },
  { id: 4, shape: "square", title: "Barche a Riposo", image: "/BoltCanvas-Enhanced/assets/barche-a-riposo.jpeg", demoStatus: "available", techniqueEn: "Technique and date to be confirmed", techniqueIt: "Tecnica e data da confermare", dimensions: null, priceSats: 720000 },
  { id: 5, shape: "portrait", title: "Campagna Toscana", image: "/BoltCanvas-Enhanced/assets/campagna-toscana.jpg", demoStatus: "sold", techniqueEn: "Technique and date to be confirmed", techniqueIt: "Tecnica e data da confermare", dimensions: null, priceSats: 1100000 },
  { id: 6, shape: "landscape", title: "Campagna Lombarda", image: "/BoltCanvas-Enhanced/assets/campagna-lombarda.jpeg", demoStatus: "archived", techniqueEn: "Technique and date to be confirmed", techniqueIt: "Tecnica e data da confermare", dimensions: null, priceSats: 1300000 }
];

function Reveal({ children, className = "", delay = 0, y = 34 }) {
  const ref = React.useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.16 });
  const reduce = useReducedMotion();
  return <motion.div ref={ref} className={className}
    initial={reduce ? false : { opacity: 1, y }}
    animate={visible || reduce ? { opacity: 1, y: 0 } : { opacity: 1, y }}
    transition={reduce ? { duration: 0 } : { duration: .8, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>;
}

function ScrollTitle({ children, className = "" }) {
  const reduce = useReducedMotion();
  return <motion.div className={`scroll-title ${className}`}
    initial={reduce ? false : { y: 16, rotateX: -4, filter: "blur(3px)" }}
    whileInView={reduce ? undefined : { y: 0, rotateX: 0, filter: "blur(0px)" }}
    viewport={{ once: true, amount: .12 }}
    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 88, damping: 17, mass: .85 }}>
    {children}
  </motion.div>;
}

function ArtworkCard({ work, onOpen, index = 0, lang = "en" }) {
  const label = (en, it) => lang === "en" ? en : it;
  const reduce = useReducedMotion();
  const technique = lang === "en" ? work.techniqueEn : work.techniqueIt;
  const completed = lang === "en" ? work.completedEn : work.completedIt;
  const lineTwo = completed ? `${technique} — ${completed}` : technique;
  const dimensions = work.dimensions || label("Dimensions not verified", "Dimensioni non verificate");
  const price = work.demoStatus === "available" ? `${new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-US").format(work.priceSats)} sats · DEMO` : null;
  const statusText = work.demoStatus === "available" ? label("Available", "Disponibile") : work.demoStatus === "sold" ? label("Sold", "Venduto") : label("Archived", "Archiviato");
  return <motion.button className={`art-card shape-${work.shape || "portrait"}`} onClick={() => onOpen(work)} initial={reduce ? false : { opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }}
    transition={reduce ? { duration: 0 } : { duration: .65, delay: index * .06 }}
    whileHover={reduce ? {} : { y: -5 }} aria-label={label(`Open ${work.title}`,`Apri ${work.title}`)}>
    <span className="art-image-wrap"><img src={work.image} alt={work.title} loading="lazy" />
      <span className={`art-badge production-status ${work.demoStatus}`}>{statusText}</span>
      <span className="art-open"><ArrowUpRight size={19}/></span>
    </span>
    <span className="art-meta">
      <strong>{work.title}</strong>
      <small>{lineTwo}</small>
      <span className="art-meta-bottom"><span>{dimensions}</span>{price && <em>{price}</em>}</span>
    </span>
  </motion.button>;
}

export default function App() {
  const reduce = useReducedMotion();
  const [lang, setLang] = useState(() => { try { return localStorage.getItem("isolabellart-preview-language") || "en"; } catch { return "en"; } });
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("isolabellart-preview-theme") || "dark"; } catch { return "dark"; } });
  const tx = (en, it) => lang === "en" ? en : it;
  const [page, setPage] = useState("home");
  const [activeNav, setActiveNav] = useState("home");
  const [checkoutMethod, setCheckoutMethod] = useState("lightning");
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("available");
  const [showCatalogFilters, setShowCatalogFilters] = useState(false);
  const [priceSort, setPriceSort] = useState("default");
  const [shapeFilter, setShapeFilter] = useState("all");
  const scrollToPaintingsRef = React.useRef(null);
  const restoreHomeScrollRef = React.useRef(null);
  const [cart, setCart] = useState([]);
  const [cartAttention, setCartAttention] = useState(false);
  const [cartPulse, setCartPulse] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const lightboxStageRef = React.useRef(null);
  const dragPanRef = React.useRef(null);
  const touchTapRef = React.useRef(null);
  const lastTouchTapRef = React.useRef(null);
  const { scrollYProgress } = useScroll();
  const remainingScroll = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, .35], [0, reduce ? 0 : 100]);
  const heroScale = useTransform(scrollYProgress, [0, .35], [1, reduce ? 1 : 1.08]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    const headerHeight = document.querySelector(".header")?.getBoundingClientRect().height || 0;
    const top = section.getBoundingClientRect().top + window.scrollY - headerHeight - 22;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  };
  useEffect(() => {
    setMenuOpen(false);
    if (page === "home" && scrollToPaintingsRef.current) {
      const target = scrollToPaintingsRef.current;
      scrollToPaintingsRef.current = null;
      const timer = window.setTimeout(() => scrollToSection(target), 90);
      return () => window.clearTimeout(timer);
    }
    if (page === "home" && restoreHomeScrollRef.current !== null) {
      const savedY = restoreHomeScrollRef.current;
      restoreHomeScrollRef.current = null;
      const frame = window.requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: "auto" }));
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [page, selected, reduce]);
  useEffect(() => { try { localStorage.setItem("isolabellart-preview-language", lang); } catch {} }, [lang]);
  useEffect(() => { try { localStorage.setItem("isolabellart-preview-theme", theme); } catch {} }, [theme]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(""), 2300); return () => window.clearTimeout(timer); }, [toast]);
  useEffect(() => { if (!lightbox) return; const onKey = (event) => { if (event.key === "Escape") setLightbox(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [lightbox]);
  useEffect(() => { const onKey = (event) => { if (event.key === "Escape") { setSearchOpen(false); setSearchQuery(""); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);

  const navigate = (next) => {
    setMenuOpen(false);
    setActiveNav(next === "gallery" ? "gallery" : next === "home" ? "home" : next);
    setSelected(null);
    const sectionTargets = { gallery: "paintings", shipping: "shipping", testimonials: "testimonials", thoughts: "thoughts" };
    if (sectionTargets[next]) {
      const target = sectionTargets[next];
      if (page === "home") {
        window.setTimeout(() => scrollToSection(target), 70);
      } else {
        scrollToPaintingsRef.current = target;
        setPage("home");
      }
      return;
    }
    setPage(next);
  };
  const handleHapticCapture = (event) => {
    if (typeof window === "undefined" || !window.matchMedia("(pointer: coarse)").matches) return;
    const control = event.target.closest("button,a,[role='button']");
    if (!control || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
    const strong = control.closest("[data-haptic='strong']");
    navigator.vibrate(strong ? [24, 32, 24] : 8);
  };
  const openWork = (work) => { restoreHomeScrollRef.current = window.scrollY; setSelected(work); setPage("detail"); };
  const addToCart = (work) => {
    if (work.demoStatus !== "available") {
      setToast(tx("This artwork is not available in this preview.", "Quest’opera non è disponibile in questa anteprima."));
      return;
    }
    setCart((items) => items.some((item) => item.id === work.id) ? items : [...items, work]);
    setCartAttention(true);
    setCartPulse((value) => value + 1);
    setToast(tx("Added to the demonstration cart", "Aggiunto al carrello dimostrativo"));
  };
  const startPan = (event) => {
    if (event.pointerType === "touch") touchTapRef.current = { x: event.clientX, y: event.clientY, moved: false };
    if (zoom > 1) {
      event.preventDefault();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      dragPanRef.current = { x: event.clientX, y: event.clientY };
    }
  };
  const movePan = (event) => {
    if (touchTapRef.current && Math.hypot(event.clientX - touchTapRef.current.x, event.clientY - touchTapRef.current.y) > 8) touchTapRef.current.moved = true;
    if (!dragPanRef.current || !lightboxStageRef.current) return;
    const dx = event.clientX - dragPanRef.current.x;
    const dy = event.clientY - dragPanRef.current.y;
    dragPanRef.current = { x: event.clientX, y: event.clientY };
    const stage = lightboxStageRef.current;
    const maxX = Math.max(0, (stage.clientWidth * (zoom - 1)) / 2);
    const maxY = Math.max(0, (stage.clientHeight * (zoom - 1)) / 2);
    setPan((current) => ({ x: Math.max(-maxX, Math.min(maxX, current.x + dx)), y: Math.max(-maxY, Math.min(maxY, current.y + dy)) }));
  };
  const stopPan = (event) => {
    if (event.pointerType === "touch" && touchTapRef.current && !touchTapRef.current.moved) {
      const now = Date.now();
      const previous = lastTouchTapRef.current;
      const current = touchTapRef.current;
      if (previous && now - previous.time < 340 && Math.hypot(current.x - previous.x, current.y - previous.y) < 48) {
        changeZoom(zoom >= 4 ? 1 : Math.min(4, zoom + 0.5));
        lastTouchTapRef.current = null;
      } else {
        lastTouchTapRef.current = { x: current.x, y: current.y, time: now };
      }
    } else if (event.pointerType === "touch") {
      lastTouchTapRef.current = null;
    }
    touchTapRef.current = null;
    dragPanRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const changeZoom = (next) => {
    const value = Math.max(1, Math.min(4, next));
    setZoom(value);
    if (value === 1) setPan({ x: 0, y: 0 });
  };
  const visibleWorks = works
    .filter((work) => filter === "available" ? work.demoStatus === "available" : filter === "sold" ? work.demoStatus === "sold" : work.demoStatus === "sold" || work.demoStatus === "archived")
    .filter((work) => filter !== "available" || shapeFilter === "all" || (shapeFilter === "panorama" ? work.shape === "panorama" || work.shape === "landscape" : shapeFilter === "square" ? work.shape === "square" : work.shape === "portrait"))
    .sort((a, b) => filter !== "available" || priceSort === "default" ? 0 : priceSort === "asc" ? a.priceSats - b.priceSats : b.priceSats - a.priceSats);
  const searchResults = searchQuery.trim() ? works.filter((work) => work.title.toLocaleLowerCase(lang === "it" ? "it-IT" : "en-US").includes(searchQuery.trim().toLocaleLowerCase(lang === "it" ? "it-IT" : "en-US"))).slice(0, 5) : [];

  return <div className="site-shell" data-theme={theme} onClickCapture={handleHapticCapture}>
    <div className="preview-strip"><span>{tx("Interactive design preview","Anteprima interattiva")}</span><i>·</i> {tx("Original artwork · preview","Opere originali · anteprima")} <i>·</i> {tx("No live checkout","Nessun acquisto reale")}</div>

    <header className="header">
      <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); navigate("home"); }}><img className="brand-logo" src="/BoltCanvas-Enhanced/assets/isolabellart-logo-cropped.webp" alt="Isolabellart"/><span className="brand-caption">Original oil paintings</span></a>
      <nav className={menuOpen ? "nav nav-desktop open" : "nav nav-desktop"} aria-label={tx("Main navigation","Navigazione principale")}>
        <div className="primary-nav">
          {["home", "gallery", "about", "commissions", "search"].map((item) => <button type="button" key={item} className={(activeNav === item || (item === "search" && searchOpen) ? "nav-active " : "") + (item === "search" ? "nav-search-item" : "")} onClick={() => item === "search" ? (setSearchOpen((open) => !open), setMenuOpen(false)) : navigate(item)} aria-label={item === "search" ? tx("Search","Cerca") : undefined} title={item === "search" ? tx("Search","Cerca") : undefined}>{item === "home" ? tx("Home","Home") : item === "gallery" ? tx("Paintings","Dipinti") : item === "about" ? tx("About","L’artista") : item === "commissions" ? tx("Commissions","Commissioni") : <Search size={17} strokeWidth={1.8} aria-hidden="true" />}</button>)}
        </div>
        <div className="menu-drawer" id="site-menu" aria-label={tx("More navigation and preferences","Altra navigazione e preferenze")}>
          {["shipping", "testimonials", "thoughts"].map((item) => <button type="button" key={item} className={activeNav === item ? "nav-active" : ""} onClick={() => navigate(item)}>{item === "shipping" ? tx("How shipping works","Come funziona la spedizione") : item === "testimonials" ? tx("They loved it!","A loro è piaciuto!") : tx("Your thoughts!","I vostri pensieri!")}</button>)}
          <div className="menu-preferences">
            <div className="menu-preference-row">
              <span className="menu-preference-label">{tx("Language","Lingua")}</span>
              <div className="language-switch" role="group" aria-label={tx("Choose language","Scegli la lingua")}><button className={lang==="en"?"active":""} onClick={()=>{setLang("en");setMenuOpen(false);}} aria-pressed={lang==="en"}>EN</button><button className={lang==="it"?"active":""} onClick={()=>{setLang("it");setMenuOpen(false);}} aria-pressed={lang==="it"}>IT</button></div>
            </div>
            <div className="menu-preference-row">
              <span className="menu-preference-label">{tx("Appearance","Aspetto")}</span>
              <div className="theme-switch" role="group" aria-label={tx("Choose appearance","Scegli la grafica")}><button className={theme==="dark"?"active":""} onClick={()=>{setTheme("dark");setMenuOpen(false);}} aria-pressed={theme==="dark"}>Dark</button><button className={theme==="light"?"active":""} onClick={()=>{setTheme("light");setMenuOpen(false);}} aria-pressed={theme==="light"}>Light</button></div>
            </div>
          </div>
        </div>
      </nav>
      <nav className={menuOpen ? "nav nav-mobile open" : "nav nav-mobile"} aria-label={tx("Main navigation","Navigazione principale")} id="site-menu-mobile">
        {["home", "gallery", "about", "commissions", "search", "shipping", "testimonials", "thoughts"].map((item) => <button type="button" key={item} className={(activeNav === item || (item === "search" && searchOpen) ? "nav-active " : "") + (item === "shipping" || item === "testimonials" || item === "thoughts" ? "nav-mobile-section-link " : "") + (item === "search" ? "nav-search-item" : "")} onClick={() => item === "search" ? (setSearchOpen((open) => !open), setMenuOpen(false)) : navigate(item)} aria-label={item === "search" ? tx("Search","Cerca") : undefined} title={item === "search" ? tx("Search","Cerca") : undefined}>{item === "home" ? tx("Home","Home") : item === "gallery" ? tx("Paintings","Dipinti") : item === "about" ? tx("About","L’artista") : item === "commissions" ? tx("Commissions","Commissioni") : item === "search" ? <Search size={17} strokeWidth={1.8} aria-hidden="true" /> : item === "shipping" ? tx("How shipping works","Come funziona la spedizione") : item === "testimonials" ? tx("They loved it!","A loro è piaciuto!") : tx("Your thoughts!","I vostri pensieri!")}</button>)}
        <div className="mobile-menu-controls">
          <div className="language-switch" role="group" aria-label={tx("Choose language","Scegli la lingua")}><button className={lang==="en"?"active":""} onClick={()=>{setLang("en");setMenuOpen(false);}} aria-pressed={lang==="en"}>EN</button><button className={lang==="it"?"active":""} onClick={()=>{setLang("it");setMenuOpen(false);}} aria-pressed={lang==="it"}>IT</button></div>
          <div className="theme-switch" role="group" aria-label={tx("Choose appearance","Scegli la grafica")}><button className={theme==="dark"?"active":""} onClick={()=>{setTheme("dark");setMenuOpen(false);}} aria-pressed={theme==="dark"}>Dark</button><button className={theme==="light"?"active":""} onClick={()=>{setTheme("light");setMenuOpen(false);}} aria-pressed={theme==="light"}>Light</button></div>
        </div>
      </nav>
      <div className="header-actions">
        <button type="button" className="nostr-login-button" onClick={() => setToast(tx("Nostr authentication is available on the live store.","L’autenticazione Nostr è disponibile nel negozio attivo."))} aria-label={tx("Login with Nostr","Accedi con Nostr")} title={tx("Login with Nostr","Accedi con Nostr")}><LogIn size={17}/><span>{tx("Nostr Login","Accesso Nostr")}</span></button>
        <button type="button" key={cartPulse} className={"cart-button" + (cartAttention ? " cart-attention" : "")} onClick={() => { setCartAttention(false); navigate("cart"); }} aria-label={tx("Open cart, " + cart.length + " items","Apri carrello, " + cart.length + " articoli")} title={tx("Cart","Carrello")}><ShoppingBag size={19}/><span>{cart.length}</span></button>
        <button type="button" className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? tx("Close menu","Chiudi menu") : tx("Open menu","Apri menu")} aria-expanded={menuOpen} aria-controls="site-menu site-menu-mobile">{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX: remainingScroll }} aria-hidden="true" />
    </header>

    {searchOpen && <section className="search-panel" role="search" aria-label={tx("Search paintings","Cerca i dipinti")}>
      <div className="search-panel-inner">
        <label htmlFor="artwork-search">{tx("Search the collection","Cerca nella collezione")}</label>
        <div className="search-input-wrap"><input id="artwork-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder={tx("Type an artwork name…","Scrivi il nome di un dipinto…")} autoComplete="off" autoFocus/><button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(""); }} aria-label={tx("Close search","Chiudi ricerca")}><X size={18}/></button></div>
        {searchQuery.trim() && <div className="search-suggestions" role="listbox" aria-label={tx("Suggested artworks","Dipinti suggeriti")}>
          {searchResults.length ? searchResults.map((work) => <button type="button" role="option" aria-selected="false" key={work.id} onClick={() => { setSearchOpen(false); setSearchQuery(""); openWork(work); }}><span>{work.title}</span><small>{tx("View artwork","Apri dipinto")}</small></button>) : <p>{tx("No matching paintings. Try another word.","Nessun dipinto trovato. Prova un’altra parola.")}</p>}
        </div>}
      </div>
    </section>}

    <AnimatePresence mode="wait">
      {page === "home" && <motion.main key="home" className="container page" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}>
        <section className="hero">
          <div className="hero-copy">
            <Reveal><span className="eyebrow">{tx("A quieter kind of collecting","Un modo più intimo di collezionare")}</span></Reveal>
            <ScrollTitle className="hero-title-scroll"><h1>{lang === "it" ? <>L’arte che custodisce<br/><em>la luce.</em></> : <>Art that holds<br/><em>the light.</em></>}</h1></ScrollTitle>
            <Reveal delay={.16}><p>{tx("Original oil paintings, made with care and offered directly. Each artwork is one of a kind, from my studio to your home.","Dipinti ad olio originali, realizzati con cura e proposti direttamente. Ogni opera è un pezzo unico, dal mio studio fino a casa tua.")}</p></Reveal>
            <Reveal delay={.24}><div className="hero-actions"><button className="button-dark" onClick={() => navigate("gallery")}>{tx("Explore paintings","Esplora i dipinti")} <ArrowUpRight size={16}/></button><button className="text-action" onClick={() => navigate("about")}>{tx("A note from the artist","Una nota dell’artista")} <ArrowRight size={15}/></button></div></Reveal>
          </div>
          <motion.div className="hero-art" style={{ y: heroY, scale: heroScale }}>
            <img src="/BoltCanvas-Enhanced/assets/studio-atelier.webp" alt={tx("The artist in his atelier","L’artista nel suo atelier")} fetchPriority="high"/>
            <div className="hero-art-caption"><span>{tx("In the atelier · Genoa","Nell’atelier · Genova")}</span><span>ISOLABELLART</span></div>
          </motion.div>
        </section>

        <section className="selected-section">
          <div className="section-heading"><ScrollTitle><div><span className="eyebrow">{tx("One work, chosen with care","Un’opera, scelta con cura")}</span><h2>{lang === "it" ? <>Opere <em>selezionate</em></> : <>Selected <em>artwork</em></>}</h2></div></ScrollTitle><p>{tx("A closer look at a single piece before entering the collection.","Uno sguardo più vicino a un’opera, prima di entrare nella collezione.")}</p></div>
          <div className="selected-work">
            <Reveal className="selected-image"><button className="selected-image-trigger" onClick={() => openWork(works[0])} aria-label={tx("Open selected artwork details","Apri la scheda dell’opera selezionata")}><img src={works[0].image} alt={works[0].title} loading="lazy"/></button></Reveal>
            <Reveal className="selected-copy" delay={.12}><span className="eyebrow">{tx("From the collection","Dalla collezione")}</span><button className="selected-title-link" onClick={() => openWork(works[0])}><h3>{works[0].title}</h3></button><p>{tx("An original work from the artist’s collection.","Un’opera originale dalla collezione dell’artista.")}</p><div className="selected-art-facts"><span className="art-badge production-status available">{tx("Available","Disponibile")}</span><span>{tx("Oil on board · September 4, 2025","Olio su tavola · 4 settembre 2025")}</span><span>50 × 20 cm</span><strong>1,250,000 sats <small>DEMO</small></strong></div><button data-haptic="strong" className="button-dark" onClick={() => addToCart(works[0])}>{tx("Make it yours!","Fallo tuo!")} <ShoppingBag size={16}/></button></Reveal>
          </div>
        </section>

        <section className="collection-section" id="paintings">
          <div className="section-heading"><ScrollTitle><div><span className="eyebrow">{tx("The collection","La collezione")}</span><h2>{tx("Paintings","Dipinti")}</h2></div></ScrollTitle></div>
          <p className="demo-price-note">{tx("All prices and category labels are illustrative preview data, not real offers.","Tutti i prezzi e le categorie sono dati dimostrativi, non offerte reali.")}</p>
          <div className="catalog-controls">
            <div className="filter-row" role="group" aria-label={tx("Painting categories","Categorie dei dipinti")}>
              {[
                ["available", tx("Available","Disponibili")],
                ["sold", tx("Sold","Venduti")],
                ["archived", tx("Archive","Archivio")]
              ].map(([value, label]) => <button key={value} className={filter === value ? "filter active" : "filter"} aria-pressed={filter === value} onClick={() => { setFilter(value); setShowCatalogFilters(false); }}>{label}</button>)}
              {filter === "available" && <button type="button" className={showCatalogFilters ? "filter-tool active" : "filter-tool"} aria-label={tx("Filter artworks","Filtra dipinti")} title={tx("Filter artworks","Filtra dipinti")} aria-expanded={showCatalogFilters} aria-controls="catalog-filter-panel" onClick={() => setShowCatalogFilters((open) => !open)}><SlidersHorizontal size={15} strokeWidth={1.8}/></button>}
            </div>
            {filter === "available" && showCatalogFilters && <div className="catalog-filter-panel" id="catalog-filter-panel">
              <label>{tx("Price","Prezzo")}
                <select value={priceSort} onChange={(event) => setPriceSort(event.target.value)}>
                  <option value="default">{tx("Featured order","Ordine predefinito")}</option>
                  <option value="asc">{tx("Lowest to highest","Dal più basso al più alto")}</option>
                  <option value="desc">{tx("Highest to lowest","Dal più alto al più basso")}</option>
                </select>
              </label>
              <label>{tx("Format","Formato")}
                <select value={shapeFilter} onChange={(event) => setShapeFilter(event.target.value)}>
                  <option value="all">{tx("All formats","Tutti i formati")}</option>
                  <option value="panorama">{tx("Panoramic","Panoramici")}</option>
                  <option value="square">{tx("Square","Quadrati")}</option>
                  <option value="portrait">{tx("Vertical","Verticali")}</option>
                </select>
              </label>
              <button type="button" className="catalog-filter-reset" onClick={() => { setPriceSort("default"); setShapeFilter("all"); }}>{tx("Reset filters","Azzera filtri")}</button>
            </div>}
          </div>
          <div className="art-grid">
            {visibleWorks.length ? visibleWorks.map((work,i) => <ArtworkCard key={work.id} work={work} index={i} onOpen={openWork} lang={lang}/>) : <p className="empty-filter">{tx("No paintings in this demonstration category.","Nessun dipinto in questa categoria dimostrativa.")}</p>}
          </div>
        </section>

        <section className="shipping-section" id="shipping"><Reveal><div className="section-heading"><div><span className="eyebrow">{tx("From studio to your door","Dallo studio a casa tua")}</span><h2>{lang === "it" ? <>Come funziona la <em>spedizione</em></> : <>How shipping <em>works</em></>}</h2></div><p>{tx("Clear steps, careful handling and delivery information. Final policies and destinations will be confirmed for the live shop.","Passaggi chiari, cura nella gestione e informazioni sulla consegna. Le condizioni definitive saranno confermate nel negozio online.")}</p></div></Reveal><div className="shipping-steps"><Reveal><span>01</span><h3>{tx("Preparation","Preparazione")}</h3><p>{tx("Artwork details and dispatch arrangements are confirmed before shipping.","Dettagli dell’opera e modalità di spedizione vengono concordati prima dell’invio.")}</p></Reveal><Reveal delay={.08}><span>02</span><h3>{tx("Careful packaging","Imballaggio accurato")}</h3><p>{tx("A presentation of the protective packaging approach, to be aligned with the actual fulfilment process.","Una presentazione del sistema di imballaggio protettivo, da allineare alla procedura effettiva.")}</p></Reveal><Reveal delay={.16}><span>03</span><h3>{tx("On its way","In viaggio")}</h3><p>{tx("Delivery method, tracking and timing will be shown here once the shop policy is connected.","Metodo di consegna, tracciamento e tempi saranno indicati quando verranno collegate le politiche del negozio.")}</p></Reveal></div><p className="section-note">{tx("Preview content · no shipping promises, prices or delivery times are being represented as final.","Contenuto dimostrativo · nessuna promessa su spedizioni, prezzi o tempi di consegna è da considerarsi definitiva.")}</p></section>

        <section className="testimonials-section" id="testimonials"><Reveal><div className="section-heading"><div><span className="eyebrow">{tx("Words from collectors","Le parole di chi colleziona")}</span><h2>{lang === "it" ? <>A loro è piaciuto!</> : <>They <em>loved it!</em></>}</h2></div><p>{tx("A glimpse of the conversations that begin when a painting finds a new home.","Uno sguardo alle conversazioni che nascono quando un dipinto trova una nuova casa.")}</p></div></Reveal><div className="testimonial-grid horizontal-card-track">
          <Reveal className="testimonial-card"><div className="testimonial-author"><span className="testimonial-avatar avatar-j">J</span><span><strong>Johano</strong><small>8 Feb 2024</small></span></div><p className="testimonial-copy">Proud new owner of three original works — plus the sketch. Some paintings stay with you long after you first see them.</p><div className="testimonial-tags">#art&nbsp; #artist&nbsp; #grownostr</div><div className="testimonial-images"><img src={works[0].image} alt="Demonstration painting photograph"/><img src={works[2].image} alt="Demonstration artwork detail"/></div><div className="testimonial-footer"><span>Example content · not a verified testimonial</span><button className="text-action" onClick={()=>setToast(tx("The original Nostr post link will be connected in the live site","Il collegamento al post Nostr originale sarà attivato nel sito definitivo"))}>{tx("Read original on Nostr","Leggi il post originale su Nostr")} <ArrowUpRight size={14}/></button></div></Reveal>
          <Reveal className="testimonial-card" delay={.08}><div className="testimonial-author"><span className="testimonial-avatar avatar-f">f</span><span><strong>franny</strong><small>15 Feb 2024</small></span></div><p className="testimonial-copy">Yesterday I received a beautiful piece. I didn’t expect it at all! A lovely surprise, and a reminder of the stories that connect artists and collectors.</p><div className="testimonial-tags">💚 😍</div><div className="testimonial-images"><img src={works[1].image} alt="Demonstration landscape painting"/><img src="https://images.unsplash.com/photo-1604072366595-e75dc92d6bdc?auto=format&fit=crop&w=900&q=80" alt="Demonstration artwork packaging"/></div><div className="testimonial-footer"><span>Example content · not a verified testimonial</span><button className="text-action" onClick={()=>setToast("The original Nostr post link will be connected in the live site")}>Read original on Nostr <ArrowUpRight size={14}/></button></div></Reveal>
          <Reveal className="testimonial-card" delay={.16}><div className="testimonial-author"><span className="testimonial-avatar avatar-b">B</span><span><strong>Ben</strong><small>26 Feb 2024</small></span></div><p className="testimonial-copy">Just received my painting, paid in sats. Beautiful! There is something special about welcoming an original work into your home.</p><div className="testimonial-tags">#originalart&nbsp; #bitcoin</div><div className="testimonial-images testimonial-single"><img src={works[4].image} alt="Demonstration painting photographed at home"/></div><div className="testimonial-footer"><span>Example content · not a verified testimonial</span><button className="text-action" onClick={()=>setToast("The original Nostr post link will be connected in the live site")}>Read original on Nostr <ArrowUpRight size={14}/></button></div></Reveal>
        </div><p className="section-note">Names, dates, text and images above are illustrative placeholders. The live section should display verified Nostr posts and their original media.</p></section>

        <section className="thoughts-section" id="thoughts"><Reveal><div className="section-heading"><div><span className="eyebrow">{tx("A space for conversation","Uno spazio per dialogare")}</span><h2>{lang === "it" ? <>I vostri <em>pensieri!</em></> : <>Your <em>thoughts!</em></>}</h2></div><p>{tx("Public comments and reflections can live here, with the artwork at the centre of the conversation.","Qui possono trovare spazio commenti pubblici e riflessioni, con le opere al centro della conversazione.")}</p></div></Reveal><div className="thoughts-grid horizontal-card-track">
          <article className="thought-card"><div className="thought-card-author"><span className="thoughts-dot"/><strong>Nostr user</strong></div><p>{tx("A space for verified comments about the artwork will appear here.","Qui appariranno i commenti verificati dedicati alle opere.")}</p><small>{tx("Example card · preview only","Scheda dimostrativa · solo anteprima")}</small></article>
          <article className="thought-card"><div className="thought-card-author"><span className="thoughts-dot"/><strong>Nostr user</strong></div><p>{tx("Visitors will be able to share their thoughts and reflections on each painting.","I visitatori potranno condividere pensieri e riflessioni su ogni dipinto.")}</p><small>{tx("Example card · preview only","Scheda dimostrativa · solo anteprima")}</small></article>
          <article className="thought-card"><div className="thoughts-dot"/><strong>Nostr user</strong><p>{tx("Public conversation, with author identity and event verification.","Conversazione pubblica, con verifica dell’identità dell’autore e dell’evento.")}</p><small>{tx("Example card · preview only","Scheda dimostrativa · solo anteprima")}</small></article>
        </div></section>

        <section className="manifesto"><ScrollTitle><blockquote>{tx("“A painting does not finish a room. It begins a conversation with it.”","“Un dipinto non completa una stanza. Inizia una conversazione con essa.”")}</blockquote></ScrollTitle><span className="manifesto-rule"/><small>{tx("ISOLABELLART · STUDIO NOTES","ISOLABELLART · NOTE D’ATELIER")}</small></section>
        <Reveal className="contact-band"><div><h2>{tx("Something on your mind?","Hai qualcosa in mente?")}</h2></div><button className="button-light" onClick={() => navigate("commissions")}>{tx("Get in touch","Contattami")} <ArrowUpRight size={16}/></button></Reveal>
      </motion.main>}

      {page === "detail" && selected && <motion.main key="detail" className="container page subpage" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.35}}>
        <button className="back-link" onClick={()=>navigate("gallery")}><ArrowLeft size={16}/> {tx("Back to paintings","Torna ai dipinti")}</button>
        <section className="artwork-detail-v2">
          <div className="artwork-detail-v2__media">
            <button className="artwork-detail-v2__image-button" onClick={()=>{setZoom(1);setPan({x:0,y:0});setLightbox(true);}} aria-label="Enlarge artwork">
              <img className="artwork-detail-v2__image" src={selected.image} alt={selected.title}/>
            </button>
            <div className="artwork-detail-v2__caption"><ZoomIn size={15}/> <span>{tx("Click to zoom","Clicca per ingrandire")}</span></div>
          </div>
          <div className="artwork-detail-v2__content">
            <span className="eyebrow">{tx("Original oil painting","Dipinto a olio originale")}</span>
            <h1>{selected.title}</h1>
            <p>{tx("An original work from the artist’s collection. Contact the artist for details.","Un’opera originale dalla collezione dell’artista. Contatta l’artista per informazioni.")}</p>
            {selected.demoStatus === "available" ? <>
              <div className="artwork-detail-v2__price">{new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-US").format(selected.priceSats)} sats <small>DEMO PRICE</small></div>
              <button data-haptic="strong" className="button-dark full-button" onClick={()=>addToCart(selected)}>{tx("Make it yours!","Fallo tuo!")} <ShoppingBag size={16}/></button>
            </> : <span className={`art-badge production-status detail-status ${selected.demoStatus}`}>{selected.demoStatus === "sold" ? tx("Sold","Venduto") : tx("Archived","Archiviato")}</span>}
            <p className="artwork-detail-v2__disclaimer">{tx("Demonstration only. No order, invoice, payment or customer data is created.","Solo dimostrazione. Non vengono creati ordini, fatture, pagamenti o dati cliente.")}</p>
          </div>
        </section>
      </motion.main>}

      {page === "about" && <motion.main key="about" className="container page subpage" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <Reveal><span className="eyebrow">{tx("Behind the work","Dietro le opere")}</span><h1 className="page-title">{tx("About the artist","L’artista")}</h1><p className="page-intro">{tx("A personal space for the story, practice and point of view behind IsolabellArt.","Uno spazio personale per raccontare la storia, la ricerca e lo sguardo dietro IsolabellArt.")}</p></Reveal>
        <div className="about-layout"><Reveal className="about-image"><img src="/BoltCanvas-Enhanced/assets/studio-atelier.webp" alt={tx("The artist in his atelier","L’artista nel suo atelier")}/></Reveal><Reveal className="about-copy" delay={.12}><span className="eyebrow">{tx("A note from the studio","Una nota dallo studio")}</span><h2>Where the day ends.</h2><p>{tx("This is where the artist's own words will live: the return to painting, the quiet work of the studio, and the ideas that move from one canvas to the next.","Qui troveranno spazio le parole dell’artista: il ritorno alla pittura, il lavoro silenzioso dell’atelier e le idee che passano da una tela all’altra.")}</p><p>{tx("The preview deliberately leaves biographical details, dates and provenance open until the final text is confirmed.","I dettagli biografici, le date e le provenienze resteranno da confermare prima della versione definitiva.")}</p><button className="text-action" onClick={()=>navigate("commissions")}>{tx("Start a conversation","Inizia una conversazione")} <ArrowUpRight size={16}/></button></Reveal></div>
      </motion.main>}

      {page === "commissions" && <motion.main key="commissions" className="container page subpage" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <Reveal><span className="eyebrow">A conversation begins here</span><h1 className="page-title">{tx("Commissions & contact","Commissioni e contatti")}</h1><p className="page-intro">{tx("A direct, personal way to ask about a work or a possible commission.","Un modo diretto e personale per chiedere informazioni su un’opera o una possibile commissione.")}</p></Reveal>
        <Reveal className="contact-form"><p>{tx("This is a non-sending form demonstration. It will not transmit or store your information.","Questo è un modulo dimostrativo: non invia né memorizza le tue informazioni.")}</p><label>{tx("Your name","Nome")}<input placeholder={tx("Name","Nome")} /></label><label>{tx("Email address","Indirizzo email")}<input type="email" placeholder="you@example.com"/></label><label>{tx("A few words","Raccontami la tua idea")}<textarea rows="5" placeholder={tx("Tell me what you have in mind…","Raccontami cosa hai in mente…")}/></label><button className="button-dark" onClick={()=>setToast(tx("Preview only — no message was sent","Solo anteprima — il messaggio non è stato inviato"))}>{tx("Test the interaction","Prova l’interazione")} <ArrowUpRight size={16}/></button></Reveal>
      </motion.main>}

      {page === "cart" && <motion.main key="cart" className="container page subpage" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <Reveal><span className="eyebrow">{tx("Your selection","La tua selezione")}</span><h1 className="page-title">{tx("Demo cart","Carrello demo")}</h1><p className="page-intro">{tx("A local interaction only. Nothing is sent to the shop and checkout is disabled.","Solo un’interazione locale. Nulla viene inviato al negozio e il pagamento è disabilitato.")}</p></Reveal>
        <div className="cart-list">{cart.length === 0 ? <p className="empty-cart">{tx("Your selection is waiting.","La tua selezione ti aspetta.")} <button className="text-action" onClick={()=>navigate("gallery")}>{tx("Browse paintings","Sfoglia i dipinti")} <ArrowRight size={15}/></button></p> : cart.map(work=><div className="cart-row" key={work.id}><img src={work.image} alt=""/><div><strong>{work.title}</strong><small>{new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-US").format(work.priceSats)} sats · DEMO</small></div><button onClick={()=>setCart(items=>items.filter(item=>item.id!==work.id))}>{tx("Remove","Rimuovi")}</button></div>)}</div>
        {cart.length>0 && <button className="button-dark" onClick={()=>navigate("checkout")}>{tx("Continue to checkout","Procedi al checkout")} <ArrowRight size={16}/></button>}
      </motion.main>}

      {page === "checkout" && <motion.main key="checkout" className="container page subpage checkout-page" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <Reveal><span className="eyebrow">{tx("A considered final step","L’ultimo passaggio")}</span><h1 className="page-title">{tx("Checkout","Checkout")}</h1><p className="page-intro">{tx("A visual preview of a possible checkout. No personal data is stored, no order is created and no payment can be made here.","Anteprima grafica di un possibile checkout. Nessun dato personale viene salvato, nessun ordine viene creato e nessun pagamento è possibile.")}</p></Reveal>
        <div className="checkout-layout">
          <section className="checkout-form-panel">
            <div className="checkout-step"><span>01</span><div><h2>{tx("Contact details","Dati di contatto")}</h2><p>{tx("Where we can reach you about this artwork.","Per poterti contattare in merito all’opera.")}</p></div></div>
            <label>{tx("Email address","Indirizzo email")}<input type="email" placeholder="you@example.com" autoComplete="email"/></label>
            <div className="checkout-step"><span>02</span><div><h2>{tx("Shipping address","Indirizzo di spedizione")}</h2><p>{tx("The artwork’s destination.","La destinazione dell’opera.")}</p></div></div>
            <div className="checkout-fields-two"><label>{tx("First name","Nome")}<input placeholder={tx("First name","Nome")} autoComplete="given-name"/></label><label>{tx("Last name","Cognome")}<input placeholder={tx("Last name","Cognome")} autoComplete="family-name"/></label></div>
            <label>{tx("Street address","Indirizzo")}<input placeholder={tx("Street and number","Via e numero")} autoComplete="street-address"/></label>
            <div className="checkout-fields-two"><label>{tx("City","Città")}<input placeholder={tx("City","Città")} autoComplete="address-level2"/></label><label>{tx("Postal code","CAP")}<input placeholder={tx("Postal code","CAP")} autoComplete="postal-code"/></label></div>
            <label>{tx("Country","Paese")}<select defaultValue=""><option value="" disabled>{tx("Select country","Seleziona il paese")}</option><option>Italy</option><option>Switzerland</option><option>United States</option><option>Other</option></select></label>
            <div className="checkout-step"><span>03</span><div><h2>{tx("Payment method","Metodo di pagamento")}</h2><p>{tx("The live shop can offer Bitcoin payment options.","Il negozio attivo potrà offrire pagamenti in Bitcoin.")}</p></div></div>
            <div className="checkout-methods">
              <button type="button" className={checkoutMethod==="lightning"?"checkout-method active":"checkout-method"} onClick={()=>setCheckoutMethod("lightning")}><span className="checkout-method-mark">ϟ</span><span><strong>Lightning</strong><small>{tx("Fast Bitcoin payment","Pagamento Bitcoin istantaneo")}</small></span><span className="checkout-radio"/></button>
              <button type="button" className={checkoutMethod==="onchain"?"checkout-method active":"checkout-method"} onClick={()=>setCheckoutMethod("onchain")}><span className="checkout-method-mark">₿</span><span><strong>{tx("On-chain Bitcoin","Bitcoin on-chain")}</strong><small>{tx("Wallet-to-wallet payment","Pagamento tra wallet")}</small></span><span className="checkout-radio"/></button>
            </div>
            <button className="button-dark checkout-submit" onClick={()=>setToast(tx("Preview only — no order or payment was created.","Solo anteprima — nessun ordine o pagamento è stato creato."))}>{tx("Review order","Rivedi l’ordine")} <ArrowRight size={16}/></button>
            <p className="checkout-disclaimer">{tx("Demonstration only · Secure payment and order confirmation are not connected.","Solo dimostrazione · Pagamenti sicuri e conferma dell’ordine non sono collegati.")}</p>
          </section>
          <aside className="checkout-summary">
            <span className="eyebrow">{tx("Your selection","La tua selezione")}</span><h2>{tx("Order summary","Riepilogo ordine")}</h2>
            {cart.map(work=><div className="checkout-summary-item" key={work.id}><img src={work.image} alt=""/><div><strong>{work.title}</strong><small>{new Intl.NumberFormat(lang==="it"?"it-IT":"en-US").format(work.priceSats)} sats · DEMO</small></div></div>)}
            <div className="checkout-total-row"><span>{tx("Artwork subtotal","Subtotale opere")}</span><strong>{new Intl.NumberFormat(lang==="it"?"it-IT":"en-US").format(cart.reduce((sum,w)=>sum+w.priceSats,0))} sats</strong></div>
            <div className="checkout-total-row"><span>{tx("Shipping","Spedizione")}</span><strong>{tx("To be confirmed","Da confermare")}</strong></div>
            <div className="checkout-total-row checkout-grand-total"><span>{tx("Total","Totale")}</span><strong>{new Intl.NumberFormat(lang==="it"?"it-IT":"en-US").format(cart.reduce((sum,w)=>sum+w.priceSats,0))} sats + {tx("shipping","spedizione")}</strong></div>
            <p>{tx("Final shipping cost and delivery details would be confirmed before payment.","Il costo definitivo della spedizione e i dettagli di consegna verrebbero confermati prima del pagamento.")}</p>
          </aside>
        </div>
      </motion.main>}
    </AnimatePresence>

    <footer className="footer"><div className="footer-top"><a className="footer-brand" onClick={()=>navigate("home")}>isolabellart</a><span>{tx("Original oil paintings","Dipinti a olio originali")}</span><button onClick={()=>navigate("gallery")}>{tx("Explore the collection","Esplora la collezione")} <ArrowUpRight size={15}/></button><a className="footer-admin" href="https://shop.isolabellart.it.com/admin" target="_blank" rel="noreferrer">⌑ {tx("Admin access","Accesso Admin")}</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} IsolabellArt</span><span>{tx("Independent art, directly from the artist.","Arte indipendente, direttamente dall’artista.")}</span><span>{tx("Interactive preview · not the live shop","Anteprima interattiva · non è il negozio live")}</span></div></footer>
    <AnimatePresence>{lightbox && selected && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`Zoomed view of ${selected.title}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(false)}><button className="lightbox-close" onClick={()=>setLightbox(false)} aria-label="Close image"><X/></button><div className="lightbox-toolbar" onClick={e=>e.stopPropagation()}><button onClick={()=>changeZoom(zoom-.25)} aria-label="Zoom out" disabled={zoom<=1}><ZoomOut/></button><span>{Math.round(zoom*100)}%</span><button onClick={()=>changeZoom(zoom+.25)} aria-label="Zoom in" disabled={zoom>=4}><ZoomIn/></button><button onClick={()=>changeZoom(1)} aria-label="Reset zoom"><RotateCcw/></button></div><div className="lightbox-stage" ref={lightboxStageRef} onClick={e=>e.stopPropagation()} onPointerDown={startPan} onPointerMove={movePan} onPointerUp={stopPan} onPointerCancel={stopPan} onWheel={e=>{e.preventDefault();changeZoom(zoom+(e.deltaY<0?.15:-.15));}}><img src={selected.image} alt={`Enlarged ${selected.title}`} style={{transform:"translate("+pan.x+"px, "+pan.y+"px) scale("+zoom+")"}} draggable="false"/></div><p>{tx("Zoom with + / − or the wheel, then drag to explore every area · Esc to close","Su smartphone e tablet: doppio tap per ingrandire, trascina col pollice · Esc per chiudere")}</p></motion.div>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}>{toast}</motion.div>}</AnimatePresence>
  </div>;
}