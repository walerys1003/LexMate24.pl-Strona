import { Hono } from 'hono'

const app = new Hono()

const PAGE = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>LexMate24.AI — Prawo dla każdego. 24/7.</title>
<meta name="description" content="LexMate24.AI — ekosystem czterech autonomicznych narzędzi AI (Długomat, Mandatomat, Rozwodomat, Alimentomat), które działają jak cyfrowi prawnicy, dostępne 24/7. Każde pismo z przypisami do konkretnych przepisów." />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=JetBrains+Mono:wght@300;400;500;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="/static/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/static/lexmate.css">
</head>
<body>

<!-- ╔══════════════════════════ NAV ══════════════════════════╗ -->
<nav class="nav">
  <div class="nav-inner">
    <a href="#top" class="brand">
      <span class="brand-mark">§</span>
      <span class="brand-name">LexMate<span class="brand-24">24</span>.<span class="brand-ai">AI</span></span>
    </a>
    <ul class="nav-links">
      <li><a href="#manifest">Manifest</a></li>
      <li><a href="#skala">Skala</a></li>
      <li><a href="#ekosystem">Ekosystem</a></li>
      <li><a href="#technologia">Technologia</a></li>
      <li><a href="#zalozyciel">Założyciel</a></li>
    </ul>
    <div class="nav-status">
      <span class="dot-live"></span>
      <span class="status-text">DZIAŁA <span class="mono">24/7</span></span>
      <span class="clock mono" id="clock">—</span>
    </div>
  </div>
</nav>

<!-- ╔══════════════════════════ HERO ══════════════════════════╗ -->
<section class="hero" id="top">
  <div class="hero-grid">
    <div class="hero-meta hero-meta-left">
      <div class="meta-block">
        <span class="meta-label">Dossier</span>
        <span class="meta-val">LEXM-24-2026/Ω</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Wydanie</span>
        <span class="meta-val">Vol. I · Q4 2026</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Klasyfikacja</span>
        <span class="meta-val">Publiczna · Otwarta</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Status</span>
        <span class="meta-val"><span class="dot-live"></span> In development</span>
      </div>
    </div>

    <div class="hero-center">
      <div class="hero-eyebrow">
        <span class="brackets">[</span>
        <span>Legal-Tech · AI Sovereignty · Rzeczpospolita Polska</span>
        <span class="brackets">]</span>
      </div>

      <h1 class="hero-title">
        Sprawiedliwość<br>
        <em>nie może być</em><br>
        <span class="luxury">luksusem.</span>
      </h1>

      <p class="hero-lede">
        <span class="dropcap">L</span>exMate<sup class="mono">24</sup> to ekosystem czterech autonomicznych narzędzi AI,
        które działają jak <em>cyfrowi prawnicy</em> — dostępne w kieszeni każdego Polaka,
        każdego dnia, o każdej godzinie. <strong>Każde pismo</strong> wygenerowane przez nasze AI
        zawiera <strong>przypisy do konkretnych przepisów</strong>. Koniec z „czarną skrzynką".
      </p>

      <div class="hero-cta-row">
        <a href="#ekosystem" class="cta-primary">
          <span>Zobacz ekosystem</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
        <a href="#manifest" class="cta-ghost">Czytaj manifest →</a>
      </div>

      <div class="hero-counters">
        <div class="counter">
          <div class="counter-num mono" data-target="14932481">0</div>
          <div class="counter-lbl">spraw rocznie w sądach powszechnych</div>
        </div>
        <div class="counter">
          <div class="counter-num mono" data-target="1450000">0</div>
          <div class="counter-lbl">nakazów zapłaty w 2025</div>
        </div>
        <div class="counter">
          <div class="counter-num mono" data-target="1300000">0</div>
          <div class="counter-lbl">wykroczeń CANARD 2025</div>
        </div>
        <div class="counter">
          <div class="counter-num mono" data-target="60000">0</div>
          <div class="counter-lbl">rozwodów rocznie</div>
        </div>
      </div>
    </div>

    <div class="hero-meta hero-meta-right">
      <div class="constellation" aria-hidden="true">
        <svg viewBox="0 0 320 460" width="100%" height="100%">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#C8A961" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#C8A961" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="160" cy="230" r="60" fill="url(#glow)"/>
          <circle cx="160" cy="230" r="22" fill="#0A0A0B" stroke="#C8A961" stroke-width="1.2"/>
          <text x="160" y="234" text-anchor="middle" fill="#C8A961" font-family="Instrument Serif" font-size="20" font-style="italic">§</text>
          <text x="160" y="280" text-anchor="middle" fill="#F4F1EA" font-family="JetBrains Mono" font-size="9" letter-spacing="2">LEXMATE 24</text>

          <line x1="160" y1="230" x2="80" y2="110" stroke="#D62828" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.7"/>
          <line x1="160" y1="230" x2="240" y2="110" stroke="#3B5BDB" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.7"/>
          <line x1="160" y1="230" x2="80" y2="360" stroke="#7B2D3F" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.7"/>
          <line x1="160" y1="230" x2="240" y2="360" stroke="#3F6B2B" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.7"/>

          <g class="node-pulse"><circle cx="80" cy="110" r="10" fill="#D62828"/><circle cx="80" cy="110" r="14" fill="none" stroke="#D62828" stroke-width="0.5" opacity="0.5"/></g>
          <g class="node-pulse" style="animation-delay:.3s"><circle cx="240" cy="110" r="10" fill="#3B5BDB"/><circle cx="240" cy="110" r="14" fill="none" stroke="#3B5BDB" stroke-width="0.5" opacity="0.5"/></g>
          <g class="node-pulse" style="animation-delay:.6s"><circle cx="80" cy="360" r="10" fill="#7B2D3F"/><circle cx="80" cy="360" r="14" fill="none" stroke="#7B2D3F" stroke-width="0.5" opacity="0.5"/></g>
          <g class="node-pulse" style="animation-delay:.9s"><circle cx="240" cy="360" r="10" fill="#3F6B2B"/><circle cx="240" cy="360" r="14" fill="none" stroke="#3F6B2B" stroke-width="0.5" opacity="0.5"/></g>

          <text x="80" y="92" text-anchor="middle" fill="#F4F1EA" font-family="JetBrains Mono" font-size="8" letter-spacing="1.5">MANDATOMAT</text>
          <text x="240" y="92" text-anchor="middle" fill="#F4F1EA" font-family="JetBrains Mono" font-size="8" letter-spacing="1.5">DŁUGOMAT</text>
          <text x="80" y="382" text-anchor="middle" fill="#F4F1EA" font-family="JetBrains Mono" font-size="8" letter-spacing="1.5">ROZWODOMAT</text>
          <text x="240" y="382" text-anchor="middle" fill="#F4F1EA" font-family="JetBrains Mono" font-size="8" letter-spacing="1.5">ALIMENTOMAT</text>
        </svg>
      </div>

      <div class="meta-block">
        <span class="meta-label">Cytaty AI</span>
        <span class="meta-val">100% z przypisami</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Czas pisma</span>
        <span class="meta-val">~ 12 min</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Koszt prawnika klasycznie</span>
        <span class="meta-val mono">~ 7 000 zł</span>
      </div>
      <div class="meta-block">
        <span class="meta-label">Koszt z AI</span>
        <span class="meta-val mono accent-gold">— ułamek</span>
      </div>
    </div>
  </div>

  <div class="ticker">
    <div class="ticker-track">
      <span>§ KPC art. 339</span><span>·</span>
      <span>§ KRO art. 135</span><span>·</span>
      <span>§ PoRD § 92</span><span>·</span>
      <span>§ KK art. 286</span><span>·</span>
      <span>RAG · OCR · ePUAP · CEPiK · CANARD</span><span>·</span>
      <span>§ KPC art. 339</span><span>·</span>
      <span>§ KRO art. 135</span><span>·</span>
      <span>§ PoRD § 92</span><span>·</span>
      <span>§ KK art. 286</span><span>·</span>
      <span>RAG · OCR · ePUAP · CEPiK · CANARD</span><span>·</span>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ MANIFEST ══════════════════════════╗ -->
<section class="manifest" id="manifest">
  <div class="section-head">
    <span class="section-no mono">CZĘŚĆ I</span>
    <span class="section-tit">Manifest</span>
  </div>

  <div class="manifest-body">
    <h2 class="manifest-h">
      <em>Prawo</em> w Polsce<br>
      stało się <span class="strike">przywilejem</span><br>
      <span class="luxury">majętnych</span>.
    </h2>
    <p class="manifest-lede">
      Zbyt wielu ludzi przegrywa swoje sprawy — nie dlatego, że nie mają racji,
      ale dlatego, że nie mają pieniędzy, czasu albo wiedzy, żeby się obronić.
      Technologia w 2026 roku jest na takim etapie, że <strong>możemy to wreszcie zmienić</strong>.
    </p>

    <div class="manifest-paragraphs">
      <article class="para">
        <span class="para-num">§ 1.</span>
        <p>Każdy obywatel ma prawo do skutecznej obrony przed nakazem zapłaty, mandatem, dochodzeniem roszczeń alimentacyjnych i procesem rozwodowym — <em>bez względu</em> na status materialny.</p>
      </article>
      <article class="para">
        <span class="para-num">§ 2.</span>
        <p>Sztuczna inteligencja użyta w służbie prawa nie może być „czarną skrzynką". Każde wygenerowane pismo musi zawierać <strong>weryfikowalne cytaty</strong> aktów prawnych i orzecznictwa.</p>
      </article>
      <article class="para">
        <span class="para-num">§ 3.</span>
        <p>Dostęp do narzędzi prawnych musi być <strong>natychmiastowy</strong> — niedostępność prawnika o 23:00 w piątek nie może decydować o losie człowieka.</p>
      </article>
      <article class="para">
        <span class="para-num">§ 4.</span>
        <p>Technologia ma <em>wzmacniać</em> rolę człowieka — radcy prawnego, sędziego, obywatela — nie zastępować jej. Każde nasze narzędzie pracuje pod nadzorem ekspertów prawa.</p>
      </article>
    </div>

    <div class="manifest-sign">
      <div class="sign-line"></div>
      <div class="sign-name">— Tomasz Kotliński</div>
      <div class="sign-title">Founder &amp; Chairman, LexMate24.AI · Poznań 2026</div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ SKALA ══════════════════════════╗ -->
<section class="skala" id="skala">
  <div class="section-head light">
    <span class="section-no mono">CZĘŚĆ II</span>
    <span class="section-tit">Skala problemu · maj 2026</span>
  </div>

  <div class="skala-grid">
    <div class="skala-card big" style="--accent:#0A0A0B">
      <span class="card-tag mono">SĄDY POWSZECHNE</span>
      <div class="card-num">14,9<span class="card-unit">mln</span></div>
      <div class="card-desc">spraw rocznie wpływa do polskich sądów powszechnych. Każda to czyjeś życie, dom, dziecko, oszczędności.</div>
    </div>
    <div class="skala-card" style="--accent:#D62828">
      <span class="card-tag mono">E-SĄD LUBLIN</span>
      <div class="card-num">1,45<span class="card-unit">mln</span></div>
      <div class="card-desc">nakazów zapłaty wydanych w 2025. Większość ludzi nie wie, że może się sprzeciwić w 14 dni.</div>
    </div>
    <div class="skala-card" style="--accent:#3B5BDB">
      <span class="card-tag mono">KRD</span>
      <div class="card-num">2,0<span class="card-unit">mln</span></div>
      <div class="card-desc">Polaków figuruje w Krajowym Rejestrze Dłużników. Łączne zadłużenie: <strong class="mono">42,8 mld zł</strong>.</div>
    </div>
    <div class="skala-card" style="--accent:#3F6B2B">
      <span class="card-tag mono">CANARD 2025</span>
      <div class="card-num">1,3<span class="card-unit">mln</span></div>
      <div class="card-desc">wykroczeń drogowych zarejestrowanych elektronicznie. Wzrost <strong>+26%</strong> r/r — coraz więcej mandatów.</div>
    </div>
    <div class="skala-card" style="--accent:#7B2D3F">
      <span class="card-tag mono">ROZWODY</span>
      <div class="card-num">60<span class="card-unit">tys.</span></div>
      <div class="card-desc">małżeństw rozpada się każdego roku. Średni czas: <strong>18 miesięcy</strong>. Średni koszt prawnika: <strong class="mono">7 000 zł</strong>.</div>
    </div>
    <div class="skala-card" style="--accent:#C8A961">
      <span class="card-tag mono">ALIMENTY · ŚREDNIA</span>
      <div class="card-num">1 479<span class="card-unit">zł</span></div>
      <div class="card-desc">średnia zasądzona kwota miesięcznie. Tysiące rodziców <em>latami</em> walczy, bo nie stać ich na prawnika.</div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ EKOSYSTEM INTRO ══════════════════════════╗ -->
<section class="eco-intro" id="ekosystem">
  <div class="section-head">
    <span class="section-no mono">CZĘŚĆ III</span>
    <span class="section-tit">Ekosystem · cztery filary</span>
  </div>

  <div class="eco-intro-body">
    <h2 class="eco-h">
      Cztery autonomiczne<br>
      <em>cyfrowe kancelarie</em>.<br>
      <span class="luxury">Jeden ekosystem.</span>
    </h2>
    <p class="eco-lede">
      Każdy produkt to wyspecjalizowany model RAG osadzony na konkretnym akcie prawnym
      (KPC, PoRD, KRO) wzbogacony o orzecznictwo SN. Generuje pisma z przypisami,
      które prawnik może zweryfikować w 30 sekund.
    </p>
    <div class="eco-nav">
      <a href="#dlugomat" class="eco-pill" style="--c:#3B5BDB"><span class="pill-no">§ I</span> Długomat</a>
      <a href="#mandatomat" class="eco-pill" style="--c:#D62828"><span class="pill-no">§ II</span> Mandatomat</a>
      <a href="#rozwodomat" class="eco-pill" style="--c:#7B2D3F"><span class="pill-no">§ III</span> Rozwodomat</a>
      <a href="#alimentomat" class="eco-pill" style="--c:#3F6B2B"><span class="pill-no">§ IV</span> Alimentomat</a>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ § I — DŁUGOMAT ══════════════════════════╗ -->
<section class="product" id="dlugomat" style="--accent:#3B5BDB;--accent-soft:#1E3A8A;--accent-tint:#0e1834">
  <div class="product-grid">
    <div class="product-left">
      <div class="product-meta">
        <span class="product-no">§ I</span>
        <span class="product-domain mono">dlugomat.pl</span>
        <span class="product-status mono"><span class="dot-live"></span> IN DEVELOPMENT</span>
      </div>
      <h3 class="product-title">
        Długomat<br>
        <em class="product-sub">Twoja tarcza w walce z długami.</em>
      </h3>
      <p class="product-lede">
        Dostajesz nakaz zapłaty za dług, o którym pierwszy raz słyszysz?
        Długomat analizuje <strong>przeterminowanie</strong>, <strong>brak doręczenia</strong>,
        <strong>nieprawidłowości formalne</strong> i generuje sprzeciw z przypisami do KPC —
        gotowy do wysłania przez ePUAP.
      </p>

      <div class="product-stats">
        <div class="ps"><span class="mono ps-n">1,45M</span><span class="ps-l">nakazów / rok</span></div>
        <div class="ps"><span class="mono ps-n">2M</span><span class="ps-l">dłużników w KRD</span></div>
        <div class="ps"><span class="mono ps-n">42,8 mld</span><span class="ps-l">PLN zadłużenia</span></div>
        <div class="ps"><span class="mono ps-n">488 dni</span><span class="ps-l">do przedawnienia</span></div>
      </div>

      <div class="product-ai">
        <span class="ai-tag mono">⟡ FUNKCJE AI</span>
        <ul class="ai-list">
          <li><strong>RAG na KPC + orzecznictwie SN</strong> — model retrieval-augmented przeszukuje pełen Kodeks Postępowania Cywilnego + 12 lat orzeczeń Sądu Najwyższego, cytując konkretne sygnatury.</li>
          <li><strong>OCR pism sądowych</strong> — Vision-LLM rozpoznaje nakaz zapłaty, list od komornika, raport BIK z fotografii lub PDF, automatycznie ekstrahując sygnaturę, kwotę, datę i strony.</li>
          <li><strong>Auto-validation przedawnienia</strong> — silnik liczy bieg terminów zgodnie z art. 118–125 KC, wykrywa przerwy biegu, zawieszenia, uznania długu.</li>
          <li><strong>Generator sprzeciwu</strong> — tworzy pismo procesowe z numeracją paragrafów, przypisami i polami do uzupełnienia. Wysyłka <strong>ePUAP</strong> jednym kliknięciem.</li>
          <li><strong>Detector nieprawidłowości</strong> — wykrywa brak prawidłowego doręczenia, błędną właściwość sądu, niewykonanie obowiązku informacyjnego windykatora (art. 5 RODO).</li>
        </ul>
      </div>
    </div>

    <div class="product-right">
      <div class="device-frame">
        <div class="device-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="device-url mono">https://dlugomat.pl</span>
        </div>
        <picture>
          <source srcset="/assets/dlugomat.avif" type="image/avif">
          <source srcset="/assets/dlugomat.webp" type="image/webp">
          <img src="/assets/dlugomat.png" alt="Długomat interfejs" width="1024" height="496" loading="lazy" decoding="async">
        </picture>
      </div>

      <div class="ai-doc">
        <div class="doc-head">
          <span class="doc-tag mono">⟡ WYGENEROWANO PRZEZ AI · WERYFIKOWALNE</span>
          <span class="doc-time mono">00:11:47</span>
        </div>
        <div class="doc-title">Sprzeciw od nakazu zapłaty</div>
        <div class="doc-sub mono">Sygn. akt: Nc-e 1894221/25</div>
        <div class="doc-body">
          <p>Na podstawie <a class="cite" data-n="1">art. 480 § 1 KPC</a> wnoszę sprzeciw od nakazu zapłaty wydanego przez Sąd Rejonowy Lublin-Zachód w dniu <span class="hl">14.03.2025 r.</span>, doręczonego pozwanej w dniu <span class="hl">22.04.2025 r.</span></p>
          <p>Powództwo jest <strong>przedawnione</strong> — roszczenie z umowy pożyczki z <span class="hl">07.05.2018</span>, termin wymagalności <span class="hl">07.05.2019</span>. Zgodnie z <a class="cite" data-n="2">art. 118 KC</a> termin przedawnienia upłynął <span class="hl">07.05.2022</span>.</p>
          <p>Nadto powód nie wykonał obowiązku informacyjnego wynikającego z <a class="cite" data-n="3">art. 5 RODO</a> oraz <a class="cite" data-n="4">art. 13 ust. 1 RODO</a>.</p>
        </div>
        <div class="doc-foot">
          <div class="cite-line"><sup>1</sup> Ustawa z dn. 17.11.1964 — Kodeks Postępowania Cywilnego</div>
          <div class="cite-line"><sup>2</sup> Ustawa z dn. 23.04.1964 — Kodeks Cywilny</div>
          <div class="cite-line"><sup>3</sup> Rozporządzenie 2016/679 RODO</div>
          <div class="cite-line"><sup>4</sup> Rozporządzenie 2016/679 RODO art. 13</div>
        </div>
      </div>

      <div class="product-stack mono">
        <span>RAG · KPC</span><span>OCR Vision</span><span>ePUAP</span><span>Next.js 15</span><span>Postgres + pgvector</span>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ § II — MANDATOMAT ══════════════════════════╗ -->
<section class="product alt" id="mandatomat" style="--accent:#D62828;--accent-soft:#8B1212;--accent-tint:#2a0e0e">
  <div class="product-grid reverse">
    <div class="product-right">
      <div class="device-frame">
        <div class="device-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="device-url mono">https://mandatomat.pl</span>
        </div>
        <picture>
          <source srcset="/assets/mandatomat.avif" type="image/avif">
          <source srcset="/assets/mandatomat.webp" type="image/webp">
          <img src="/assets/mandatomat.png" alt="Mandatomat interfejs" width="1024" height="496" loading="lazy" decoding="async">
        </picture>
      </div>

      <div class="ai-doc">
        <div class="doc-head">
          <span class="doc-tag mono">⟡ ANALIZA EXIF + GEO · 4 WARIANTY ODWOŁANIA</span>
          <span class="doc-time mono">00:04:22</span>
        </div>
        <div class="doc-title">Odwołanie od mandatu</div>
        <div class="doc-sub mono">CANARD · ID 04-K-44291/26</div>
        <div class="doc-body">
          <p>Na podstawie <a class="cite" data-n="1">art. 92a § 1 PoRD</a> kwestionuję prawidłowość pomiaru prędkości urządzeniem fotoradarowym o nr <span class="hl">XXXXX</span> w dniu <span class="hl">12:31:42 22.05.2025</span>.</p>
          <p>Analiza metadanych EXIF zdjęcia wykazała <strong>niezgodność GPS o 32 m</strong> względem deklarowanej lokalizacji pomiaru — co stanowi naruszenie <a class="cite" data-n="2">§ 4 ust. 2 Rozp. MI</a> w sprawie kontroli ruchu drogowego.</p>
          <p>Dodatkowo: znak D-42 (teren zabudowany) jest <strong>niewłaściwie oznakowany</strong> — odległość od poprzedniego znaku przekracza dopuszczalną normę 50 m (<a class="cite" data-n="3">§ 17 Rozp. MI</a>).</p>
        </div>
        <div class="doc-foot">
          <div class="cite-line"><sup>1</sup> Ustawa z dn. 20.06.1997 — Prawo o Ruchu Drogowym</div>
          <div class="cite-line"><sup>2</sup> Rozp. MI z dn. 17.09.2003</div>
          <div class="cite-line"><sup>3</sup> Rozp. MI z dn. 03.07.2003</div>
        </div>
      </div>

      <div class="product-stack mono">
        <span>RAG · PoRD</span><span>EXIF + GPS</span><span>CANARD API</span><span>CEPiK</span><span>Vision-LLM</span>
      </div>
    </div>

    <div class="product-left">
      <div class="product-meta">
        <span class="product-no">§ II</span>
        <span class="product-domain mono">mandatomat.pl</span>
        <span class="product-status mono"><span class="dot-live"></span> IN DEVELOPMENT</span>
      </div>
      <h3 class="product-title">
        Mandatomat<br>
        <em class="product-sub">Sprawiedliwość na drodze.</em>
      </h3>
      <p class="product-lede">
        Większość kierowców płaci mandat „bo tak prościej", nie wiedząc, że
        <strong>często ma realne podstawy do odwołania</strong>. Mandatomat analizuje
        fotoradar, znaki drogowe, lokalizację, błędy formalne — i generuje cztery warianty
        odwołania z przypisami do PoRD.
      </p>

      <div class="product-stats">
        <div class="ps"><span class="mono ps-n">1,3M</span><span class="ps-l">wykroczeń / 2025</span></div>
        <div class="ps"><span class="mono ps-n">+26%</span><span class="ps-l">wzrost r/r</span></div>
        <div class="ps"><span class="mono ps-n">7 dni</span><span class="ps-l">na wniesienie odwołania</span></div>
        <div class="ps"><span class="mono ps-n">4 warianty</span><span class="ps-l">odwołania od mandatu</span></div>
      </div>

      <div class="product-ai">
        <span class="ai-tag mono">⟡ FUNKCJE AI</span>
        <ul class="ai-list">
          <li><strong>EXIF & Metadata Forensics</strong> — ekstrakcja pełnych metadanych zdjęcia z fotoradaru: data, model urządzenia, GPS, exposure. Wykrywa niezgodność lokalizacji i podmianę.</li>
          <li><strong>Geo-validation znaków</strong> — model porównuje rzeczywistą lokalizację pomiaru z bazą znaków drogowych (OpenStreetMap + GDDKiA), wykrywa nieprawidłowe oznakowanie.</li>
          <li><strong>RAG na PoRD + Rozp. MI</strong> — pełny korpus Prawa o Ruchu Drogowym + 4 rozporządzeń wykonawczych z cytowanymi paragrafami.</li>
          <li><strong>CANARD + CEPiK integration</strong> — auto-weryfikacja danych pojazdu i właściciela bez ręcznego wpisywania.</li>
          <li><strong>4 warianty odwołania</strong> — model generuje równocześnie: (1) naruszenie procedury, (2) błąd pomiaru, (3) nieprawidłowe oznakowanie, (4) EXIF & wiarygodność dowodów.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ § III — ROZWODOMAT ══════════════════════════╗ -->
<section class="product" id="rozwodomat" style="--accent:#7B2D3F;--accent-soft:#5a1f2d;--accent-tint:#1f0d12">
  <div class="product-grid">
    <div class="product-left">
      <div class="product-meta">
        <span class="product-no">§ III</span>
        <span class="product-domain mono">rozwodomat.pl</span>
        <span class="product-status mono"><span class="dot-live"></span> IN DEVELOPMENT</span>
      </div>
      <h3 class="product-title">
        Rozwodomat<br>
        <em class="product-sub">Koniec rozdziału. Początek nowego.</em>
      </h3>
      <p class="product-lede">
        Stoisz przed rozwodem i nie masz pojęcia, od czego zacząć? Rozwodomat to
        <strong>empatyczny przewodnik AI</strong> krok po kroku przez najtrudniejszy moment życia —
        pozew, dowody, podział majątku, opieka nad dziećmi, mediacja. Z tonem, który nie rani.
      </p>

      <div class="product-stats">
        <div class="ps"><span class="mono ps-n">60 tys.</span><span class="ps-l">rozwodów / rok</span></div>
        <div class="ps"><span class="mono ps-n">18 mies.</span><span class="ps-l">średni czas</span></div>
        <div class="ps"><span class="mono ps-n">7 000 zł</span><span class="ps-l">średni koszt prawnika</span></div>
        <div class="ps"><span class="mono ps-n">4 etapy</span><span class="ps-l">prowadzenia</span></div>
      </div>

      <div class="product-ai">
        <span class="ai-tag mono">⟡ FUNKCJE AI</span>
        <ul class="ai-list">
          <li><strong>Empathic AI prompting</strong> — model strojony pod kątem komunikacji w kryzysie: nieoceniający, spokojny, bez „prawniczego żargonu". Tone-classifier wykrywa stres użytkownika i dostosowuje rejestr.</li>
          <li><strong>RAG na KRO + KPC + orzecznictwie rodzinnym</strong> — pełen Kodeks Rodzinny i Opiekuńczy plus 15 lat orzeczeń SN i SA w sprawach rodzinnych.</li>
          <li><strong>Step-by-step wizard</strong> — 4-etapowa ścieżka: (1) Rozmowa, (2) Plan, (3) Pisma, (4) Wsparcie. Każdy krok produkuje konkretny artefakt prawny.</li>
          <li><strong>Document templates</strong> — pozew o rozwód, wniosek o zabezpieczenie alimentów, plan opieki, ugoda majątkowa — wszystko z przypisami i polami do uzupełnienia.</li>
          <li><strong>Asset-split calculator</strong> — kalkulator podziału majątku wspólnego z uwzględnieniem nakładów osobistych, dziedziczeń, prezentów (art. 33 KRO).</li>
          <li><strong>Custody Builder</strong> — generator planu opieki nad dziećmi (kalendarz, weekendy, święta, wakacje) z uwzględnieniem ugruntowanej praktyki sądów.</li>
        </ul>
      </div>
    </div>

    <div class="product-right">
      <div class="device-frame">
        <div class="device-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="device-url mono">https://rozwodomat.pl</span>
        </div>
        <picture>
          <source srcset="/assets/rozwodomat.avif" type="image/avif">
          <source srcset="/assets/rozwodomat.webp" type="image/webp">
          <img src="/assets/rozwodomat.jpg" alt="Rozwodomat interfejs" width="1024" height="572" loading="lazy" decoding="async">
        </picture>
      </div>

      <div class="ai-doc">
        <div class="doc-head">
          <span class="doc-tag mono">⟡ EMPATHIC AI · KROK 3/4 · GENEROWANIE PISMA</span>
          <span class="doc-time mono">00:18:03</span>
        </div>
        <div class="doc-title">Pozew o rozwód bez orzekania o winie</div>
        <div class="doc-sub mono">Sąd Okręgowy · Wydział Cywilny Rodzinny</div>
        <div class="doc-body">
          <p>Działając w imieniu własnym, na podstawie <a class="cite" data-n="1">art. 56 § 1 KRO</a> wnoszę o rozwiązanie małżeństwa zawartego w dniu <span class="hl">__.__.____</span> w <span class="hl">______</span> przez rozwód <strong>bez orzekania o winie</strong>.</p>
          <p>Między stronami nastąpił <strong>zupełny i trwały rozkład pożycia</strong> — co potwierdza <a class="cite" data-n="2">post. SN II CKN 348/00</a> przesłanki: brak więzi emocjonalnej, fizycznej i gospodarczej od <span class="hl">~14 miesięcy</span>.</p>
          <p>W trosce o dobro małoletnich dzieci wnoszę o <strong>plan opieki naprzemiennej</strong> 7/7 zgodnie z propozycją załączoną w Custody Builder.</p>
        </div>
        <div class="doc-foot">
          <div class="cite-line"><sup>1</sup> Kodeks Rodzinny i Opiekuńczy z dn. 25.02.1964</div>
          <div class="cite-line"><sup>2</sup> Sąd Najwyższy · II CKN 348/00</div>
        </div>
      </div>

      <div class="product-stack mono">
        <span>RAG · KRO</span><span>Empathic LLM</span><span>Step Wizard</span><span>Asset Split</span><span>Custody Builder</span>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ § IV — ALIMENTOMAT ══════════════════════════╗ -->
<section class="product alt" id="alimentomat" style="--accent:#3F6B2B;--accent-soft:#2D5016;--accent-tint:#0e1a08">
  <div class="product-grid reverse">
    <div class="product-right">
      <div class="device-frame">
        <div class="device-bar">
          <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          <span class="device-url mono">https://alimentomat.pl</span>
        </div>
        <picture>
          <source srcset="/assets/alimentomat.avif" type="image/avif">
          <source srcset="/assets/alimentomat.webp" type="image/webp">
          <img src="/assets/alimentomat.png" alt="Alimentomat interfejs" width="1024" height="496" loading="lazy" decoding="async">
        </picture>
      </div>

      <div class="ai-doc">
        <div class="doc-head">
          <span class="doc-tag mono">⟡ KALKULATOR + POZEW · 7 ŹRÓDEŁ DOCHODU</span>
          <span class="doc-time mono">00:07:14</span>
        </div>
        <div class="doc-title">Pozew o alimenty</div>
        <div class="doc-sub mono">Sąd Rejonowy · Wydział Rodzinny</div>
        <div class="doc-body">
          <p>Na podstawie <a class="cite" data-n="1">art. 133 § 1 KRO</a> w zw. z <a class="cite" data-n="2">art. 135 § 1 KRO</a> wnoszę o zasądzenie od pozwanego alimentów w kwocie <strong class="hl">1 850 zł miesięcznie</strong> na rzecz małoletniej.</p>
          <p>Kalkulacja AI: <em>uzasadnione potrzeby dziecka</em> = <span class="hl">2 480 zł</span> (wyżywienie 620, mieszkanie 510, edukacja 380, zdrowie 290, kultura 250, ubranie 220, oszczędności 210). <em>Możliwości pozwanego</em>: dochód <span class="hl">9 200 zł netto</span> (umowa o pracę + zlecenia) · obciążenie <strong>20%</strong>.</p>
          <p>Średnia kwota zasądzana w 2025: <span class="hl">1 479 zł</span> — żądanie wyższe uzasadnione szczególnymi potrzebami zdrowotnymi (<a class="cite" data-n="3">art. 135 § 2 KRO</a>).</p>
        </div>
        <div class="doc-foot">
          <div class="cite-line"><sup>1</sup> KRO art. 133 — obowiązek alimentacyjny</div>
          <div class="cite-line"><sup>2</sup> KRO art. 135 — zasady zasądzenia</div>
          <div class="cite-line"><sup>3</sup> KRO art. 135 § 2 — usprawiedliwione potrzeby</div>
        </div>
      </div>

      <div class="product-stack mono">
        <span>RAG · KRO</span><span>Income Detector</span><span>Cost Modeler</span><span>Egzekucja</span><span>Pozew Gen.</span>
      </div>
    </div>

    <div class="product-left">
      <div class="product-meta">
        <span class="product-no">§ IV</span>
        <span class="product-domain mono">alimentomat.pl</span>
        <span class="product-status mono"><span class="dot-live"></span> IN DEVELOPMENT</span>
      </div>
      <h3 class="product-title">
        Alimentomat<br>
        <em class="product-sub">Walka o dobro dziecka.</em>
      </h3>
      <p class="product-lede">
        Tysiące rodziców <em>latami</em> walczy o pieniądze dla dzieci, bo nie stać ich na prawnika.
        Alimentomat <strong>oblicza wysokość alimentów</strong> na podstawie KRO, zarobków pozwanego
        i realnych potrzeb dziecka — generuje pozew i pisma egzekucyjne na każdy etap sprawy.
      </p>

      <div class="product-stats">
        <div class="ps"><span class="mono ps-n">1 479 zł</span><span class="ps-l">średnia zasądzona</span></div>
        <div class="ps"><span class="mono ps-n">7 źródeł</span><span class="ps-l">dochodu wykrywanych</span></div>
        <div class="ps"><span class="mono ps-n">12 min</span><span class="ps-l">do gotowego pozwu</span></div>
        <div class="ps"><span class="mono ps-n">3 etapy</span><span class="ps-l">egzekucji</span></div>
      </div>

      <div class="product-ai">
        <span class="ai-tag mono">⟡ FUNKCJE AI</span>
        <ul class="ai-list">
          <li><strong>Inteligentne kalkulacje</strong> — dynamiczne wyliczanie kosztów utrzymania dziecka w oparciu o wiek, region, stan zdrowia, edukację — kalibrowane na realnych orzeczeniach z ostatnich 5 lat.</li>
          <li><strong>Income detector</strong> — analiza 7 źródeł dochodu pozwanego: umowa o pracę, zlecenia, B2B, najem, kapitał, kryptowaluty, świadczenia. Pomaga ujawnić ukrytą część dochodu.</li>
          <li><strong>Pisma tworzone przez AI</strong> — profesjonalny pozew o alimenty lub ich podwyższenie, z pełnym uzasadnieniem, kalkulacją i przypisami do KRO.</li>
          <li><strong>Egzekucja należności</strong> — wsparcie na każdym etapie: wniosek do komornika, klauzula wykonalności, alimenty zaległe, Fundusz Alimentacyjny.</li>
          <li><strong>Cost-of-living modeler</strong> — model GUS + dane regionalne; uzasadnione potrzeby dziecka w wybranym mieście z dokładnością do kategorii wydatku.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ TECHNOLOGIA ══════════════════════════╗ -->
<section class="tech" id="technologia">
  <div class="section-head">
    <span class="section-no mono">CZĘŚĆ IV</span>
    <span class="section-tit">Technologia · Black Box Open</span>
  </div>

  <div class="tech-body">
    <h2 class="tech-h">
      Koniec z<br>
      <span class="strike">„czarną skrzynką"</span><br>
      <em>AI w prawie</em>.
    </h2>
    <p class="tech-lede">
      Każdy generowany fragment pisma ma swoje źródło. Każdy paragraf ma swój przepis.
      Każda liczba ma swój ślad. Architektura RAG (Retrieval-Augmented Generation) gwarantuje,
      że nasze AI <strong>nie zmyśla</strong> — cytuje prawo, które istnieje, dokładnie tak,
      jak je napisał ustawodawca.
    </p>

    <div class="pipeline">
      <div class="step">
        <span class="step-no mono">01</span>
        <span class="step-tag mono">INGEST</span>
        <span class="step-h">Dokument użytkownika</span>
        <span class="step-d">OCR Vision-LLM ekstrahuje treść z PDF, JPG, skanu. Identyfikacja sygnatury, stron, kwot, dat — z confidence score per pole.</span>
      </div>
      <div class="arrow">→</div>
      <div class="step">
        <span class="step-no mono">02</span>
        <span class="step-tag mono">RETRIEVE</span>
        <span class="step-h">Wyszukanie przepisów</span>
        <span class="step-d">Pgvector + hybrid search po embedding KPC, KRO, PoRD, KK i 15 lat orzecznictwa SN. Top-K most relevant passages.</span>
      </div>
      <div class="arrow">→</div>
      <div class="step">
        <span class="step-no mono">03</span>
        <span class="step-tag mono">REASON</span>
        <span class="step-h">Analiza prawna</span>
        <span class="step-d">LLM z chain-of-thought analizuje stan faktyczny, dobiera podstawę prawną, wykrywa luki: przedawnienie, błędy doręczenia, niewłaściwość.</span>
      </div>
      <div class="arrow">→</div>
      <div class="step">
        <span class="step-no mono">04</span>
        <span class="step-tag mono">CITE</span>
        <span class="step-h">Pismo z przypisami</span>
        <span class="step-d">Wygenerowane pismo z numerowanymi cytatami. Każdy paragraf linkuje do dokładnego artykułu — weryfikacja prawnika w 30 sek.</span>
      </div>
      <div class="arrow">→</div>
      <div class="step">
        <span class="step-no mono">05</span>
        <span class="step-tag mono">DELIVER</span>
        <span class="step-h">Wysyłka ePUAP</span>
        <span class="step-d">Podpis profilem zaufanym i wysyłka przez ePUAP — albo eksport do PDF / wydruk z dołączonym zwrotnym potwierdzeniem.</span>
      </div>
    </div>

    <div class="tech-promise">
      <div class="promise">
        <span class="p-icon">⟡</span>
        <span class="p-h">Każdy cytat weryfikowalny</span>
        <span class="p-d">Klikalne przypisy prowadzą do oryginalnego tekstu ustawy w isap.sejm.gov.pl</span>
      </div>
      <div class="promise">
        <span class="p-icon">⟡</span>
        <span class="p-h">Nadzór radcy prawnego</span>
        <span class="p-d">Każdy szablon zaakceptowany przez radcę prawnego z minimum 10-letnim doświadczeniem.</span>
      </div>
      <div class="promise">
        <span class="p-icon">⟡</span>
        <span class="p-h">RODO-first</span>
        <span class="p-d">Pełne szyfrowanie e2e, hosting w UE, brak treningu modeli na danych użytkowników.</span>
      </div>
      <div class="promise">
        <span class="p-icon">⟡</span>
        <span class="p-h">Open source ledger</span>
        <span class="p-d">Każda decyzja AI logowana — użytkownik widzi pełną ścieżkę rozumowania modelu.</span>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ ZAŁOŻYCIEL ══════════════════════════╗ -->
<section class="founder" id="zalozyciel">
  <div class="founder-grid">
    <div class="founder-portrait">
      <div class="portrait-frame">
        <picture>
          <source srcset="/assets/tomasz.avif" type="image/avif">
          <source srcset="/assets/tomasz.webp" type="image/webp">
          <img src="/assets/tomasz.jpg" alt="Tomasz Kotliński" width="825" height="1024" loading="lazy" decoding="async">
        </picture>
        <div class="portrait-stamp">
          <div class="stamp-inner">
            <div class="stamp-no mono">№ 001</div>
            <div class="stamp-tit">FOUNDER</div>
            <div class="stamp-sub mono">EST · 2026</div>
          </div>
        </div>
      </div>
      <div class="portrait-cap mono">— TOMASZ KOTLIŃSKI · POZNAŃ ·  AI FOUNDER —</div>
    </div>

    <div class="founder-body">
      <div class="section-head">
        <span class="section-no mono">CZĘŚĆ V</span>
        <span class="section-tit">Założyciel</span>
      </div>

      <h2 class="founder-h">
        <em>Buduję rzeczy,</em><br>
        które <span class="luxury">działają</span>.
      </h2>

      <p class="founder-lede">
        <span class="dropcap">T</span>omasz Kotliński — AI Founder, Vibe Coder, autor 18 książek.
        Architekt ekosystemu LexMate24 oraz czterech innych przedsięwzięć technologicznych.
        Od 22 lat w cyfrze. Buduje produkty, które łączą sztuczną inteligencję, prawo i empatię.
      </p>

      <div class="founder-stats">
        <div class="fs">
          <div class="fs-n mono">22</div>
          <div class="fs-l">lata w&nbsp;cyfrze<br>od 2003 r.</div>
        </div>
        <div class="fs">
          <div class="fs-n mono">28</div>
          <div class="fs-l">portali WordPress<br>w&nbsp;budowie</div>
        </div>
        <div class="fs">
          <div class="fs-n mono">18</div>
          <div class="fs-l">książek o psychologii<br>pieniądza, AI i&nbsp;strategii</div>
        </div>
        <div class="fs">
          <div class="fs-n mono">5</div>
          <div class="fs-l">aktywnych<br>ekosystemów</div>
        </div>
      </div>

      <div class="founder-roles">
        <div class="role">
          <span class="role-tag mono">CEL ZAWODOWY</span>
          <ul>
            <li>▸ CIO · Chief AI Officer</li>
            <li>▸ Fullstack AI Assistant Developer</li>
            <li>▸ Założyciel · Architekt produktu</li>
          </ul>
        </div>
        <div class="role">
          <span class="role-tag mono">DOMENA</span>
          <ul>
            <li>▸ AI &amp; Legal-Tech</li>
            <li>▸ Prototypowanie produktów (Next.js, RAG, Vision-LLM)</li>
            <li>▸ Psychologia pieniądza · Strategia · Pismo</li>
          </ul>
        </div>
      </div>

      <blockquote class="founder-quote">
        <span class="q-mark">„</span>
        Sprawiedliwość nie może być luksusem. Widziałem zbyt wielu ludzi,
        którzy przegrali — nie dlatego, że nie mieli racji, ale dlatego,
        że nie mieli pieniędzy, czasu albo wiedzy, żeby się obronić.
        Technologia w 2026 jest na takim etapie, że możemy to wreszcie zmienić.
      </blockquote>

      <div class="founder-contact mono">
        <span>▸ kotlinski.tomek@gmail.com</span>
        <span>▸ +48 577 654 340</span>
        <span>▸ Poznań · Rzeczpospolita Polska</span>
      </div>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ CTA ══════════════════════════╗ -->
<section class="cta" id="cta">
  <div class="cta-inner">
    <span class="cta-eyebrow mono">⟡ WEJDŹ DO EKOSYSTEMU</span>
    <h2 class="cta-h">
      Prawo dla każdego.<br>
      <em>Dwadzieścia cztery</em> godziny na dobę.<br>
      <span class="luxury">Siedem dni w tygodniu.</span>
    </h2>
    <p class="cta-lede">
      Cztery autonomiczne narzędzia AI startują w Q4 2026.
      Zostań na liście wczesnego dostępu — i odzyskaj kontrolę nad swoimi sprawami.
    </p>
    <form class="cta-form" onsubmit="event.preventDefault(); this.querySelector('.cta-msg').classList.add('on');">
      <input type="email" required placeholder="twój.email@domena.pl">
      <button type="submit">
        <span>Dołącz do listy</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
      <div class="cta-msg">⟡ Dziękujemy — odezwiemy się przy uruchomieniu.</div>
    </form>
    <div class="cta-foot mono">
      Q1 2026 · architektura · Q2 · pierwsze MVP · Q3 · beta zamknięta · <strong>Q4 · launch</strong>
    </div>
  </div>
</section>

<!-- ╔══════════════════════════ FOOTER ══════════════════════════╗ -->
<footer class="foot">
  <div class="foot-grid">
    <div class="foot-brand">
      <span class="brand-mark">§</span>
      <span class="brand-name">LexMate<span class="brand-24">24</span>.<span class="brand-ai">AI</span></span>
      <p class="foot-tag">Prawo dla każdego, dwadzieścia cztery godziny na dobę.<br>Poznań · Rzeczpospolita Polska · MMXXVI</p>
    </div>
    <div class="foot-col">
      <span class="foot-h mono">EKOSYSTEM</span>
      <a href="#dlugomat">§ I · Długomat</a>
      <a href="#mandatomat">§ II · Mandatomat</a>
      <a href="#rozwodomat">§ III · Rozwodomat</a>
      <a href="#alimentomat">§ IV · Alimentomat</a>
    </div>
    <div class="foot-col">
      <span class="foot-h mono">FIRMA</span>
      <a href="#manifest">Manifest</a>
      <a href="#technologia">Technologia</a>
      <a href="#zalozyciel">Założyciel</a>
      <a href="#cta">Kontakt</a>
    </div>
    <div class="foot-col">
      <span class="foot-h mono">PODSTAWA PRAWNA</span>
      <a href="#">Kodeks Postępowania Cywilnego</a>
      <a href="#">Kodeks Rodzinny i Opiekuńczy</a>
      <a href="#">Prawo o Ruchu Drogowym</a>
      <a href="#">Orzecznictwo SN · ISAP</a>
    </div>
  </div>
  <div class="foot-bar">
    <span class="mono">© 2026 LexMate24.AI · Tomasz Kotliński</span>
    <span class="mono">Każde pismo cytuje. Każdy cytat się broni.</span>
    <span class="mono"><span class="dot-live"></span> System: OPERATIONAL</span>
  </div>
</footer>

<script src="/static/lexmate.js"></script>
</body>
</html>`

app.get('/', (c) => {
  return c.html(PAGE)
})

export default app
