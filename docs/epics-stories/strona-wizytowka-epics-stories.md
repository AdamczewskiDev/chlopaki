# Epics & Stories: Strona Wizytówka dla Firmy Nagłośnieniowej

**Dokument:** Epics and User Stories  
**Wersja:** 1.0  
**Data:** 2024-01-01  
**Status:** Draft  
**Bazowane na:** PRD i wymagania funkcjonalne

---

## 1. Przegląd

### 1.1 Cel Dokumentu
Ten dokument definiuje epiki (Epics) i user stories dla strony wizytówki firmy nagłośnieniowej. Epiki grupują powiązane user stories, które razem realizują większe funkcjonalności.

### 1.2 Struktura
- **Epic** - większa funkcjonalność składająca się z wielu user stories
- **User Story** - konkretna funkcjonalność z perspektywy użytkownika
- **Acceptance Criteria** - kryteria akceptacji dla każdej story

### 1.3 Priorytetyzacja
- **P0 (Must Have)** - Krytyczne dla MVP
- **P1 (Should Have)** - Ważne, ale nie blokujące
- **P2 (Nice to Have)** - Można dodać później

---

## 2. Epics

### Epic 1: Podstawowa Struktura Strony
**Opis:** Stworzenie podstawowej struktury strony z layoutem, nawigacją i podstawowymi sekcjami.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-001: Header z nawigacją
- US-002: Footer z informacjami
- US-003: Responsywny layout
- US-004: Hero section

**Szacowany czas:** 2-3 tygodnie

---

### Epic 2: Sekcja "O Nas"
**Opis:** Prezentacja firmy, jej historii, doświadczenia i zespołu.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-005: Sekcja "O nas" z opisem firmy
- US-006: Sekcja "Kim jesteśmy"
- US-007: Sekcja "Co robimy"

**Szacowany czas:** 1 tydzień

---

### Epic 3: Prezentacja Oferty
**Opis:** Prezentacja wszystkich usług firmy w przejrzysty sposób.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-008: Sekcja oferty z kartami usług
- US-009: Szczegóły usługi "Nagłośnienie"
- US-010: Szczegóły usługi "Oświetlenie sceniczne"
- US-011: Szczegóły usługi "Produkcja wydarzeń"
- US-012: Szczegóły usługi "Sceny / Estrady"
- US-013: Szczegóły usługi "Multimedia"

**Szacowany czas:** 2 tygodnie

---

### Epic 4: Portfolio Realizacji
**Opis:** Galeria realizacji pokazująca doświadczenie i jakość pracy firmy.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-014: Grid z realizacjami
- US-015: Szczegóły realizacji (modal/lightbox)
- US-016: Lazy loading obrazów
- US-017: Filtrowanie realizacji (opcjonalnie)

**Szacowany czas:** 2 tygodnie

---

### Epic 5: Referencje i Zaufanie
**Opis:** Prezentacja klientów i referencji budujących zaufanie.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-018: Sekcja referencji z logotypami klientów
- US-019: Hover effects na logotypach

**Szacowany czas:** 3-5 dni

---

### Epic 6: Formularz Kontaktowy
**Opis:** Formularz umożliwiający klientom wysłanie zapytania ofertowego.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-020: Formularz kontaktowy z polami
- US-021: Walidacja formularza (client-side)
- US-022: Wysyłka email przez API
- US-023: Komunikaty sukcesu/błędu
- US-024: RODO compliance
- US-025: Ochrona przed spamem (reCAPTCHA)

**Szacowany czas:** 2 tygodnie

---

### Epic 7: Informacje Kontaktowe
**Opis:** Prezentacja danych kontaktowych firmy.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-026: Sekcja z danymi kontaktowymi
- US-027: Klikalny telefon (mobile)
- US-028: Klikalny email (mailto:)
- US-029: Mapka Google Maps (opcjonalnie)

**Szacowany czas:** 3-5 dni

---

### Epic 8: SEO i Optymalizacja
**Opis:** Optymalizacja strony pod kątem SEO i performance.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-030: Meta tagi (title, description)
- US-031: Structured data (Schema.org)
- US-032: Sitemap.xml
- US-033: robots.txt
- US-034: Optymalizacja obrazów
- US-035: Performance optimization

**Szacowany czas:** 1-2 tygodnie

---

### Epic 9: Responsywność i Mobile
**Opis:** Zapewnienie doskonałego doświadczenia na wszystkich urządzeniach.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-036: Mobile layout (< 768px)
- US-037: Tablet layout (768px - 1024px)
- US-038: Desktop layout (> 1024px)
- US-039: Hamburger menu na mobile
- US-040: Touch-friendly interactions

**Szacowany czas:** 1-2 tygodnie

---

### Epic 10: Animacje i Interakcje
**Opis:** Dodanie animacji i micro-interactions dla lepszego UX.

**Priorytet:** P1 (Should Have)

**User Stories:**
- US-041: Scroll animations (fade-in)
- US-042: Hover effects na kartach
- US-043: Smooth scroll
- US-044: Loading states
- US-045: Carousel animations

**Szacowany czas:** 1 tydzień

---

### Epic 11: Accessibility
**Opis:** Zapewnienie dostępności strony dla wszystkich użytkowników.

**Priorytet:** P0 (Must Have)

**User Stories:**
- US-046: Keyboard navigation
- US-047: Screen reader support
- US-048: ARIA labels
- US-049: Kontrast kolorów
- US-050: Focus indicators

**Szacowany czas:** 1 tydzień

---

## 3. Szczegółowe User Stories

### Epic 1: Podstawowa Struktura Strony

#### US-001: Header z Nawigacją
**Jako** użytkownik  
**Chcę** widzieć menu nawigacyjne na górze strony  
**Aby** móc łatwo nawigować po stronie

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Header jest sticky (przyklejony podczas scrollowania)
- [ ] Logo jest widoczne po lewej stronie
- [ ] Menu zawiera linki: Home, O nas, Oferta, Realizacje, Kontakt
- [ ] Menu "Oferta" ma dropdown z podmenu
- [ ] Ikony social media (FB, IG) są widoczne w headerze
- [ ] Header ma odpowiednią wysokość (80px desktop, 60px mobile)
- [ ] Header ma półprzezroczyste tło z blur effect

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Komponent: `components/layout/Header.tsx`
- Styling: Tailwind CSS
- State: Sticky header z `useEffect` i scroll listener

---

#### US-002: Footer z Informacjami
**Jako** użytkownik  
**Chcę** widzieć stopkę z dodatkowymi informacjami  
**Aby** znaleźć linki i dane kontaktowe

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Footer zawiera logo firmy
- [ ] Sekcja "Kim jesteśmy" z krótkim opisem
- [ ] Sekcja "Co robimy" z krótkim opisem
- [ ] Sekcja "Oferta" z listą linków do usług
- [ ] Linki do social media (FB, IG)
- [ ] Informacja o autorze strony
- [ ] Copyright notice
- [ ] Footer jest responsywny

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Komponent: `components/layout/Footer.tsx`
- Grid layout dla sekcji

---

#### US-003: Responsywny Layout
**Jako** użytkownik  
**Chcę** widzieć stronę poprawnie na wszystkich urządzeniach  
**Aby** móc korzystać ze strony niezależnie od urządzenia

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Layout działa na mobile (< 768px)
- [ ] Layout działa na tablet (768px - 1024px)
- [ ] Layout działa na desktop (> 1024px)
- [ ] Wszystkie sekcje są responsywne
- [ ] Tekst jest czytelny na wszystkich urządzeniach
- [ ] Obrazy są responsywne
- [ ] Touch targets są wystarczająco duże (min. 44x44px)

**Szacowany czas:** 3-5 dni (w trakcie implementacji innych komponentów)

**Techniczne detale:**
- Mobile-first approach
- Tailwind responsive breakpoints
- Testowanie na różnych urządzeniach

---

#### US-004: Hero Section
**Jako** odwiedzający stronę  
**Chcę** zobaczyć główny przekaz firmy  
**Aby** szybko zrozumieć czym się zajmuje firma

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Hero section zajmuje pełną wysokość viewport (100vh)
- [ ] Carousel z 4 slajdami:
  - "Obsługa techniczna koncertów, eventów i festiwali"
  - "Nagłośnienie koncertowe, eventowe i konferencyjne"
  - "Oświetlenie i multimedia"
  - "Kompleksowa produkcja wydarzeń"
- [ ] Nawigacja prev/next działa
- [ ] Dot indicators pokazują aktywny slajd
- [ ] Auto-play z pauzą przy hover
- [ ] Smooth transitions między slajdami
- [ ] CTA button "Skontaktuj się" jest widoczny
- [ ] Obrazy w tle są zoptymalizowane

**Szacowany czas:** 2-3 dni

**Techniczne detale:**
- Komponent: `components/sections/HeroSection.tsx`
- Carousel: Framer Motion lub Swiper
- Images: Next.js Image component z optimization

---

### Epic 2: Sekcja "O Nas"

#### US-005: Sekcja "O nas" z Opisem Firmy
**Jako** potencjalny klient  
**Chcę** poznać firmę i jej doświadczenie  
**Aby** zbudować zaufanie

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów"
- [ ] Tekst opisowy o firmie (2-3 akapity)
- [ ] Wspomnienie doświadczenia (20+ lat)
- [ ] Wspomnienie marki sprzętu (AiRAY, ViRAY Coda Audio)
- [ ] Tekst jest czytelny i dobrze sformatowany
- [ ] Sekcja ma odpowiednie padding i spacing

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Komponent: `components/sections/AboutSection.tsx`
- Content: `content/company/info.ts`

---

#### US-006: Sekcja "Kim jesteśmy"
**Jako** potencjalny klient  
**Chcę** poznać zespół firmy  
**Aby** zrozumieć kto będzie obsługiwał mój event

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Kim jesteśmy"
- [ ] Opis zespołu (technicy, realizatorzy)
- [ ] Wspomnienie doświadczenia (kilka tysięcy realizacji)
- [ ] Informacja o własnym sprzęcie i transporcie
- [ ] Sekcja jest wizualnie atrakcyjna

**Szacowany czas:** 1 dzień

---

#### US-007: Sekcja "Co robimy"
**Jako** potencjalny klient  
**Chcę** zobaczyć zakres działalności firmy  
**Aby** zrozumieć pełną ofertę

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Co robimy"
- [ ] Opis zakresu działalności
- [ ] Wspomnienie indywidualnego podejścia
- [ ] Sekcja jest czytelna

**Szacowany czas:** 1 dzień

---

### Epic 3: Prezentacja Oferty

#### US-008: Sekcja Oferty z Kartami Usług
**Jako** potencjalny klient  
**Chcę** zobaczyć dostępne usługi  
**Aby** wybrać odpowiednią dla mojego eventu

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Zorganizujemy całe show" / "Oferta"
- [ ] 5 kart usług w grid layout:
  1. Nagłośnienie
  2. Oświetlenie sceniczne
  3. Produkcja wydarzeń
  4. Sceny / Estrady
  5. Multimedia
- [ ] Każda karta ma ikonę, tytuł i link "Więcej"
- [ ] Karty są responsywne (3 kolumny desktop, 2 tablet, 1 mobile)
- [ ] Hover effect na kartach (scale + shadow)
- [ ] Karty są klikalne

**Szacowany czas:** 2-3 dni

**Techniczne detale:**
- Komponent: `components/sections/ServicesSection.tsx`
- Service cards: `components/ui/ServiceCard.tsx`
- Content: `content/services/`

---

#### US-009: Szczegóły Usługi "Nagłośnienie"
**Jako** potencjalny klient  
**Chcę** przeczytać szczegóły o usłudze nagłośnienia  
**Aby** zdecydować czy to odpowiednia usługa

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Nagłośnienie imprez plenerowych, bankietów, pokazów mody i konferencji"
- [ ] Opis systemów nagłośnieniowych (AiRAY, ViRAY Coda Audio)
- [ ] Wspomnienie doświadczenia (20+ lat)
- [ ] Lista typów eventów (festiwale rockowe, koncerty klasyczne, jazz, eventy firmowe)
- [ ] Tekst jest szczegółowy i buduje zaufanie

**Szacowany czas:** 1 dzień

---

#### US-010-US-013: Szczegóły Pozostałych Usług
**Analogicznie do US-009 dla:**
- Oświetlenie sceniczne
- Produkcja wydarzeń
- Sceny / Estrady
- Multimedia

**Szacowany czas:** 1 dzień każda

---

### Epic 4: Portfolio Realizacji

#### US-014: Grid z Realizacjami
**Jako** potencjalny klient  
**Chcę** zobaczyć portfolio realizacji  
**Aby** ocenić jakość i doświadczenie firmy

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Nasza działalność" / "Realizacje"
- [ ] Grid z realizacjami (4 kolumny desktop, 3 tablet, 2 mobile)
- [ ] Minimum 12 realizacji w gridzie
- [ ] Każda realizacja ma:
  - Zdjęcie/thumbnail
  - Tytuł realizacji
  - Link "Więcej"
- [ ] Grid jest responsywny
- [ ] Obrazy są zoptymalizowane (WebP, lazy loading)

**Szacowany czas:** 2-3 dni

**Techniczne detale:**
- Komponent: `components/sections/RealizationsSection.tsx`
- Realization card: `components/ui/RealizationCard.tsx`
- Content: `content/realizations/data.ts`
- Images: Next.js Image component

---

#### US-015: Szczegóły Realizacji (Modal/Lightbox)
**Jako** użytkownik  
**Chcę** zobaczyć szczegóły realizacji  
**Aby** lepiej poznać portfolio firmy

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Kliknięcie "Więcej" otwiera modal/lightbox
- [ ] Modal zawiera większe zdjęcie
- [ ] Opis realizacji (jeśli dostępny)
- [ ] Możliwość zamknięcia (X button, ESC, click outside)
- [ ] Nawigacja między realizacjami w modal (opcjonalnie)

**Szacowany czas:** 2 dni

**Techniczne detale:**
- Komponent: `components/ui/RealizationModal.tsx`
- Dialog: Radix UI Dialog

---

#### US-016: Lazy Loading Obrazów
**Jako** użytkownik  
**Chcę** szybko załadować stronę  
**Aby** nie czekać na wszystkie obrazy

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Obrazy poniżej fold ładują się lazy
- [ ] Placeholder/blur podczas ładowania
- [ ] Smooth transition gdy obraz się załaduje
- [ ] Performance nie jest obniżona

**Szacowany czas:** 1 dzień (wbudowane w Next.js Image)

---

#### US-017: Filtrowanie Realizacji
**Jako** użytkownik  
**Chcę** filtrować realizacje według kategorii  
**Aby** znaleźć interesujące mnie realizacje

**Priorytet:** P2

**Acceptance Criteria:**
- [ ] Filtry: Wszystkie, Koncerty, Festiwale, Eventy firmowe, itp.
- [ ] Kliknięcie filtra filtruje grid
- [ ] Active state dla aktywnego filtra
- [ ] Smooth transition przy zmianie filtra

**Szacowany czas:** 2 dni

---

### Epic 5: Referencje i Zaufanie

#### US-018: Sekcja Referencji z Logotypami Klientów
**Jako** potencjalny klient  
**Chcę** zobaczyć z kim firma współpracowała  
**Aby** zbudować zaufanie

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Zaufali nam" / "Nasi klienci"
- [ ] Grid z logotypami klientów (5 kolumn desktop)
- [ ] Logotypy są w formie SVG/PNG
- [ ] Tekst: "... I WIELE INNYCH"
- [ ] Grid jest responsywny
- [ ] Logotypy są czytelne

**Szacowany czas:** 1-2 dni

**Techniczne detale:**
- Komponent: `components/sections/ReferencesSection.tsx`
- Content: `content/references/`

---

#### US-019: Hover Effects na Logotypach
**Jako** użytkownik  
**Chcę** zobaczyć interaktywność logotypów  
**Aby** lepsze doświadczenie

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Hover effect na logotypach (scale, brightness)
- [ ] Smooth transition
- [ ] Nie przeszkadza w czytelności

**Szacowany czas:** 0.5 dnia

---

### Epic 6: Formularz Kontaktowy

#### US-020: Formularz Kontaktowy z Polami
**Jako** potencjalny klient  
**Chcę** wysłać zapytanie ofertowe  
**Aby** otrzymać wycenę usług

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Formularz zawiera pola:
  - Imię i nazwisko (required)
  - Email (required, validation)
  - Telefon (optional)
  - Temat zapytania (select/dropdown)
  - Wiadomość (textarea, required)
- [ ] Wszystkie pola są stylowane spójnie
- [ ] Placeholder text w polach
- [ ] Formularz jest responsywny

**Szacowany czas:** 2 dni

**Techniczne detale:**
- Komponent: `components/forms/ContactForm.tsx`
- Form handling: React Hook Form
- Validation: Zod schemas

---

#### US-021: Walidacja Formularza (Client-side)
**Jako** użytkownik  
**Chcę** otrzymać feedback o błędach w formularzu  
**Aby** poprawić błędy przed wysłaniem

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Real-time validation (on blur/change)
- [ ] Error messages pod polami
- [ ] Email format validation
- [ ] Required fields validation
- [ ] Visual feedback (red border, error icon)
- [ ] Submit button disabled jeśli są błędy

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Validation: Zod schemas
- Error handling: React Hook Form errors

---

#### US-022: Wysyłka Email przez API
**Jako** użytkownik  
**Chcę** wysłać formularz  
**Aby** skontaktować się z firmą

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Formularz wysyła dane do `/api/contact`
- [ ] API waliduje dane po stronie serwera
- [ ] Email jest wysyłany przez email service (Resend/SendGrid)
- [ ] Email zawiera wszystkie dane z formularza
- [ ] Auto-odpowiedź do klienta (opcjonalnie)
- [ ] Powiadomienie do firmy

**Szacowany czas:** 2-3 dni

**Techniczne detale:**
- API Route: `app/api/contact/route.ts`
- Email service: Resend lub SendGrid
- Email template: HTML template

---

#### US-023: Komunikaty Sukcesu/Błędu
**Jako** użytkownik  
**Chcę** wiedzieć czy formularz został wysłany  
**Aby** mieć pewność że moja wiadomość dotarła

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Komunikat sukcesu po wysłaniu (toast/notification)
- [ ] Komunikat błędu jeśli coś poszło nie tak
- [ ] Formularz resetuje się po sukcesie
- [ ] Komunikaty są widoczne i czytelne
- [ ] Auto-dismiss po 5 sekundach (opcjonalnie)

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Toast component: Shadcn/ui Toast lub react-hot-toast

---

#### US-024: RODO Compliance
**Jako** użytkownik  
**Chcę** wiedzieć jak moje dane są przetwarzane  
**Aby** mieć pewność zgodności z RODO

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Checkbox zgody RODO (required)
- [ ] Link do polityki prywatności
- [ ] Tekst zgody jest czytelny
- [ ] Formularz nie wyśle się bez zgody
- [ ] Polityka prywatności jest dostępna

**Szacowany czas:** 1 dzień

---

#### US-025: Ochrona przed Spamem (reCAPTCHA)
**Jako** właściciel strony  
**Chcę** chronić formularz przed spamem  
**Aby** otrzymywać tylko prawdziwe zapytania

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] reCAPTCHA v3 zintegrowany
- [ ] Invisible dla użytkownika
- [ ] Score-based blocking
- [ ] Rate limiting (5 requests/hour per IP)
- [ ] Nie przeszkadza w UX

**Szacowany czas:** 1-2 dni

**Techniczne detale:**
- Library: react-google-recaptcha v3
- Server-side verification

---

### Epic 7: Informacje Kontaktowe

#### US-026: Sekcja z Danymi Kontaktowymi
**Jako** potencjalny klient  
**Chcę** znaleźć dane kontaktowe  
**Aby** skontaktować się z firmą

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Nagłówek: "Skontaktuj się z nami" / "Kontakt"
- [ ] Telefon: 501 020 522
- [ ] Email: office@astralconcert.pl
- [ ] Adres: Al. Prymasa Tysiąclecia 62, 01-424 Warszawa
- [ ] Ikony dla każdego typu kontaktu
- [ ] Dane są czytelne i dobrze sformatowane

**Szacowany czas:** 1 dzień

---

#### US-027: Klikalny Telefon (Mobile)
**Jako** użytkownik mobile  
**Chcę** kliknąć telefon  
**Aby** od razu zadzwonić

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Telefon jest linkiem `tel:501020522`
- [ ] Działa na mobile devices
- [ ] Wizualnie wygląda jak link

**Szacowany czas:** 0.5 dnia

---

#### US-028: Klikalny Email (mailto:)
**Jako** użytkownik  
**Chcę** kliknąć email  
**Aby** otworzyć klienta pocztowego

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Email jest linkiem `mailto:office@astralconcert.pl`
- [ ] Otwiera klienta pocztowego
- [ ] Wizualnie wygląda jak link

**Szacowany czas:** 0.5 dnia

---

#### US-029: Mapka Google Maps
**Jako** użytkownik  
**Chcę** zobaczyć lokalizację firmy na mapie  
**Aby** wiedzieć gdzie się znajduje

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Embed Google Maps z lokalizacją
- [ ] Marker na właściwej lokalizacji
- [ ] Możliwość interakcji z mapką
- [ ] Responsywna mapka

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Google Maps Embed API
- Komponent: `components/ui/Map.tsx`

---

### Epic 8: SEO i Optymalizacja

#### US-030: Meta Tagi (Title, Description)
**Jako** właściciel strony  
**Chcę** mieć prawidłowe meta tagi  
**Aby** lepsze pozycjonowanie w Google

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Title: "Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów"
- [ ] Description: "Profesjonalne nagłośnienie, oświetlenie sceniczne i produkcja wydarzeń..."
- [ ] Keywords: nagłośnienie, oświetlenie sceniczne, produkcja eventów...
- [ ] Open Graph tags (og:title, og:description, og:image)
- [ ] Twitter Card tags

**Szacowany czas:** 1 dzień

**Techniczne detale:**
- Next.js Metadata API
- `app/layout.tsx`

---

#### US-031: Structured Data (Schema.org)
**Jako** właściciel strony  
**Chcę** mieć structured data  
**Aby** lepsze wyświetlanie w wynikach wyszukiwania

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] LocalBusiness schema
- [ ] Organization schema
- [ ] Service schema (dla każdej usługi)
- [ ] Prawidłowy JSON-LD format
- [ ] Walidacja przez Google Rich Results Test

**Szacowany czas:** 1-2 dni

**Techniczne detale:**
- JSON-LD script w `<head>`
- Komponent: `components/seo/StructuredData.tsx`

---

#### US-032: Sitemap.xml
**Jako** właściciel strony  
**Chcę** mieć sitemap  
**Aby** Google mógł łatwo indeksować stronę

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Sitemap.xml jest dostępny pod `/sitemap.xml`
- [ ] Zawiera wszystkie strony
- [ ] Prawidłowy XML format
- [ ] lastModified dates
- [ ] changeFrequency i priority

**Szacowany czas:** 0.5 dnia

**Techniczne detale:**
- Next.js `app/sitemap.ts`

---

#### US-033: robots.txt
**Jako** właściciel strony  
**Chcę** mieć robots.txt  
**Aby** kontrolować co mogą indeksować roboty

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] robots.txt jest dostępny pod `/robots.txt`
- [ ] Zawiera User-agent: *
- [ ] Allow: /
- [ ] Disallow: /api/
- [ ] Sitemap: https://example.com/sitemap.xml

**Szacowany czas:** 0.5 dnia

**Techniczne detale:**
- `app/robots.ts` (Next.js)

---

#### US-034: Optymalizacja Obrazów
**Jako** właściciel strony  
**Chcę** mieć zoptymalizowane obrazy  
**Aby** szybkie ładowanie strony

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Wszystkie obrazy używają Next.js Image component
- [ ] WebP format gdzie możliwe
- [ ] Responsive images (srcset)
- [ ] Lazy loading dla below-the-fold
- [ ] Obrazy są skompresowane (max 200KB)
- [ ] Alt text dla wszystkich obrazów

**Szacowany czas:** 2-3 dni (w trakcie implementacji)

---

#### US-035: Performance Optimization
**Jako** właściciel strony  
**Chcę** mieć szybką stronę  
**Aby** lepsze doświadczenie użytkownika i SEO

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Lighthouse Performance Score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 5s
- [ ] Bundle size zoptymalizowany
- [ ] Code splitting działa
- [ ] Font optimization (Next.js Font)
- [ ] Critical CSS inline

**Szacowany czas:** 2-3 dni

---

### Epic 9: Responsywność i Mobile

#### US-036-US-040: Responsive Layouts
**Szczegóły w US-003 (Responsywny Layout)**

---

### Epic 10: Animacje i Interakcje

#### US-041: Scroll Animations (Fade-in)
**Jako** użytkownik  
**Chcę** zobaczyć animacje podczas scrollowania  
**Aby** lepsze doświadczenie wizualne

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Sekcje fade-in przy pojawieniu się
- [ ] Smooth animations (600ms)
- [ ] Delay między elementami (100ms)
- [ ] Nie przeszkadza w czytelności
- [ ] Performance nie jest obniżona

**Szacowany czas:** 1-2 dni

**Techniczne detale:**
- Framer Motion scroll animations
- Intersection Observer API

---

#### US-042: Hover Effects na Kartach
**Jako** użytkownik  
**Chcę** zobaczyć interaktywność kart  
**Aby** lepsze doświadczenie

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Karty scale up (1.05) przy hover
- [ ] Shadow zwiększa się
- [ ] Smooth transition (0.3s)
- [ ] Działa na wszystkich kartach

**Szacowany czas:** 0.5 dnia

---

#### US-043: Smooth Scroll
**Jako** użytkownik  
**Chcę** smooth scroll do sekcji  
**Aby** płynne przejścia

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Kliknięcie linku w menu smooth scrolluje do sekcji
- [ ] Smooth scroll działa na wszystkich linkach anchor
- [ ] Offset dla sticky header

**Szacowany czas:** 0.5 dnia

---

#### US-044: Loading States
**Jako** użytkownik  
**Chcę** widzieć loading state  
**Aby** wiedzieć że coś się dzieje

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Loading state dla formularza podczas wysyłania
- [ ] Loading state dla obrazów (blur placeholder)
- [ ] Skeleton loaders (opcjonalnie)

**Szacowany czas:** 1 dzień

---

#### US-045: Carousel Animations
**Jako** użytkownik  
**Chcę** smooth transitions w carousel  
**Aby** lepsze doświadczenie

**Priorytet:** P1

**Acceptance Criteria:**
- [ ] Smooth transitions między slajdami
- [ ] Fade effect lub slide effect
- [ ] Auto-play z pauzą przy hover
- [ ] Dot indicators animują się

**Szacowany czas:** 1 dzień

---

### Epic 11: Accessibility

#### US-046: Keyboard Navigation
**Jako** użytkownik klawiatury  
**Chcę** nawigować po stronie klawiaturą  
**Aby** móc korzystać ze strony bez myszy

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Wszystkie interaktywne elementy dostępne przez Tab
- [ ] Focus order jest logiczny
- [ ] ESC zamyka modale/dropdowny
- [ ] Enter/Space aktywuje przyciski
- [ ] Arrow keys w carousel (opcjonalnie)

**Szacowany czas:** 1-2 dni

---

#### US-047: Screen Reader Support
**Jako** użytkownik screen readera  
**Chcę** słyszeć opis elementów  
**Aby** móc korzystać ze strony

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Semantic HTML5
- [ ] ARIA labels gdzie potrzebne
- [ ] Alt text dla wszystkich obrazów
- [ ] ARIA live regions dla dynamicznych treści
- [ ] Test z screen readerem (NVDA/JAWS)

**Szacowany czas:** 2-3 dni

---

#### US-048: ARIA Labels
**Jako** użytkownik screen readera  
**Chcę** słyszeć opisowe etykiety  
**Aby** zrozumieć funkcjonalność

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Wszystkie ikony mają aria-label
- [ ] Przyciski mają opisowe teksty lub aria-label
- [ ] Formularz ma aria-describedby dla error messages
- [ ] Navigation ma aria-label

**Szacowany czas:** 1 dzień

---

#### US-049: Kontrast Kolorów
**Jako** użytkownik z problemami wzroku  
**Chcę** widzieć tekst wyraźnie  
**Aby** móc czytać treść

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Kontrast tekstu min. 4.5:1 (WCAG AA)
- [ ] Kontrast dużego tekstu min. 3:1
- [ ] Wszystkie kolory są sprawdzone
- [ ] Test z narzędziem (WebAIM Contrast Checker)

**Szacowany czas:** 1 dzień (w trakcie designu)

---

#### US-050: Focus Indicators
**Jako** użytkownik klawiatury  
**Chcę** widzieć gdzie jestem  
**Aby** wiedzieć na czym jestem skupiony

**Priorytet:** P0

**Acceptance Criteria:**
- [ ] Wszystkie interaktywne elementy mają focus indicator
- [ ] Focus indicator jest widoczny (2px solid outline)
- [ ] Kolor kontrastuje z tłem
- [ ] Focus nie jest usuwany przez CSS (outline: none bez :focus-visible)

**Szacowany czas:** 1 dzień

---

## 4. Podsumowanie

### 4.1 Statystyki

- **Total Epics:** 11
- **Total User Stories:** 50
- **P0 (Must Have):** ~40 stories
- **P1 (Should Have):** ~8 stories
- **P2 (Nice to Have):** ~2 stories

### 4.2 Szacowany Czas

- **MVP (P0 only):** ~10-12 tygodni
- **Full scope (P0 + P1):** ~12-14 tygodni
- **Complete (P0 + P1 + P2):** ~14-16 tygodni

### 4.3 Priorytetyzacja Implementacji

**Sprint 1-2 (Tygodnie 1-4):**
- Epic 1: Podstawowa Struktura Strony
- Epic 2: Sekcja "O Nas"
- Epic 9: Responsywność i Mobile (podstawy)

**Sprint 3-4 (Tygodnie 5-8):**
- Epic 3: Prezentacja Oferty
- Epic 4: Portfolio Realizacji
- Epic 5: Referencje i Zaufanie

**Sprint 5-6 (Tygodnie 9-12):**
- Epic 6: Formularz Kontaktowy
- Epic 7: Informacje Kontaktowe
- Epic 8: SEO i Optymalizacja
- Epic 11: Accessibility

**Sprint 7 (Tygodnie 13-14):**
- Epic 10: Animacje i Interakcje
- Epic 4: Filtrowanie Realizacji (P2)
- Polish i finalne testy

---

**Status:** Draft - Gotowe do implementacji  
**Następne kroki:** Tech Specs, Development

