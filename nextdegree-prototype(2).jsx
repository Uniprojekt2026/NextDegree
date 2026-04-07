import { useState, useCallback } from "react";

const ACCENT = "#004AAD";
const ACCENT_LIGHT = "#004AAD22";
const GRAD = `linear-gradient(135deg, #004AAD 0%, #0066DD 100%)`;

const REGIONS = [
  { id: "de", label: "Deutschland", icon: "🇩🇪" },
  { id: "at", label: "Österreich", icon: "🇦🇹" },
  { id: "ch", label: "Schweiz", icon: "🇨🇭" },
  { id: "uk", label: "England / UK", icon: "🇬🇧" },
  { id: "nl", label: "Niederlande", icon: "🇳🇱" },
  { id: "eu", label: "EU (gesamt)", icon: "🇪🇺" },
  { id: "ww", label: "Weltweit", icon: "🌍" },
];

const BACHELOR_FIELDS = [
  "Betriebswirtschaftslehre (BWL)", "Informatik", "Wirtschaftsinformatik", "Maschinenbau",
  "Psychologie", "Kommunikationswissenschaft", "Wirtschaftsingenieurwesen", "Rechtswissenschaften",
  "Biologie", "Politikwissenschaft", "Soziologie", "Elektrotechnik",
  "Medien- & Kommunikationsdesign", "Mathematik", "Volkswirtschaftslehre (VWL)", "Sonstiges",
];

const INTERESTS = [
  { id: 1, field: "Data Science & KI", desc: "Maschinelles Lernen, Big Data und intelligente Systeme", icon: "🧠", color: "#004AAD" },
  { id: 2, field: "Nachhaltigkeit & Energie", desc: "Erneuerbare Technologien, Klimapolitik und grüne Innovation", icon: "🌱", color: "#00875A" },
  { id: 3, field: "Psychologie", desc: "Verhaltensforschung, kognitive Wissenschaft und mentale Gesundheit", icon: "🔮", color: "#9B59B6" },
  { id: "ad1", field: "TU München", desc: "Entdecke 200+ Masterstudiengänge. Jetzt für 2026 bewerben!", icon: "🎓", color: "#2D3436", sponsored: true },
  { id: 4, field: "Business Analytics", desc: "Datengetriebene Entscheidungsfindung und strategisches Management", icon: "📊", color: "#0066DD" },
  { id: 5, field: "UX Design", desc: "Nutzerzentriertes Design, Prototyping und digitale Erlebnisse", icon: "🎨", color: "#E84393" },
  { id: 6, field: "Cybersecurity", desc: "Netzwerksicherheit, ethisches Hacking und digitale Forensik", icon: "🔒", color: "#636E72" },
  { id: 7, field: "Internationale Beziehungen", desc: "Globale Diplomatie, Konfliktlösung und Politikanalyse", icon: "🌍", color: "#00B4D8" },
  { id: "ad2", field: "StudyCheck", desc: "Vergleiche 24.000+ Studiengänge. Kostenlos & unabhängig!", icon: "✨", color: "#2D3436", sponsored: true },
  { id: 8, field: "Biomedizintechnik", desc: "Medizinprodukte, Tissue Engineering und Gesundheitstechnologie", icon: "🧬", color: "#D63031" },
  { id: 9, field: "Kreatives Schreiben & Medien", desc: "Storytelling, Journalismus und digitale Content-Erstellung", icon: "✍️", color: "#F39C12" },
  { id: 10, field: "Robotik & Automation", desc: "Autonome Systeme, Mechatronik und Computer Vision", icon: "🤖", color: "#7C5CFC" },
];

const PROGRAMS = [
  { id: 1, name: "M.Sc. Data Science & Machine Learning", uni: "Technische Universität Nordstadt", loc: "München, DE", match: 96, tuition: "€ 350/Sem.", duration: "4 Semester", desc: "Ein hochmoderner Studiengang, der statistisches Modellieren, Deep Learning und praxisnahe Industrieprojekte vereint. Absolvent:innen werden von führenden Technologieunternehmen weltweit rekrutiert.", rating: 4.8, nc: "2.3" },
  { id: 2, name: "M.Sc. Nachhaltige Innovation", uni: "Grünfeld-Institut", loc: "Wien, AT", match: 91, tuition: "€ 726/Sem.", duration: "3 Semester", desc: "Für Changemaker, die grüne Transformation in Wirtschaft und Politik vorantreiben wollen. Inklusive Praxissemester im Nachhaltigkeitslabor.", rating: 4.6, nc: "2.5" },
  { id: 3, name: "M.A. Kognitive Psychologie", uni: "Westlake Universität", loc: "Amsterdam, NL", match: 88, tuition: "€ 2.200/Jahr", duration: "4 Semester", desc: "Erforschen Sie die Wissenschaft von Geist und Verhalten durch experimentelle Forschung, Neuroimaging und klinische Praktika in ganz Europa.", rating: 4.7, nc: "1.9" },
  { id: 4, name: "MBA Business Intelligence", uni: "Brückenmont Hochschule", loc: "München, DE", match: 85, tuition: "€ 8.500/Jahr", duration: "2 Semester", desc: "Ein intensiver MBA mit Fokus auf datengetriebene Strategie, Fintech und Unternehmertum mit starkem Alumni-Netzwerk.", rating: 4.5, nc: "2.1" },
  { id: 5, name: "M.Sc. Mensch-Computer-Interaktion", uni: "Elmsberg Tech", loc: "Stockholm, SE", match: 82, tuition: "Gebührenfrei", duration: "4 Semester", desc: "Schwedens bestbewerteter HCI-Studiengang. UX-Forschung, Interaktionsdesign und Emerging Interfaces in einer kollaborativen Studioumgebung.", rating: 4.9, nc: "2.0" },
  { id: 6, name: "M.Sc. Cybersecurity & Digitale Forensik", uni: "Eisenschild Universität", loc: "Zürich, CH", match: 79, tuition: "CHF 1.500/Sem.", duration: "3 Semester", desc: "Ausbildung in ethischem Hacking, Kryptographie und Incident Response. Partnerschaften mit führenden Cybersecurity-Firmen für Praktika.", rating: 4.4, nc: "2.4" },
];

const CATEGORIES = [
  { name: "Wirtschaft & Finanzen", icon: "💼", count: 342 },
  { name: "Technologie & IT", icon: "💻", count: 518 },
  { name: "Sozialwissenschaften", icon: "🏛️", count: 231 },
  { name: "Gesundheit & Medizin", icon: "🏥", count: 189 },
  { name: "Ingenieurwesen", icon: "⚙️", count: 407 },
  { name: "Kunst & Design", icon: "🎭", count: 156 },
  { name: "Naturwissenschaften", icon: "🔬", count: 274 },
  { name: "Recht & Politik", icon: "⚖️", count: 198 },
];

const FAQS = [
  { q: "Wie funktioniert das Matching?", a: "Unser Algorithmus analysiert deine Interessen, deinen Bachelor, deinen Notendurchschnitt und deine Standortpräferenz und gleicht sie mit über 10.000 Studiengängen ab." },
  { q: "Ist NextDegree kostenlos?", a: "Ja! Die Kernfunktionen sind kostenlos. Premium schaltet erweiterte Filter, unbegrenztes Speichern und werbefreie Nutzung frei." },
  { q: "Kann ich meine Angaben später ändern?", a: "Natürlich. Besuche dein Profil, um das Interessenquiz erneut zu starten oder deine Angaben manuell anzupassen." },
  { q: "Welche Länder sind abgedeckt?", a: "Wir decken aktuell Studiengänge in über 35 Ländern ab – in Europa, Nordamerika, Asien und Ozeanien." },
];

const S = {
  phone: { width: 393, height: 852, borderRadius: 48, background: "#060B18", position: "relative", overflow: "hidden", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", color: "#fff", boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)" },
  bg: "linear-gradient(168deg, #060B18 0%, #0A1628 40%, #071020 100%)",
  btn: { padding: "16px 32px", borderRadius: 14, border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", textAlign: "center", fontFamily: "inherit" },
  btnP: { background: GRAD, color: "#fff", width: "100%", boxShadow: `0 8px 32px ${ACCENT}55` },
  btnS: { background: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)", width: "100%" },
  card: { background: "rgba(255,255,255,0.05)", borderRadius: 18, border: "1px solid rgba(255,255,255,0.07)" },
};

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [prevScreen, setPrevScreen] = useState(null);
  const [anim, setAnim] = useState(false);
  const [selProgram, setSelProgram] = useState(null);
  const [likes, setLikes] = useState([]);
  const [curCard, setCurCard] = useState(0);
  const [saved, setSaved] = useState([]);
  const [isPremium, setIsPremium] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadTxt, setLoadTxt] = useState("");
  const [swipeDir, setSwipeDir] = useState(null);
  const [expFaq, setExpFaq] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [onboardStep, setOnboardStep] = useState(0);
  const [selRegions, setSelRegions] = useState([]);
  const [bachelor, setBachelor] = useState("");
  const [bachelorSearch, setBachelorSearch] = useState("");
  const [grade, setGrade] = useState(2.0);

  const nav = useCallback((to) => {
    if (anim) return;
    setAnim(true);
    setPrevScreen(screen);
    setTimeout(() => { setScreen(to); setAnim(false); }, 200);
  }, [screen, anim]);

  const handleSwipe = (dir) => {
    setSwipeDir(dir);
    if (dir === "right" && !INTERESTS[curCard]?.sponsored) setLikes(p => [...p, INTERESTS[curCard]?.id]);
    setTimeout(() => {
      setSwipeDir(null);
      if (curCard < INTERESTS.length - 1) setCurCard(p => p + 1);
      else {
        setLoading(true);
        setLoadTxt("Deine Interessen werden analysiert…");
        setTimeout(() => setLoadTxt("Abgleich mit 10.000+ Studiengängen…"), 1200);
        setTimeout(() => setLoadTxt("Deine Ergebnisse werden personalisiert…"), 2400);
        setTimeout(() => { setLoading(false); nav("results"); }, 3400);
      }
    }, 300);
  };

  const toggleSave = (id) => setSaved(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const realCards = INTERESTS.filter(i => !i.sponsored);
  const currentReal = realCards.filter(r => INTERESTS.indexOf(r) <= curCard).length;

  const StatusBar = () => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 28px 0", fontSize: 13, fontWeight: 600, position: "relative", zIndex: 100 }}>
      <span>9:41</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="white"><rect x="0" y="5" width="3" height="7" rx="1"/><rect x="4.5" y="3" width="3" height="9" rx="1"/><rect x="9" y="1" width="3" height="11" rx="1"/><rect x="13" y="0" width="3" height="12" rx="1" opacity=".3"/></svg>
        <svg width="27" height="12" viewBox="0 0 27 12" fill="none"><rect x=".5" y=".5" width="23" height="11" rx="3.5" stroke="white" strokeOpacity=".35"/><rect x="25" y="4" width="2" height="4.5" rx="1" fill="white" fillOpacity=".4"/><rect x="2" y="2" width="17" height="7.5" rx="2" fill={ACCENT}/></svg>
      </div>
    </div>
  );

  const TabBar = ({ active }) => (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(6,11,24,0.94)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-around", padding: "10px 0 34px", zIndex: 90 }}>
      {[{ id: "onboard", label: "Entdecken", icon: "◇" }, { id: "explorer", label: "Erkunden", icon: "☰" }, { id: "results", label: "Matches", icon: "♡" }, { id: "profile", label: "Profil", icon: "●" }].map(t => (
        <button key={t.id} onClick={() => nav(t.id === "onboard" ? (onboardStep >= 3 ? "swipe" : "onboard") : t.id)} style={{ background: "none", border: "none", color: active === t.id ? ACCENT : "rgba(255,255,255,0.35)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", fontSize: 10, fontWeight: 600, fontFamily: "inherit" }}>
          <span style={{ fontSize: 20, lineHeight: 1 }}>{t.icon}</span>{t.label}
        </button>
      ))}
    </div>
  );

  const NavH = ({ title, onBack, right }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 20px 12px" }}>
      {onBack ? <button onClick={onBack} style={{ background: "none", border: "none", color: "#fff", fontSize: 24, cursor: "pointer", padding: 4 }}>‹</button> : <div style={{ width: 32 }}/>}
      <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>{title}</span>
      {right || <div style={{ width: 32 }}/>}
    </div>
  );

  const MatchBadge = ({ val, size = "sm" }) => {
    const bg = val >= 90 ? "#00875A" : val >= 80 ? ACCENT : val >= 70 ? "#E67E22" : "#95A5A6";
    const sz = size === "lg" ? { padding: "5px 14px", fontSize: 15, borderRadius: 10 } : { padding: "3px 10px", fontSize: 12, borderRadius: 8 };
    return <span style={{ ...sz, background: bg, fontWeight: 800, color: "#fff", whiteSpace: "nowrap" }}>{val}%</span>;
  };

  // ─── Landing ────────────────────────────────────────────────────────
  const Landing = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "0 28px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -120, right: -120, width: 340, height: 340, borderRadius: "50%", background: `radial-gradient(circle, ${ACCENT}30 0%, transparent 70%)` }}/>
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)` }}/>
      <div style={{ paddingTop: 80, position: "relative", zIndex: 2 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>Willkommen bei</div>
        <h1 style={{ fontSize: 44, fontWeight: 800, margin: 0, lineHeight: 1.05, letterSpacing: -1.5 }}>Next<span style={{ color: ACCENT }}>Degree</span></h1>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.55)", marginTop: 16, lineHeight: 1.55 }}>Finde den perfekten Masterstudiengang — passend zu deinen Stärken, Interessen und Karrierezielen.</p>
        <div style={{ display: "flex", gap: 24, marginTop: 44 }}>
          {[{ n: "10.000+", l: "Studiengänge" }, { n: "35+", l: "Länder" }, { n: "500K", l: "Nutzer:innen" }].map(s => (
            <div key={s.l}><div style={{ fontSize: 22, fontWeight: 800, color: ACCENT }}>{s.n}</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{s.l}</div></div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 72, position: "relative", zIndex: 2 }}>
        <button onClick={() => { setOnboardStep(0); nav("onboard"); }} style={{ ...S.btn, ...S.btnP }}>Jetzt starten</button>
        <button onClick={() => nav("login")} style={{ ...S.btn, ...S.btnS }}>Ich habe bereits ein Konto</button>
      </div>
    </div>
  );

  // ─── Onboarding ─────────────────────────────────────────────────────
  const Onboard = () => {
    const toggleRegion = (id) => setSelRegions(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
    const filteredB = BACHELOR_FIELDS.filter(b => b.toLowerCase().includes(bachelorSearch.toLowerCase()));
    const canNext = onboardStep === 0 ? selRegions.length > 0 : onboardStep === 1 ? bachelor !== "" : true;
    if (onboardStep >= 3) { nav("swipe"); return null; }

    return (
      <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
        <NavH title="Profil erstellen" onBack={() => onboardStep === 0 ? nav("landing") : setOnboardStep(p => p - 1)} right={<span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>Schritt {onboardStep + 1}/3</span>}/>
        <div style={{ padding: "0 24px 4px" }}><div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 4 }}><div style={{ height: "100%", width: `${((onboardStep + 1) / 3) * 100}%`, background: ACCENT, borderRadius: 4, transition: "width 0.4s" }}/></div></div>

        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px 120px" }}>
          {onboardStep === 0 && (<>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px" }}>Wo möchtest du studieren?</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: "0 0 24px" }}>Wähle eine oder mehrere Regionen aus.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {REGIONS.map(r => { const sel = selRegions.includes(r.id); return (
                <button key={r.id} onClick={() => toggleRegion(r.id)} style={{ ...S.card, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", fontFamily: "inherit", border: sel ? `2px solid ${ACCENT}` : "1px solid rgba(255,255,255,0.07)", background: sel ? `${ACCENT}12` : "rgba(255,255,255,0.04)", transition: "all 0.15s" }}>
                  <span style={{ fontSize: 26 }}>{r.icon}</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "#fff", flex: 1, textAlign: "left" }}>{r.label}</span>
                  <div style={{ width: 24, height: 24, borderRadius: 7, border: sel ? `2px solid ${ACCENT}` : "2px solid rgba(255,255,255,0.15)", background: sel ? ACCENT : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                    {sel && <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>✓</span>}
                  </div>
                </button>
              ); })}
            </div>
          </>)}

          {onboardStep === 1 && (<>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px" }}>Dein Bachelorstudiengang?</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: "0 0 20px" }}>Welchen Bachelor hast du abgeschlossen oder studierst du gerade?</p>
            <div style={{ ...S.card, display: "flex", alignItems: "center", padding: "12px 16px", gap: 10, marginBottom: 16 }}>
              <span style={{ color: "rgba(255,255,255,0.3)" }}>🔍</span>
              <input value={bachelorSearch} onChange={e => setBachelorSearch(e.target.value)} placeholder="Studiengang suchen…" style={{ background: "none", border: "none", outline: "none", color: "#fff", flex: 1, fontSize: 14, fontFamily: "inherit" }}/>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filteredB.map(b => { const sel = bachelor === b; return (
                <button key={b} onClick={() => setBachelor(b)} style={{ ...S.card, padding: "14px 16px", cursor: "pointer", fontFamily: "inherit", textAlign: "left", border: sel ? `2px solid ${ACCENT}` : "1px solid rgba(255,255,255,0.07)", background: sel ? `${ACCENT}12` : "rgba(255,255,255,0.04)", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: sel ? "#fff" : "rgba(255,255,255,0.7)" }}>{b}</span>
                  {sel && <span style={{ color: ACCENT, fontWeight: 800 }}>✓</span>}
                </button>
              ); })}
            </div>
          </>)}

          {onboardStep === 2 && (<>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 6px" }}>Dein Notendurchschnitt?</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: "0 0 40px" }}>Aktueller oder voraussichtlicher Durchschnitt deines Bachelorstudiums.</p>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: 72, fontWeight: 800, color: ACCENT, lineHeight: 1 }}>{grade.toFixed(1)}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>{grade <= 1.5 ? "Sehr gut" : grade <= 2.5 ? "Gut" : grade <= 3.5 ? "Befriedigend" : "Ausreichend"}</div>
            </div>
            <div style={{ padding: "0 8px" }}>
              <input type="range" min="1.0" max="4.0" step="0.1" value={grade} onChange={e => setGrade(parseFloat(e.target.value))} style={{ width: "100%", accentColor: ACCENT, height: 6, cursor: "pointer" }}/>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.3)" }}><span>1,0 (Beste)</span><span>4,0</span></div>
            </div>
            <div style={{ ...S.card, padding: 16, marginTop: 32 }}>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>💡 <strong style={{ color: "rgba(255,255,255,0.7)" }}>Hinweis:</strong> Dein Notendurchschnitt wird genutzt, um Studiengänge vorzuschlagen, deren NC-Anforderungen zu deinem Profil passen.</div>
            </div>
          </>)}
        </div>

        <div style={{ position: "absolute", bottom: 40, left: 24, right: 24, zIndex: 50 }}>
          <button onClick={() => setOnboardStep(p => p + 1)} disabled={!canNext} style={{ ...S.btn, ...S.btnP, opacity: canNext ? 1 : 0.35, pointerEvents: canNext ? "auto" : "none" }}>
            {onboardStep === 2 ? "Interessen entdecken →" : "Weiter →"}
          </button>
        </div>
      </div>
    );
  };

  // ─── Swipe ──────────────────────────────────────────────────────────
  const SwipeScreen = () => {
    const card = INTERESTS[curCard]; if (!card) return null;
    return (
      <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
        <NavH title="Interessen entdecken" onBack={() => { setOnboardStep(2); nav("onboard"); }} right={<span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>{currentReal}/{realCards.length}</span>}/>
        <div style={{ padding: "0 24px", marginBottom: 8 }}><div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 4 }}><div style={{ height: "100%", width: `${(currentReal / realCards.length) * 100}%`, background: ACCENT, borderRadius: 4, transition: "width 0.4s" }}/></div></div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 24px" }}>
          <div style={{ ...S.card, width: "100%", maxWidth: 340, padding: 0, overflow: "hidden", transform: swipeDir === "right" ? "translateX(120px) rotate(12deg)" : swipeDir === "left" ? "translateX(-120px) rotate(-12deg)" : "none", opacity: swipeDir ? 0.3 : 1, transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }}>
            <div style={{ height: 190, background: `linear-gradient(135deg, ${card.color}30 0%, ${card.color}10 100%)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <span style={{ fontSize: 68 }}>{card.icon}</span>
              {card.sponsored && <span style={{ position: "absolute", top: 12, right: 12, background: "rgba(255,255,255,0.12)", padding: "4px 10px", borderRadius: 8, fontSize: 10, fontWeight: 700 }}>ANZEIGE</span>}
              {swipeDir === "right" && <div style={{ position: "absolute", top: 20, left: 20, background: "#00875A", padding: "6px 16px", borderRadius: 10, fontSize: 14, fontWeight: 800, transform: "rotate(-12deg)" }}>JA!</div>}
              {swipeDir === "left" && <div style={{ position: "absolute", top: 20, right: 20, background: "#D63031", padding: "6px 16px", borderRadius: 10, fontSize: 14, fontWeight: 800, transform: "rotate(12deg)" }}>NEIN</div>}
            </div>
            <div style={{ padding: "22px 22px 26px" }}>
              <h2 style={{ margin: 0, fontSize: 21, fontWeight: 800 }}>{card.field}</h2>
              <p style={{ margin: "8px 0 0", fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.55 }}>{card.desc}</p>
              {card.sponsored && <button style={{ ...S.btn, ...S.btnP, marginTop: 14, padding: "11px 24px", fontSize: 13 }}>Mehr erfahren →</button>}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, padding: "16px 0 110px" }}>
          <button onClick={() => handleSwipe("left")} style={{ width: 62, height: 62, borderRadius: "50%", border: "2px solid rgba(214,48,49,0.35)", background: "rgba(214,48,49,0.08)", color: "#D63031", fontSize: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          <button onClick={() => handleSwipe("right")} style={{ width: 62, height: 62, borderRadius: "50%", border: `2px solid ${ACCENT}55`, background: `${ACCENT}15`, color: ACCENT, fontSize: 24, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>♥</button>
        </div>
        <TabBar active="onboard"/>
      </div>
    );
  };

  const LoadingScreen = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
      <div style={{ width: 60, height: 60, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.08)", borderTopColor: ACCENT, animation: "spin .8s linear infinite" }}/>
      <div style={{ textAlign: "center" }}><p style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{loadTxt}</p><p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 8 }}>Einen Moment bitte</p></div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  // ─── Results ────────────────────────────────────────────────────────
  const Results = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <NavH title="Deine Matches" right={<button onClick={() => setFilterOpen(!filterOpen)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Filter</button>}/>
      {filterOpen && <div style={{ padding: "0 20px 10px", display: "flex", gap: 8, flexWrap: "wrap" }}>{["Europa", "Unter €5K", "2–4 Sem.", `Ø ≤ ${grade.toFixed(1)}`].map(f => <span key={f} style={{ padding: "6px 14px", borderRadius: 20, background: `${ACCENT}18`, border: `1px solid ${ACCENT}40`, fontSize: 12, fontWeight: 600, color: ACCENT }}>{f}</span>)}</div>}
      <div style={{ flex: 1, overflow: "auto", padding: "0 20px 120px" }}>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", margin: "4px 0 14px" }}>{PROGRAMS.length} Studiengänge passen zu deinem Profil</p>
        {PROGRAMS.map((p, i) => (
          <div key={p.id}>
            <button onClick={() => { setSelProgram(p); nav("detail"); }} style={{ ...S.card, width: "100%", padding: 16, marginBottom: 10, cursor: "pointer", textAlign: "left", fontFamily: "inherit", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: `${ACCENT}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative" }}>
                <span style={{ fontSize: 22 }}>🎓</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#fff" }}>{p.name}</h3>
                  <MatchBadge val={p.match}/>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{p.uni}</p>
                <div style={{ display: "flex", gap: 10, marginTop: 7, fontSize: 11, color: "rgba(255,255,255,0.3)" }}><span>📍 {p.loc}</span><span>💰 {p.tuition}</span><span>⏱ {p.duration}</span></div>
              </div>
            </button>
            {i === 1 && !isPremium && (
              <div style={{ ...S.card, padding: 14, marginBottom: 10, border: `1px solid ${ACCENT}25`, background: `${ACCENT}08` }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>ANZEIGE</span>
                <p style={{ margin: "4px 0 0", fontSize: 13, fontWeight: 600 }}>🎓 QS World University Rankings 2026</p>
                <p style={{ margin: "3px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Entdecke die besten Universitäten weltweit.</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {!isPremium && <div style={{ position: "absolute", bottom: 88, left: 0, right: 0, padding: "9px 20px", background: "rgba(6,11,24,0.85)", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}><span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Anzeige · StudyCheck.de — 24.000+ Bewertungen</span></div>}
      <TabBar active="results"/>
    </div>
  );

  // ─── Detail ─────────────────────────────────────────────────────────
  const Detail = () => {
    const p = selProgram; if (!p) return null;
    const isSaved = saved.includes(p.id);
    const gradeScore = grade <= parseFloat(p.nc) ? 100 : Math.max(45, 100 - (grade - parseFloat(p.nc)) * 30);
    return (
      <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
        <NavH title="" onBack={() => nav(prevScreen === "explorer" ? "explorer" : "results")} right={<button onClick={() => toggleSave(p.id)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: isSaved ? ACCENT : "rgba(255,255,255,0.35)" }}>{isSaved ? "♥" : "♡"}</button>}/>
        <div style={{ flex: 1, overflow: "auto", padding: "0 24px 40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
            <MatchBadge val={p.match} size="lg"/>
            <span style={{ padding: "5px 12px", borderRadius: 10, fontSize: 13, fontWeight: 600, background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)" }}>★ {p.rating}</span>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{p.name}</h1>
          <p style={{ fontSize: 15, color: ACCENT, fontWeight: 600, margin: "8px 0 0" }}>{p.uni}</p>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            {[{ icon: "📍", l: p.loc }, { icon: "💰", l: p.tuition }, { icon: "⏱", l: p.duration }, { icon: "📋", l: `NC: ${p.nc}` }].map(d => (
              <div key={d.l} style={{ ...S.card, padding: "10px 14px", display: "flex", alignItems: "center", gap: 7, fontSize: 13 }}><span>{d.icon}</span><span style={{ color: "rgba(255,255,255,0.65)" }}>{d.l}</span></div>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Über diesen Studiengang</h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: 0 }}>{p.desc}</p>
          </div>

          {/* Match breakdown */}
          <div style={{ ...S.card, padding: 18, marginTop: 20, border: `1px solid ${ACCENT}30`, background: `${ACCENT}08` }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: ACCENT }}>Warum {p.match}% Match?</h4>
            {[
              { label: "Interessen", val: Math.min(100, p.match + 2) },
              { label: "Studienbereich (Bachelor)", val: Math.min(100, p.match - 3) },
              { label: "Notendurchschnitt", val: Math.round(gradeScore) },
              { label: "Standort-Präferenz", val: Math.min(100, p.match + 5) },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>
                  <span>{item.label}</span><span style={{ fontWeight: 700, color: "#fff" }}>{item.val}%</span>
                </div>
                <div style={{ height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 4 }}>
                  <div style={{ height: "100%", width: `${item.val}%`, background: item.val >= 80 ? ACCENT : item.val >= 60 ? "#E67E22" : "#D63031", borderRadius: 4, transition: "width 0.5s" }}/>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Highlights</h3>
            {["Praxispartner & Pflichtpraktika", "Internationale Studierendenschaft", "Career Services & Alumni-Netzwerk", "Stipendienmöglichkeiten vorhanden"].map(h => (
              <div key={h} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 9 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT, flexShrink: 0 }}/><span style={{ fontSize: 14, color: "rgba(255,255,255,0.55)" }}>{h}</span></div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            <button style={{ ...S.btn, ...S.btnP, flex: 1 }}>Jetzt bewerben</button>
            <button onClick={() => toggleSave(p.id)} style={{ ...S.btn, ...S.btnS, flex: 1 }}>{isSaved ? "Gespeichert ♥" : "Speichern ♡"}</button>
          </div>
        </div>
      </div>
    );
  };

  // ─── Explorer ───────────────────────────────────────────────────────
  const Explorer = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "8px 20px 0" }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 14px" }}>Erkunden</h2>
        <div style={{ ...S.card, display: "flex", alignItems: "center", padding: "12px 16px", gap: 10 }}>
          <span style={{ color: "rgba(255,255,255,0.3)" }}>🔍</span>
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Studiengänge, Universitäten suchen…" style={{ background: "none", border: "none", outline: "none", color: "#fff", flex: 1, fontSize: 14, fontFamily: "inherit" }}/>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "18px 20px 120px" }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 12px" }}>Kategorien</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
          {CATEGORIES.map(c => (
            <button key={c.name} style={{ ...S.card, padding: "16px 14px", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
              <span style={{ fontSize: 26 }}>{c.icon}</span>
              <h4 style={{ margin: "6px 0 2px", fontSize: 13, fontWeight: 700, color: "#fff" }}>{c.name}</h4>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{c.count} Studiengänge</span>
            </button>
          ))}
        </div>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 12px" }}>Im Trend</h3>
        {PROGRAMS.slice(0, 3).map(p => (
          <button key={p.id} onClick={() => { setSelProgram(p); nav("detail"); }} style={{ ...S.card, width: "100%", padding: 14, marginBottom: 8, cursor: "pointer", textAlign: "left", fontFamily: "inherit", display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: `${ACCENT}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>🔥</div>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#fff" }}>{p.name}</h4>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{p.uni} · {p.loc}</p>
            </div>
            <MatchBadge val={p.match}/>
          </button>
        ))}
      </div>
      <TabBar active="explorer"/>
    </div>
  );

  // ─── Profile ────────────────────────────────────────────────────────
  const Profile = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "12px 24px 0" }}><h2 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Profil</h2></div>
      <div style={{ flex: 1, overflow: "auto", padding: "18px 24px 120px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>A</div>
          <div><h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Alex Müller</h3><p style={{ margin: "2px 0 0", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>alex.mueller@email.com</p></div>
        </div>

        <div style={{ ...S.card, padding: 16, marginBottom: 16 }}>
          <h4 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: .5, textTransform: "uppercase" }}>Dein Studienprofil</h4>
          {[{ l: "Bachelor", v: bachelor || "Nicht angegeben" }, { l: "Notendurchschnitt", v: grade.toFixed(1) }, { l: "Regionen", v: selRegions.map(r => REGIONS.find(x => x.id === r)?.icon).join(" ") || "—" }].map(r => (
            <div key={r.l} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>{r.l}</span><span style={{ fontWeight: 600 }}>{r.v}</span>
            </div>
          ))}
        </div>

        <button onClick={() => nav("pricing")} style={{ ...S.card, width: "100%", padding: 16, marginBottom: 18, cursor: "pointer", textAlign: "left", fontFamily: "inherit", background: isPremium ? "rgba(0,135,90,0.08)" : `${ACCENT}08`, border: isPremium ? "1px solid rgba(0,135,90,0.2)" : `1px solid ${ACCENT}25` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><span style={{ fontSize: 12, fontWeight: 700, color: isPremium ? "#00875A" : ACCENT }}>{isPremium ? "✦ PREMIUM AKTIV" : "KOSTENLOSER PLAN"}</span><p style={{ margin: "4px 0 0", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{isPremium ? "Du hast vollen Zugriff" : "Upgrade für alle Funktionen"}</p></div>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 18 }}>›</span>
          </div>
        </button>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 10px" }}>Deine Interessen</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {likes.length > 0 ? INTERESTS.filter(i => likes.includes(i.id)).map(i => (
            <span key={i.id} style={{ padding: "7px 12px", borderRadius: 10, background: `${i.color}20`, border: `1px solid ${i.color}40`, fontSize: 12, fontWeight: 600 }}>{i.icon} {i.field}</span>
          )) : <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>Absolviere das Interessenquiz</p>}
        </div>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 10px" }}>Gespeicherte Studiengänge</h3>
        {saved.length > 0 ? PROGRAMS.filter(p => saved.includes(p.id)).map(p => (
          <div key={p.id} style={{ ...S.card, padding: 12, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{p.name}</p><p style={{ margin: "2px 0 0", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{p.uni}</p></div>
            <MatchBadge val={p.match}/>
          </div>
        )) : <div style={{ textAlign: "center", padding: "20px 0" }}><p style={{ fontSize: 32, margin: "0 0 6px" }}>📚</p><p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0 }}>Noch keine gespeicherten Studiengänge</p></div>}

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "20px 0 10px" }}>Einstellungen</h3>
        {["Benachrichtigungen", "Datenschutz", "Über NextDegree", "Hilfe & Support"].map(s => (
          <button key={s} onClick={s === "Über NextDegree" ? () => nav("about") : undefined} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "13px 0", background: "none", border: "none", borderBottom: "1px solid rgba(255,255,255,0.06)", cursor: "pointer", fontFamily: "inherit" }}>
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{s}</span><span style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
          </button>
        ))}
        <button onClick={() => nav("landing")} style={{ ...S.btn, background: "rgba(214,48,49,0.08)", color: "#D63031", border: "1px solid rgba(214,48,49,0.2)", width: "100%", marginTop: 20 }}>Abmelden</button>
      </div>
      <TabBar active="profile"/>
    </div>
  );

  // ─── Pricing ────────────────────────────────────────────────────────
  const Pricing = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <NavH title="Premium werden" onBack={() => nav("profile")}/>
      <div style={{ flex: 1, overflow: "auto", padding: "0 24px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}><span style={{ fontSize: 44 }}>✦</span><h2 style={{ fontSize: 26, fontWeight: 800, margin: "8px 0 4px" }}>Alles freischalten</h2><p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: 0 }}>Finde deinen Traumstudiengang – schneller</p></div>
        {[
          { name: "Kostenlos", price: "€0", features: ["Swipe-Entdeckung", "5 Studiengang-Matches", "Basis-Filter", "Werbung enthalten"], active: !isPremium, cta: false },
          { name: "Premium", price: "€3,99", features: ["Unbegrenztes Swipen", "Alle Studiengang-Matches", "Erweiterte Filter & Sortierung", "Unbegrenzt Favoriten speichern", "Keine Werbung"], active: isPremium, cta: true },
        ].map(plan => (
          <div key={plan.name} style={{ ...S.card, padding: 22, marginBottom: 14, border: plan.cta ? `1px solid ${ACCENT}50` : "1px solid rgba(255,255,255,0.07)", background: plan.cta ? `${ACCENT}08` : "rgba(255,255,255,0.03)", position: "relative", overflow: "hidden" }}>
            {plan.cta && <div style={{ position: "absolute", top: 12, right: -28, background: GRAD, padding: "4px 36px", fontSize: 10, fontWeight: 800, transform: "rotate(45deg)" }}>EMPFOHLEN</div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}><h3 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>{plan.name}</h3><div><span style={{ fontSize: 26, fontWeight: 800 }}>{plan.price}</span>{plan.cta && <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}> einmalig</span>}</div></div>
            {plan.features.map(f => <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7 }}><span style={{ color: plan.cta ? ACCENT : "rgba(255,255,255,0.25)", fontSize: 13 }}>✓</span><span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{f}</span></div>)}
            {plan.cta && !isPremium && <button onClick={() => setShowUpgrade(true)} style={{ ...S.btn, ...S.btnP, marginTop: 14 }}>Für €3,99 upgraden</button>}
            {plan.active && <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: "#00875A", textAlign: "center" }}>✓ Aktueller Plan</div>}
          </div>
        ))}
      </div>
      {showUpgrade && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: 24 }}>
        <div style={{ ...S.card, padding: 28, maxWidth: 320, textAlign: "center", background: "#0D1525" }}>
          <span style={{ fontSize: 44 }}>🎉</span><h3 style={{ fontSize: 22, fontWeight: 800, margin: "12px 0 8px" }}>Willkommen bei Premium!</h3><p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", margin: "0 0 24px", lineHeight: 1.5 }}>Du hast jetzt vollen Zugriff. Viel Erfolg bei der Studiensuche!</p>
          <button onClick={() => { setIsPremium(true); setShowUpgrade(false); }} style={{ ...S.btn, ...S.btnP }}>Weiter</button>
        </div>
      </div>}
    </div>
  );

  // ─── Login ──────────────────────────────────────────────────────────
  const Login = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <NavH title="" onBack={() => nav("landing")}/>
      <div style={{ flex: 1, padding: "20px 28px", display: "flex", flexDirection: "column" }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px" }}>Willkommen zurück</h2>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", margin: "0 0 28px" }}>Melde dich an, um fortzufahren</p>
        {["Mit Google fortfahren", "Mit Apple fortfahren"].map(b => <button key={b} onClick={() => { setOnboardStep(0); nav("onboard"); }} style={{ ...S.btn, ...S.btnS, marginBottom: 10 }}>{b}</button>)}
        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "18px 0" }}><div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }}/><span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>oder</span><div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }}/></div>
        {["E-Mail-Adresse", "Passwort"].map((l, i) => <div key={l} style={{ marginBottom: 14 }}><label style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.35)", display: "block", marginBottom: 6 }}>{l}</label><input type={i === 1 ? "password" : "email"} placeholder={i === 0 ? "du@beispiel.de" : "••••••••"} style={{ width: "100%", boxSizing: "border-box", padding: "13px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }}/></div>)}
        <button style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", textAlign: "right", marginBottom: 20, fontFamily: "inherit" }}>Passwort vergessen?</button>
        <button onClick={() => { setOnboardStep(0); nav("onboard"); }} style={{ ...S.btn, ...S.btnP }}>Anmelden</button>
        <p style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Noch kein Konto? <button onClick={() => { setOnboardStep(0); nav("onboard"); }} style={{ background: "none", border: "none", color: ACCENT, fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Registrieren</button></p>
      </div>
    </div>
  );

  // ─── About ──────────────────────────────────────────────────────────
  const About = () => (
    <div style={{ height: "100%", background: S.bg, display: "flex", flexDirection: "column" }}>
      <NavH title="Über uns" onBack={() => nav("profile")}/>
      <div style={{ flex: 1, overflow: "auto", padding: "0 24px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 8px" }}>Next<span style={{ color: ACCENT }}>Degree</span></h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.55, margin: 0 }}>Wir helfen Studierenden, bessere Bildungsentscheidungen zu treffen — durch personalisierte Empfehlungen.</p>
        </div>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 12px" }}>Unser Team</h3>
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {[{ name: "Sarah L.", role: "CEO", color: ACCENT }, { name: "Max R.", role: "CTO", color: "#0066DD" }, { name: "Lina K.", role: "Design", color: "#E84393" }].map(m => (
            <div key={m.name} style={{ ...S.card, flex: 1, padding: 14, textAlign: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${m.color}28`, margin: "0 auto 6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: m.color }}>{m.name[0]}</div>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>{m.name}</p><p style={{ margin: "2px 0 0", fontSize: 10, color: "rgba(255,255,255,0.35)" }}>{m.role}</p>
            </div>
          ))}
        </div>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 12px" }}>Kontakt</h3>
        <div style={{ ...S.card, padding: 18, marginBottom: 20 }}>
          {["Dein Name", "E-Mail-Adresse", "Nachricht"].map((l, i) => <div key={l} style={{ marginBottom: 12 }}><input placeholder={l} style={{ width: "100%", boxSizing: "border-box", padding: i === 2 ? "12px 14px 44px" : "11px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 13, fontFamily: "inherit", outline: "none" }}/></div>)}
          <button style={{ ...S.btn, ...S.btnP, fontSize: 13 }}>Nachricht senden</button>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 24 }}>
          {["Twitter", "LinkedIn", "Instagram"].map(s => <span key={s} style={{ padding: "7px 14px", borderRadius: 10, background: "rgba(255,255,255,0.05)", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.45)" }}>{s}</span>)}
        </div>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.4)", margin: "0 0 12px" }}>Häufige Fragen</h3>
        {FAQS.map((f, i) => (
          <button key={i} onClick={() => setExpFaq(expFaq === i ? null : i)} style={{ ...S.card, width: "100%", padding: "14px 16px", marginBottom: 8, cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{f.q}</span><span style={{ color: "rgba(255,255,255,0.25)", transform: expFaq === i ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>›</span></div>
            {expFaq === i && <p style={{ margin: "8px 0 0", fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.55 }}>{f.a}</p>}
          </button>
        ))}
      </div>
    </div>
  );

  const screens = { landing: Landing, onboard: Onboard, swipe: SwipeScreen, results: Results, detail: Detail, explorer: Explorer, profile: Profile, pricing: Pricing, login: Login, about: About };
  const Cur = loading ? LoadingScreen : (screens[screen] || Landing);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#000", padding: 20 }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <div style={S.phone}>
        <StatusBar/>
        <div style={{ height: "calc(100% - 32px)", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, opacity: anim ? 0 : 1, transform: anim ? "scale(0.97)" : "scale(1)", transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)" }}><Cur/></div>
        </div>
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 134, height: 5, borderRadius: 100, background: "rgba(255,255,255,0.25)", zIndex: 200 }}/>
      </div>
    </div>
  );
}
