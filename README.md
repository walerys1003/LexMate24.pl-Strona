# LexMate24.AI — Landing Page

## Przegląd projektu
- **Nazwa**: LexMate24.AI
- **Cel**: Editorialowy landing page startupu legal-tech LexMate24.AI — ekosystemu czterech autonomicznych narzędzi AI (Długomat, Mandatomat, Rozwodomat, Alimentomat) działających jak „cyfrowi prawnicy" dostępni 24/7. Każde pismo z weryfikowalnymi przypisami do konkretnych przepisów (architektura RAG — koniec z „czarną skrzynką" AI).
- **Hasło**: *Prawo dla każdego, 24/7. Sprawiedliwość nie może być luksusem.*

## URL-e
- **Produkcja (Cloudflare Pages)**: https://lexmate24.pages.dev
- **Branch (main)**: https://main.lexmate24.pages.dev
- **Konto Cloudflare**: kotlinski.tomek@gmail.com (wdrożenie BYOK)

## Zrealizowane funkcje
- ✅ Sticky nawigacja z live-zegarem 24/7 (aktualizacja co sekundę)
- ✅ Hero w układzie „dossier" (3 kolumny) z konstelacją SVG ekosystemu i pulsującymi węzłami
- ✅ Animowane liczniki (count-up + IntersectionObserver, formatowanie pl-PL)
- ✅ Ticker (marquee) z odwołaniami do przepisów
- ✅ Manifest — cztery numerowane paragrafy prawne (§ 1–§ 4) z podpisem założyciela
- ✅ Skala problemu — siatka 6 kart statystyk (na pergaminowym tle)
- ✅ Intro ekosystemu z nawigacyjnymi pigułkami produktów
- ✅ 4 pełne sekcje produktowe z indywidualnymi akcentami kolorystycznymi:
  - § I Długomat (niebieski), § II Mandatomat (czerwony), § III Rozwodomat (burgund), § IV Alimentomat (zielony)
  - Każda zawiera: mockup interfejsu (device frame), dokument AI z klikalnymi przypisami (.cite/.hl), listę 5–6 funkcji AI, statystyki, stack technologiczny
- ✅ Sekcja Technologia — pipeline RAG (5 kroków) + 4 karty obietnic
- ✅ Sekcja Założyciel — oprawiony portret z parallax-pieczęcią, statystyki, role, cytat
- ✅ CTA z formularzem zapisu na listę wczesnego dostępu
- ✅ Footer z nawigacją produktową i prawną
- ✅ Reveal-on-scroll dla wszystkich kluczowych elementów
- ✅ Efekty dekoracyjne: film grain overlay, ruled-paper (tech), diagonal hairlines (CTA)
- ✅ Responsywność (breakpointy 1200px i 720px)

## Architektura danych
- **Model danych**: Strona statyczna — brak bazy danych. Stan lokalny/prezentacyjny (zegar, animacje, observer).
- **Storage**: brak (czysty landing page). Formularz CTA pokazuje potwierdzenie po stronie klienta — gotowy do podpięcia pod endpoint mailingowy (ConvertKit/Mailchimp/Resend) w przyszłości.
- **Assets**: oryginalne obrazy z paczki design handoff (`public/assets/`): `dlugomat.png`, `mandatomat.png`, `rozwodomat.png`, `alimentomat.png`, `tomasz.jpg`, `legaltech-cover.jpg`.

## Przewodnik użytkownika
Strona to pojedynczy długi, przewijany landing page. Nawigacja górna prowadzi do sekcji: Manifest · Skala · Ekosystem · Technologia · Założyciel. Kliknięcie pigułek produktów lub linków w stopce przewija do odpowiedniej sekcji. Formularz na dole zapisuje email na listę wczesnego dostępu (wizualne potwierdzenie).

## Stos technologiczny
- **Backend/serwer**: Hono (serwuje pełny HTML)
- **Build**: Vite + @hono/vite-build (Cloudflare Pages)
- **Fonty**: Instrument Serif, Newsreader, JetBrains Mono, Space Grotesk (Google Fonts)
- **Hosting**: Cloudflare Pages (edge)
- **Bez frameworków frontendowych** — czysty CSS + vanilla JS (zgodnie z design handoff)

## Struktura projektu
```
webapp/
├── src/index.tsx          # Aplikacja Hono — serwuje pełną stronę LexMate24
├── public/
│   ├── static/
│   │   ├── lexmate.css     # Style (design tokens, animacje) — z paczki
│   │   ├── lexmate.js      # Zegar, liczniki, reveal, parallax — z paczki
│   │   └── favicon.svg     # Ikona § (gold)
│   └── assets/             # Oryginalne obrazy z paczki design handoff
├── dist/                   # Build output (Cloudflare Pages)
├── wrangler.jsonc          # Konfiguracja Cloudflare
├── vite.config.ts
└── ecosystem.config.cjs    # PM2 (development w sandboxie)
```

## Lokalny development
```bash
npm run build
pm2 start ecosystem.config.cjs   # http://localhost:3000
```

## Wdrożenie (BYOK — własne konto Cloudflare)
```bash
npm run build
npx wrangler pages deploy dist --project-name lexmate24
```

## Następne kroki (rekomendowane)
1. **Podpięcie domeny `lexmate24.ai`** (gdy DNS będzie wskazywać na Cloudflare):
   `npx wrangler pages domain add lexmate24.ai --project-name lexmate24`
2. **Podpięcie formularza CTA** pod realny endpoint mailingowy (Resend/Mailchimp/ConvertKit) — obecnie tylko potwierdzenie po stronie klienta.
3. **Linki do ISAP** w przypisach dokumentów AI (obecnie placeholdery `#`).
4. **Mobilne menu** (poniżej 720px linki nawigacji są ukryte — wzorzec hamburgera do dodania).

## Status wdrożenia
- **Platforma**: Cloudflare Pages
- **Status**: ✅ Aktywny (https://lexmate24.pages.dev)
- **Ostatnia aktualizacja**: 2026-06-28
