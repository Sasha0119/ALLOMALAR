import { useState, useMemo, useEffect } from "react";
import { 
  BookOpen, 
  Activity, 
  Orbit, 
  Atom, 
  Dna, 
  Menu, 
  X, 
  Search, 
  Award, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Brain, 
  Clock, 
  Compass, 
  HelpCircle, 
  Trophy, 
  Quote, 
  RotateCcw, 
  Info,
  ChevronRight
} from "lucide-react";
import { SCIENTISTS, CATEGORIES, INVENTIONS_GALLERY, QUIZ_QUESTIONS } from "./data";
import { Scientist, Question } from "./types";

// Dynamic Icon Map helper for Scientists avatars
function ScientistIcon({ name, color = "currentColor", size = 20 }: { name: string; color?: string; size?: number }) {
  switch (name) {
    case "shapes":
      return <Compass color={color} size={size} />;
    case "activity":
      return <Activity color={color} size={size} />;
    case "orbit":
      return <Orbit color={color} size={size} />;
    case "atom":
      return <Atom color={color} size={size} />;
    case "dna":
      return <Dna color={color} size={size} />;
    default:
      return <BookOpen color={color} size={size} />;
  }
}

export default function App() {
  // Navigation & UI States
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("all"); // "all" means empty or default view
  const [realSearchQuery, setRealSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("alphabetical");
  const [selectedScientist, setSelectedScientist] = useState<Scientist | null>(null);
  const [bioTab, setBioTab] = useState<'biografiya' | 'kashfiyotlar' | 'timeline'>('biografiya');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showEasternPrideInfo, setShowEasternPrideInfo] = useState<boolean>(false);

  // Quiz States
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  // Sync scroll on detail opening
  useEffect(() => {
    if (selectedScientist) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedScientist]);

  // Handle scrolling to sections
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Filter & Sort Logic for Scientists
  const filteredScientists = useMemo(() => {
    return SCIENTISTS.filter((scientist) => {
      // Category Match
      const categoryMatch = selectedCategory === "all" || scientist.category === selectedCategory;

      // Search Query Match (search in name, birth place, era, short desc, or inventions)
      const query = realSearchQuery.toLowerCase().trim();
      const textMatch = 
        query === "" ||
        scientist.name.toLowerCase().includes(query) ||
        scientist.titleName.toLowerCase().includes(query) ||
        scientist.birthPlace.toLowerCase().includes(query) ||
        scientist.era.toLowerCase().includes(query) ||
        scientist.shortDesc.toLowerCase().includes(query) ||
        scientist.inventions.some(inv => inv.title.toLowerCase().includes(query) || inv.desc.toLowerCase().includes(query));

      return categoryMatch && textMatch;
    }).sort((a, b) => {
      if (sortBy === "alphabetical") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "chronological") {
        return a.yearsRange.start - b.yearsRange.start;
      } else if (sortBy === "reverse-chronological") {
        return b.yearsRange.start - a.yearsRange.start;
      }
      return 0;
    });
  }, [selectedCategory, realSearchQuery, sortBy]);

  // Live Stats
  const stats = useMemo(() => {
    return {
      totalScientists: SCIENTISTS.length,
      discoveriesCount: SCIENTISTS.reduce((acc, curr) => acc + curr.inventions.length, 0),
      erasCount: Array.from(new Set(SCIENTISTS.map(s => s.era))).length,
      categoriesCount: CATEGORIES.length - 1 // Exclude "all"
    };
  }, []);

  // Quick action from Inventions section to open Scientist
  const handleViewScientistByName = (name: string) => {
    const scientist = SCIENTISTS.find(s => s.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(s.name.toLowerCase()));
    if (scientist) {
      setSelectedScientist(scientist);
      setBioTab('biografiya');
    }
  };

  // Quiz Navigation Handlers
  const handleAnswerSelection = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedAnswer(optionIndex);
    setHasAnswered(true);

    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    if (optionIndex === currentQuestion.correctAnswer) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setHasAnswered(false);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowQuizResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setQuizScore(0);
    setShowQuizResults(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Dynamic Main Header Navbar */}
      <header className="main-header" id="header-top">
        <div className="container navbar">
          <div className="brand-wrapper" onClick={() => scrollToSection("header-top")} style={{ cursor: "pointer" }}>
            <div className="brand-icon">
              <BookOpen size={22} />
            </div>
            <div className="brand-logo">
              <span>ALLOMALAR</span>
              <span className="brand-logo-sub">Ensiklopediyasi</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:block">
            <ul className="nav-links">
              <li className="nav-item" onClick={() => scrollToSection("header-top")}>Asosiy</li>
              <li className="nav-item" onClick={() => scrollToSection("allomalar-paneli")}>Olimlar</li>
              <li className="nav-item" onClick={() => scrollToSection("kashfiyotlar")}>Kashfiyotlar</li>
              <li className="nav-item" onClick={() => scrollToSection("chronology")}>Zamonlar Tarmog'i</li>
              <li className="nav-item" onClick={() => scrollToSection("quiz-section")}>Bilim Testi</li>
            </ul>
          </nav>

          {/* Quick Nav Search */}
          <div className="nav-search-bar">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Allomalarni izlash..." 
              className="nav-search-input"
              value={realSearchQuery}
              onChange={(e) => {
                setRealSearchQuery(e.target.value);
                scrollToSection("allomalar-paneli");
              }}
            />
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            id="mobile-toggle-btn"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="mobile-nav-menu-box md:hidden">
            <ul className="mobile-nav-link-list">
              <li className="mobile-nav-item" onClick={() => scrollToSection("header-top")}>Asosiy</li>
              <li className="mobile-nav-item" onClick={() => scrollToSection("allomalar-paneli")}>Olimlar galereyasi</li>
              <li className="mobile-nav-item" onClick={() => scrollToSection("kashfiyotlar")}>Buyuk kashfiyotlar</li>
              <li className="mobile-nav-item" onClick={() => scrollToSection("chronology")}>Zamonlar tizimi</li>
              <li className="mobile-nav-item" onClick={() => scrollToSection("quiz-section")}>Ensiklopedik Viktorina</li>
            </ul>
            <div className="mobile-search-wrapper">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Tezkor qidiruv..." 
                className="mobile-search-input"
                value={realSearchQuery}
                onChange={(e) => setRealSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <section className="hero-section" id="asosiy">
          <div className="hero-background-decor"></div>
          <div className="container hero-layout">
            <div className="hero-content-block">
              <div className="hero-badge">
                <Sparkles size={14} /> Buyuk ma'rifat va ilm xazinasi
              </div>
              <h1 className="hero-title">
                Insoniyat sivilizatsiyasini <span>yoritgan</span> buyuk siymolar hayoti
              </h1>
              <p className="hero-desc">
                Sharq va G'arb fan daho'larining hayot yo'li, kashfiyotlari, buyuk asarlari va ilmiy merosi to'liq jamlangan darslik-ensiklopediya. Allomalar qoldirgan meros bilan yaqindan tanishing.
              </p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => scrollToSection("allomalar-paneli")}>
                  Ensiklopediya kirish <ChevronRight size={18} />
                </button>
                <button className="btn-secondary" onClick={() => scrollToSection("quiz-section")}>
                  Bilimni sinash <Clock size={16} />
                </button>
              </div>
            </div>

            {/* Live Stats Board */}
            <div className="hero-stats">
              <div className="stat-box">
                <span className="stat-number">{stats.totalScientists}+</span>
                <span className="stat-label">Buyuk allomalar</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">{stats.discoveriesCount}+</span>
                <span className="stat-label">Inqilobiy kashfiyotlar</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">{stats.erasCount}</span>
                <span className="stat-label">Tarixiy davrlar</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">{stats.categoriesCount} ta</span>
                <span className="stat-label">Keng ilmiy sohalar</span>
              </div>
            </div>
          </div>
        </section>

        {/* Scientific Categories Switcher Row */}
        <section className="container py-12" id="allomalar-paneli" style={{ paddingTop: "70px" }}>
          <div className="section-header">
            <h2 className="section-title">Fan Sohasi Bo'yicha Bo'limlar</h2>
            <p className="section-desc">Tarixiy allomalarimizni muayyan fan sohalari hamda davrlar bo'yicha saralab tahlil eting.</p>
          </div>

          <div className="categories-container" id="category-tabs-group">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`category-tab ${selectedCategory === cat.id ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Interactive pride component for Central Asian Eastern Renaissance */}
          <div className="allomalari-jumbotron">
            <div className="jumbo-content">
              <span className="jumbo-badge">Sharq Renessansi faxri</span>
              <h3 className="jumbo-title">Markaziy Osiyo — Islom Oltin Davri markazi</h3>
              <p className="jumbo-text">
                O'rta asrlarda IX-XII va XIV-XV asrlarda yashab ijod etgan o'zbek allomalari (Xorazmiy, Ibn Sino, Beruniy va Ulug'bek) jahon fanining rivojiga poydevor qo'yishgan. Algebra fanining mustaqil shakllanishi, Yer xaritasining takomillashishi va Tibbiyot qonunlari aynan shu zaminda tug'ilgan.
              </p>
              <div>
                <button 
                  className="btn-primary" 
                  style={{ fontSize: "13px", padding: "10px 20px" }}
                  onClick={() => {
                    setSelectedCategory("sharq-uygonish");
                    setShowEasternPrideInfo(!showEasternPrideInfo);
                  }}
                  id="jumbo-explore-btn"
                >
                  {showEasternPrideInfo ? "Ma'lumotni yopish" : "Markaziy Osiyo allomalarini filtrlash"}
                </button>
              </div>
            </div>
            <div className="jumbo-illustrations">
              <div className="map-outline-card">
                <div className="map-icon-header">🕌</div>
                <h4 className="map-title">Movarounnahr maktabi</h4>
                <p className="map-sub">Samarqand, Buxoro, Urganch va Termiz ilmiy akademiyalari</p>
              </div>
            </div>
          </div>

          {/* Search hub bar (Search Input and Sort Filter dropdown) */}
          <div className="search-hub-bar" id="search-filter-controls">
            <div className="search-field-wrapper">
              <span className="search-field-icon">
                <Search size={20} />
              </span>
              <input 
                type="text" 
                className="search-main-input"
                placeholder="Olim nomi, kashfiyoti yoki kalit so'z bo'yicha izlang..."
                value={realSearchQuery}
                onChange={(e) => setRealSearchQuery(e.target.value)}
              />
              {realSearchQuery && (
                <button 
                  onClick={() => setRealSearchQuery("")} 
                  style={{ position: 'absolute', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#999' }}
                >
                  X
                </button>
              )}
            </div>

            <div className="sort-dropdown-wrapper">
              <span className="sort-label">Sinfga ajratish:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="sort-select"
                aria-label="Loyihani saralash"
              >
                <option value="alphabetical">Alfavit tartibida (A-Z)</option>
                <option value="chronological">Xronologik (Eng qadimgidan boshlab)</option>
                <option value="reverse-chronological">Katta yillardan boshlab</option>
              </select>
            </div>
          </div>

          {/* Scientists Grid Display */}
          {filteredScientists.length > 0 ? (
            <div className="scientists-grid">
              {filteredScientists.map((s) => (
                <article key={s.id} className="scientist-card" id={`card-${s.id}`}>
                  <div className="card-header-accent" style={{ backgroundColor: s.iconColor }}></div>
                  <div className="card-body">
                    <div className="card-meta-row">
                      <div className="card-avatar-bullet">
                        <ScientistIcon name={s.avatarIcon} color={s.iconColor} size={22} />
                      </div>
                      <span className="card-era-tag">{s.era}</span>
                    </div>

                    <h3 className="card-title">{s.name}</h3>
                    <div className="card-birth-years">
                      <Calendar size={13} /> {s.birthDeath}
                    </div>

                    <p className="card-desc">{s.shortDesc}</p>

                    <div className="card-specs">
                      <span className="card-location">
                        <MapPin size={12} /> {s.birthPlace}
                      </span>
                      <button 
                        className="card-action-btn"
                        onClick={() => {
                          setSelectedScientist(s);
                          setBioTab('biografiya');
                        }}
                        id={`btn-detail-${s.id}`}
                      >
                        Batafsil ma'lumot
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <h3 className="empty-title">Allomalar topilmadi</h3>
              <p className="empty-desc">
                Siz kiritgan "<strong>{realSearchQuery}</strong>" qidiruv so'rovi bo'yicha hech qanday ma'lumot topilmadi. Qidiruv so'zini kamaytiring yoki boshqa sohani tanlang.
              </p>
              <button className="btn-primary" onClick={() => { setRealSearchQuery(""); setSelectedCategory("all"); }} id="empty-clear-btn">
                Barcha allomalarga qaytish
              </button>
            </div>
          )}
        </section>

        {/* Purchase/Inventions Gallery Showcase Section */}
        <section className="discoveries-gallery-section" id="kashfiyotlar">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Buyuk Kashfiyot va G'oyalar Galereyasi</h2>
              <p className="section-desc">Allomalarning dunyoni o'zgartirgan kashfiyotlariga tezkor ekskursiya.</p>
            </div>

            <div className="gallery-grid" id="discoveries-gallery">
              {INVENTIONS_GALLERY.map((inv) => (
                <div key={inv.id} className="gallery-card" onClick={() => handleViewScientistByName(inv.discoverer)} style={{ cursor: 'pointer' }}>
                  <div className="gallery-field">{inv.field}</div>
                  <h3 className="gallery-title">{inv.title}</h3>
                  <p className="gallery-desc">{inv.desc}</p>
                  <div className="gallery-author">
                    <Award size={14} color="#B59410" /> Muallif: {inv.discoverer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chronological Unified Timeline Section */}
        <section className="centuries-timeline-section" id="chronology">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Ilmiy Davrlar Va Zamonlar Bog'liqligi</h2>
              <p className="section-desc">Turli asrlarda ilm-fan ravonligini ta'minlagan davrlar va allomalar o'zaro bog'liqligi xronologiyasi.</p>
            </div>

            <div className="timeline-interactive-path" id="historical-timeline-path">
              
              <div className="timeline-checkpoint" onClick={() => { setSelectedCategory("sharq-uygonish"); scrollToSection("allomalar-paneli"); }}>
                <div className="timeline-bullet"></div>
                <h3 className="timeline-era-title">
                  Sharq Oltin va Uyg'onish Davri <span className="timeline-era-century">VIII - XV asrlar</span>
                </h3>
                <p className="timeline-era-desc">
                  Bag'doddagi 'Bayt ul-Hikma' akademiyasi, Samarqand va Buxoroning ko'p tarmoqli oliy ilmiy-dunyoviy madrasalari hamda rasadxonalar rivojlangan davr. Algebra, Trigonometriya va tibbiy anatomiya shakllandi.
                </p>
                <div className="timeline-associated-scientists">
                  <span className="associated-chip"><Compass size={12} /> Al-Xorazmiy</span>
                  <span className="associated-chip"><Activity size={12} /> Ibn Sino</span>
                  <span className="associated-chip"><Orbit size={12} /> Beruniy</span>
                  <span className="associated-chip"><Orbit size={12} /> Mirzo Ulug'bek</span>
                </div>
              </div>

              <div className="timeline-checkpoint" onClick={() => { setSelectedCategory("aniq-fanlar"); scrollToSection("allomalar-paneli"); }}>
                <div className="timeline-bullet"></div>
                <h3 className="timeline-era-title">
                  Yevropa Ilmiy Inqilobi Davri <span className="timeline-era-century">XVI - XVIII asrlar</span>
                </h3>
                <p className="timeline-era-desc">
                  Kopernik, Galiley va Nyutonning ishlari bilan koinot va yer qonunlari matematika tili bilan bayon qilindi. Gidrostatika, mexanika va gravitatsiya qonunlari olamni mexanik ravishda tushunishga yo'l ochdi.
                </p>
                <div className="timeline-associated-scientists">
                  <span className="associated-chip"><Orbit size={12} /> Galileo Galiley</span>
                  <span className="associated-chip"><Atom size={12} /> Isaac Newton</span>
                </div>
              </div>

              <div className="timeline-checkpoint" onClick={() => { setSelectedCategory("tabiiy-fanlar"); scrollToSection("allomalar-paneli"); }}>
                <div className="timeline-bullet"></div>
                <h3 className="timeline-era-title">
                  Yangi va Sanoat Inqiloblari Davri <span className="timeline-era-century">XIX asr</span>
                </h3>
                <p className="timeline-era-desc">
                  Elektromagnetizm nazariyalari, kimyoviy elementlarning kashf qilinishi va biologiya rivojlandi. Tabiiy tanlanish, evolutsiya va tabiat biologiyasining chuqur o'rganilishi biologik fan inqilobini keltirib chiqardi.
                </p>
                <div className="timeline-associated-scientists">
                  <span className="associated-chip"><Dna size={12} /> Charles Darwin</span>
                  <span className="associated-chip"><Atom size={12} /> Marie Curie</span>
                </div>
              </div>

              <div className="timeline-checkpoint" onClick={() => { setSelectedCategory("aniq-fanlar"); scrollToSection("allomalar-paneli"); }}>
                <div className="timeline-bullet"></div>
                <h3 className="timeline-era-title">
                  Zamonaviy Nisbiylik va Kvant Fizikasi Davri <span className="timeline-era-century">XX asr - hozirgi davr</span>
                </h3>
                <p className="timeline-era-desc">
                  Eynshteynning nisbiylik nazariyalari fanni butunlay o'zgartirdi va fazo bilan vaqtni egiluvchan tabiatga ega ekanligini isbotlagan bo'lsa, Tesla AC tok va radioaloqa orqali global tarmoqni boshlab berdi.
                </p>
                <div className="timeline-associated-scientists">
                  <span className="associated-chip"><Atom size={12} /> Albert Einstein</span>
                  <span className="associated-chip"><Atom size={12} /> Nikola Tesla</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Interactive Educational Quiz Applet Widget */}
        <section className="container" id="quiz-section">
          <div className="quiz-widget-card" id="quiz-interaction-block">
            <span className="quiz-badge">Bilimingizni sinang</span>
            <h2 className="quiz-title">Allomalar va Ularning Kashfiyotlari Viktorinasi</h2>
            <p className="quiz-subtitle">
              Siz o'zbek va jahon fanining allomalari, ularning qaysi davrda yashagani va qanday kashfiyotlar qoldirganligini yaxshi bilasizmi? Ushbu 6 ta interaktiv savol orqali buni tekshiring!
            </p>

            {!showQuizResults ? (
              <div className="quiz-box">
                <div className="quiz-counter">
                  Savol: {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
                </div>
                <h3 className="quiz-question-text" id="quiz-question-display">
                  {QUIZ_QUESTIONS[currentQuestionIndex].text}
                </h3>

                <div className="quiz-options-list">
                  {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                    let className = "quiz-option-btn";
                    if (selectedAnswer !== null) {
                      if (idx === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer) {
                        className += " correct";
                      } else if (idx === selectedAnswer) {
                        className += " incorrect";
                      }
                    } else if (selectedAnswer === idx) {
                      className += " selected";
                    }

                    return (
                      <button
                        key={idx}
                        className={className}
                        onClick={() => handleAnswerSelection(idx)}
                        disabled={selectedAnswer !== null}
                      >
                        <span className="quiz-alphabet-badge">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div className={`quiz-feedback-box ${selectedAnswer === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer ? "" : "incorrect-db"}`}>
                    <h4 className="quiz-feedback-title">
                      {selectedAnswer === QUIZ_QUESTIONS[currentQuestionIndex].correctAnswer ? "✓ To'g'ri Javob!" : "✗ Noto'g'ri Javob"}
                    </h4>
                    <p className="quiz-feedback-explanation">
                      {QUIZ_QUESTIONS[currentQuestionIndex].explanation}
                    </p>
                  </div>
                )}

                {hasAnswered && (
                  <div className="quiz-control-row">
                    <button className="btn-primary" onClick={handleNextQuestion} id="quiz-next-btn">
                      {currentQuestionIndex < QUIZ_QUESTIONS.length - 1 ? "Keyingi savol" : "Natijalarni ko'rish"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="quiz-box quiz-score-show">
                <Trophy size={48} color="#B59410" style={{ margin: "0 auto 16px auto" }} />
                <h3 className="score-big">{quizScore} / {QUIZ_QUESTIONS.length}</h3>
                <p className="quiz-question-text">
                  {quizScore === QUIZ_QUESTIONS.length 
                    ? "Siz haqiqiy ensiklopedist va buyuk dahosiz! Barcha javoblaringiz to'liq to'g'ri." 
                    : quizScore >= 3 
                    ? "Yaxshi natija! Allomalaringiz haqida yaxshi bilimga egasiz." 
                    : "Biz hali o'rganadigan narsalar juda ko'p. Allomalarning batafsil biografiyasini qayta o'qib chiqing. "
                  }
                </p>
                <button className="btn-secondary" onClick={resetQuiz} style={{ color: "black", backgroundColor: "white", marginTop: "20px" }} id="quiz-reset-btn">
                  <RotateCcw size={16} /> Qaytadan urinish
                </button>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Slide-over Detailed Biography Sheet Component */}
      <div className={`bio-sidebar-overlay ${selectedScientist ? "open" : ""}`} onClick={() => setSelectedScientist(null)}>
        <div className="bio-sidebar-container" onClick={(e) => e.stopPropagation()}>
          
          {selectedScientist && (
            <>
              {/* Header inside cover */}
              <div className="bio-sidebar-header" style={{ borderBottomColor: selectedScientist.iconColor }}>
                <div className="bio-header-meta">
                  <span className="bio-header-era">{selectedScientist.era}</span>
                  <h2 className="bio-header-title">{selectedScientist.name}</h2>
                  <span className="bio-header-fullname">{selectedScientist.titleName}</span>
                </div>
                <button className="bio-close-btn" onClick={() => setSelectedScientist(null)} aria-label="yopish">
                  <X size={20} />
                </button>
              </div>

              {/* Sidebar content body */}
              <div className="bio-sidebar-body">
                
                {/* Meta details list */}
                <div className="bio-meta-grid">
                  <div className="bio-meta-item">
                    <span className="bio-meta-label">Tug'ilgan va vafot yillari:</span>
                    <span className="bio-meta-value">{selectedScientist.birthDeath}</span>
                  </div>
                  <div className="bio-meta-item">
                    <span className="bio-meta-label">Tug'ilgan hududi:</span>
                    <span className="bio-meta-value">{selectedScientist.birthPlace}</span>
                  </div>
                  <div className="bio-meta-item">
                    <span className="bio-meta-label">Ilmiy yo'nalishi:</span>
                    <span className="bio-meta-value">{selectedScientist.categoryLabel}</span>
                  </div>
                  <div className="bio-meta-item">
                    <span className="bio-meta-label">Daho ramzi:</span>
                    <span className="bio-meta-value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ScientistIcon name={selectedScientist.avatarIcon} color={selectedScientist.iconColor} size={16} /> 
                      {selectedScientist.avatarIcon.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Direct Quote */}
                <div className="bio-quote-box">
                  <Quote size={20} color={selectedScientist.iconColor} style={{ marginBottom: "10px", opacity: 0.8 }} />
                  <p>"{selectedScientist.quote}"</p>
                </div>

                {/* Sub Tab selection with Native Styling */}
                <nav className="bio-sidebar-tabs" aria-label="Biografiya bo'limlari">
                  <button 
                    className={`bio-sidebar-tab ${bioTab === 'biografiya' ? 'active' : ''}`}
                    onClick={() => setBioTab('biografiya')}
                  >
                    Batafsil Biografiya
                  </button>
                  <button 
                    className={`bio-sidebar-tab ${bioTab === 'kashfiyotlar' ? 'active' : ''}`}
                    onClick={() => setBioTab('kashfiyotlar')}
                  >
                    Olgan kashfiyotlari ({selectedScientist.inventions.length})
                  </button>
                  <button 
                    className={`bio-sidebar-tab ${bioTab === 'timeline' ? 'active' : ''}`}
                    onClick={() => setBioTab('timeline')}
                  >
                    Hayot Yo'li
                  </button>
                </nav>

                {/* Conditional rendering for bio biography tabs content */}
                {bioTab === 'biografiya' && (
                  <div className="bio-narrative animated fadeIn">
                    <h3 className="bio-subtitle"><Brain size={18} /> Dunyoga qoldirgan ilmiy izi</h3>
                    {selectedScientist.biography.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                    <div style={{ marginTop: "24px", padding: '16px', background: '#F1F5F9', borderRadius: '8px', fontSize: '13px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <Info size={24} color={selectedScientist.iconColor} style={{ flexShrink: 0 }} />
                      <span>Ushbu allomaning kashfiyotlari hozirgi kunda ham maktab darsliklarida va jahon oliy ta'lim tizimida keng andozada o'rgatiladi.</span>
                    </div>
                  </div>
                )}

                {bioTab === 'kashfiyotlar' && (
                  <div className="bio-narrative animated fadeIn">
                    <h3 className="bio-subtitle"><Sparkles size={18} /> Buyuk kashfiyotlari va ilmiy ishlari</h3>
                    {selectedScientist.inventions.map((inv) => (
                      <section key={inv.id} className="bio-invention-item">
                        <header className="bio-inv-header">
                          <h4 className="bio-inv-title">{inv.title}</h4>
                          <span className="bio-inv-year">{inv.year}</span>
                        </header>
                        <p className="bio-inv-desc">{inv.desc}</p>
                      </section>
                    ))}
                  </div>
                )}

                {bioTab === 'timeline' && (
                  <div className="bio-narrative animated fadeIn">
                    <h3 className="bio-subtitle"><Clock size={18} /> Alloma hayotining eng muhim xronologiyasi</h3>
                    <div className="bio-timeline-wrapper">
                      {selectedScientist.timeline.map((item, idx) => (
                        <div key={idx} className="bio-timeline-item">
                          <div className="bio-timeline-dot"></div>
                          <div className="bio-timeline-year">{item.year}</div>
                          <p className="bio-timeline-event">{item.event}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </>
          )}

        </div>
      </div>

      {/* Majestic Footer area */}
      <footer className="main-footer" id="footer">
        <div className="container footer-grid">
          
          <div className="footer-about">
            <div className="brand-wrapper" style={{ color: "white" }}>
              <div className="brand-icon" style={{ background: "white", color: "var(--color-primary)" }}>
                <BookOpen size={22} />
              </div>
              <div className="brand-logo">
                <span style={{ color: "white" }}>ALLOMALAR</span>
                <span className="brand-logo-sub" style={{ color: "var(--color-secondary)" }}>Ensiklopediyasi</span>
              </div>
            </div>
            <p className="footer-desc">
              Ushbu platforma yosh avlod va barcha ilm ixlosmandlarini buyuk ajdodlarimiz hamda kashfiyotchilarning hayot maktablari bilan tanishtirib boruvchi milliy interaktiv ma'rifat manbaidir.
            </p>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Tezkor Ma'lumotlar</h4>
            <ul className="footer-links">
              <li className="footer-link-item" onClick={() => { setSelectedCategory("sharq-uygonish"); scrollToSection("allomalar-paneli"); }}>Sharq Uyg'onish allomalari</li>
              <li className="footer-link-item" onClick={() => { setSelectedCategory("aniq-fanlar"); scrollToSection("allomalar-paneli"); }}>Aniq fanlar daholari</li>
              <li className="footer-link-item" onClick={() => { setSelectedCategory("tabiiy-fanlar"); scrollToSection("allomalar-paneli"); }}>Kimyo va Tabiatshunoslik</li>
              <li className="footer-link-item" onClick={() => { setSelectedCategory("ijtimoiy-gumanitar"); scrollToSection("allomalar-paneli"); }}>Falsafa & Tibbiyot</li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Ma'rifiy Shior</h4>
            <p className="footer-desc" style={{ fontStyle: "italic", borderLeft: "2px solid var(--color-secondary)", paddingLeft: "12px" }}>
              "Assalomu alaykum, ilmga tashna dillar! Kuch — bilim va adolatdadir." <br />
              <strong style={{ color: "var(--color-secondary)", fontStyle: "normal", fontSize: '12px' }}>— Amir Temur ko'rsatmasi</strong>
            </p>
          </div>

        </div>

        <div className="container footer-bottom">
          <span className="footer-bottom-text">
            © {new Date().getFullYear()} Mashhur Olimlar Ensiklopediyasi. Barcha huquqlar himoyalangan.
          </span>
          <span className="footer-bottom-text" style={{ fontStyle: "italic" }}>
            Loyiha ilm va ta'lim tarbiyani qo'llab-quvvatlash maqsadida yaratildi.
          </span>
        </div>
      </footer>
    </div>
  );
}
