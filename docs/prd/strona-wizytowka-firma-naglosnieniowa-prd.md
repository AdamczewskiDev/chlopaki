# PRD: Strona Wizytówka dla Firmy Nagłośnieniowej

**Dokument:** Product Requirements Document  
**Wersja:** 1.0  
**Data:** 2024-01-01  
**Status:** Draft  
**Bazowane na:** [Astral Concert](https://astralconcert.pl/)

---

## 1. Przegląd Produktu

### 1.1 Cel Dokumentu
Ten dokument definiuje szczegółowe wymagania funkcjonalne i niefunkcjonalne dla strony wizytówki firmy nagłośnieniowej, bazując na strukturze i funkcjonalnościach strony Astral Concert.

### 1.2 Zakres
- Strona główna z pełną funkcjonalnością
- Sekcje: O nas, Oferta, Realizacje, Kontakt
- Formularz kontaktowy
- Responsywny design
- SEO optimization

### 1.3 Poza Zakresem (Out of Scope)
- System rezerwacji online
- Panel administracyjny dla klienta
- E-commerce
- Blog z pełnym CMS
- Integracja z systemami płatności

---

## 2. User Stories i Wymagania Funkcjonalne

### 2.1 Strona Główna

#### US-001: Hero Section
**Jako** odwiedzający stronę  
**Chcę** zobaczyć główny przekaz firmy  
**Aby** szybko zrozumieć czym się zajmuje firma

**Wymagania:**
- Hero section z głównym nagłówkiem: "Obsługa techniczna koncertów, eventów i festiwali"
- 4 główne sekcje z ikonami:
  - "Nagłośnienie koncertowe, eventowe i konferencyjne"
  - "Oświetlenie i multimedia"
  - "Kompleksowa produkcja wydarzeń"
  - [Czwarta sekcja - do uzupełnienia]
- Carousel/slider z możliwością nawigacji (prev/next)
- CTA button "Zobacz ofertę" lub "Skontaktuj się"

**Akceptacja:**
- [ ] Hero section wyświetla się poprawnie na wszystkich urządzeniach
- [ ] Carousel działa płynnie
- [ ] CTA jest widoczny i klikalny

#### US-002: Sekcja "O Nas"
**Jako** potencjalny klient  
**Chcę** poznać firmę i jej doświadczenie  
**Aby** zbudować zaufanie

**Wymagania:**
- Nagłówek: "Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów"
- Tekst opisowy o firmie (przykładowy):
  - "Obsługa techniczna eventu ma ogromne znaczenie nie tylko dla przebiegu imprezy zgodnie z planem, ale również dla osiągnięcia zamierzonych efektów dźwiękowych i wizualnych."
  - "Firma Astral Concert specjalizuje się w nagłośnieniu oraz oświetleniu scenicznym."
  - "Dysponujemy najwyższej jakości sprzętem do obsługi zarówno dużych imprez plenerowych, jak i małych kameralnych eventów."
  - "Ponad 20 lat doświadczenia w technicznej obsłudze imprez masowych i eventów."
- Sekcja "Kim jesteśmy" z opisem zespołu
- Sekcja "Co robimy" z opisem oferty

**Akceptacja:**
- [ ] Tekst jest czytelny i dobrze sformatowany
- [ ] Sekcje są logicznie uporządkowane

#### US-003: Sekcja Oferta
**Jako** potencjalny klient  
**Chcę** zobaczyć dostępne usługi  
**Aby** wybrać odpowiednią dla mojego eventu

**Wymagania:**
- 5 głównych kart usług:
  1. **Nagłośnienie**
     - Ikona/wizualizacja
     - Krótki opis
     - Link "Więcej"
  
  2. **Oświetlenie sceniczne**
     - Ikona/wizualizacja
     - Krótki opis
     - Link "Więcej"
  
  3. **Produkcja wydarzeń**
     - Ikona/wizualizacja
     - Krótki opis
     - Link "Więcej"
  
  4. **Sceny / Estrady**
     - Ikona/wizualizacja
     - Krótki opis
     - Link "Więcej"
  
  5. **Multimedia**
     - Ikona/wizualizacja
     - Krótki opis
     - Link "Więcej"

- Każda karta powinna być klikalna i prowadzić do szczegółów
- Hover effect na kartach

**Akceptacja:**
- [ ] Wszystkie 5 kart jest widocznych
- [ ] Karty są responsywne (grid layout)
- [ ] Hover effect działa poprawnie
- [ ] Linki "Więcej" działają

#### US-004: Sekcja Realizacje
**Jako** potencjalny klient  
**Chcę** zobaczyć portfolio realizacji  
**Aby** ocenić jakość i doświadczenie firmy

**Wymagania:**
- Nagłówek: "Nasza działalność" / "Realizacje"
- Grid z realizacjami (minimum 12 pozycji)
- Każda realizacja zawiera:
  - Zdjęcie/thumbnail
  - Tytuł realizacji
  - Krótki opis (opcjonalnie)
  - Link "Więcej"
- Przykładowe realizacje:
  1. Forever Young z Alphaville – obsługa techniczna koncertu w Olsztynie
  2. Diego El Cigala w Filharmonii Narodowej
  3. Targi budowlane w Kielcach
  4. Święto Woli na Kercelaku
  5. Sylwester i Nowy Rok w hotelu Narvil
  6. Koncert zespołu Dżem
  7. Festiwal Warszawa Singera
  8. Kercelak 2018
  9. Koncert Agi Zaryan w Krakowie
  10. Pokój Na Lato
  11. Koncert Sylwii Grzeszczak w Białej Podlaskiej
  12. Narvil Prestige Night
- Możliwość filtrowania (opcjonalnie)
- Lazy loading obrazów

**Akceptacja:**
- [ ] Grid z realizacjami wyświetla się poprawnie
- [ ] Obrazy ładują się z lazy loading
- [ ] Każda realizacja ma link "Więcej"
- [ ] Layout jest responsywny

#### US-005: Sekcja Referencji
**Jako** potencjalny klient  
**Chcę** zobaczyć z kim firma współpracowała  
**Aby** zbudować zaufanie

**Wymagania:**
- Nagłówek: "Zaufali nam" / "Nasi klienci"
- Grid z logotypami klientów
- Przykładowe logotypy:
  - Filharmonia Narodowa
  - Hotele (Narvil)
  - Festiwale
  - Artyści
  - "... I WIELE INNYCH" (tekst na końcu)
- Logotypy powinny być w formie graficznej (SVG/PNG)
- Hover effect na logotypach

**Akceptacja:**
- [ ] Logotypy wyświetlają się poprawnie
- [ ] Grid jest responsywny
- [ ] Hover effect działa

#### US-006: Formularz Kontaktowy
**Jako** potencjalny klient  
**Chcę** wysłać zapytanie ofertowe  
**Aby** otrzymać wycenę usług

**Wymagania:**
- Formularz z polami:
  - Imię i nazwisko (wymagane)
  - Email (wymagane, walidacja)
  - Telefon (opcjonalne)
  - Temat zapytania (select/dropdown)
  - Wiadomość (textarea, wymagane)
  - Checkbox zgody RODO (wymagane)
  - Link do polityki prywatności
  - Przycisk "Wyślij"
- Walidacja po stronie klienta (JavaScript)
- Wysyłka przez email (backend)
- Komunikat sukcesu po wysłaniu
- Komunikat błędu w przypadku problemów
- Ochrona przed spamem (reCAPTCHA v3 lub hCaptcha)

**Akceptacja:**
- [ ] Wszystkie pola są widoczne i działają
- [ ] Walidacja działa poprawnie
- [ ] Formularz wysyła email
- [ ] Komunikaty są wyświetlane
- [ ] RODO checkbox jest wymagany

#### US-007: Informacje Kontaktowe
**Jako** potencjalny klient  
**Chcę** znaleźć dane kontaktowe  
**Aby** skontaktować się z firmą

**Wymagania:**
- Sekcja "Skontaktuj się z nami" / "Kontakt"
- Dane kontaktowe:
  - Telefon: 501 020 522 (klikalny na mobile)
  - Email: office@astralconcert.pl (klikalny mailto:)
  - Adres: Al. Prymasa Tysiąclecia 62, 01-424 Warszawa
- Mapka Google Maps (opcjonalnie)
- Ikony dla każdego typu kontaktu

**Akceptacja:**
- [ ] Wszystkie dane są widoczne
- [ ] Telefon jest klikalny na mobile
- [ ] Email otwiera klienta pocztowego
- [ ] Adres jest czytelny

#### US-008: Stopka (Footer)
**Jako** użytkownik  
**Chcę** zobaczyć dodatkowe informacje i linki  
**Aby** nawigować po stronie i znaleźć social media

**Wymagania:**
- Logo firmy
- Sekcja "Kim jesteśmy" (krótki opis)
- Sekcja "Co robimy" (krótki opis)
- Sekcja "Oferta" (lista linków):
  - Nagłośnienie
  - Oświetlenie sceniczne
  - Multimedia
  - Produkcja wydarzeń
  - Sceny / Estrady
- Linki do social media (Facebook, Instagram) z ikonami
- Informacja o autorze strony: "Projekt i realizacja [Nazwa agencji]"
- Copyright notice

**Akceptacja:**
- [ ] Wszystkie sekcje są widoczne
- [ ] Linki działają poprawnie
- [ ] Social media linki otwierają się w nowej karcie

### 2.2 Nawigacja

#### US-009: Menu Główne
**Jako** użytkownik  
**Chcę** nawigować po stronie  
**Aby** znaleźć potrzebne informacje

**Wymagania:**
- Sticky header (przyklejony do góry podczas scrollowania)
- Logo po lewej stronie
- Menu po prawej stronie:
  - Home
  - Astral Concert (o nas)
  - Oferta (dropdown):
    - Nagłośnienie
    - Oświetlenie
    - Produkcja wydarzeń
    - Sceny / Estrady
    - Multimedia
  - Realizacje
  - Blog (opcjonalnie)
  - Zaufali nam
  - Kontakt
- Ikony social media (Facebook, Instagram) w headerze
- Hamburger menu na mobile
- Smooth scroll do sekcji

**Akceptacja:**
- [ ] Menu jest widoczne i działa
- [ ] Dropdown dla "Oferta" działa
- [ ] Hamburger menu działa na mobile
- [ ] Smooth scroll działa
- [ ] Sticky header działa

---

## 3. Wymagania Niefunkcjonalne

### 3.1 Wydajność
- **Ładowanie strony:** < 3 sekundy (First Contentful Paint)
- **Time to Interactive:** < 5 sekund
- **Lighthouse Performance Score:** > 90
- **Optymalizacja obrazów:**
  - WebP format gdzie możliwe
  - Lazy loading dla obrazów poniżej fold
  - Responsive images (srcset)
  - Kompresja obrazów (max 200KB per image)

### 3.2 Responsywność
- **Breakpoints:**
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Mobile-first approach**
- **Touch-friendly:** przyciski min. 44x44px
- **Testowanie na urządzeniach:**
  - iPhone (Safari)
  - Android (Chrome)
  - iPad (Safari)
  - Desktop (Chrome, Firefox, Safari, Edge)

### 3.3 SEO
- **Meta tagi:**
  - Title: "Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów"
  - Description: "Profesjonalne nagłośnienie, oświetlenie sceniczne i produkcja wydarzeń. Obsługa koncertów, festiwali i eventów. Warszawa i cała Polska."
  - Keywords: nagłośnienie, oświetlenie sceniczne, produkcja eventów, wynajem sprzętu
- **Structured Data (Schema.org):**
  - LocalBusiness schema
  - Organization schema
  - Service schema
- **Sitemap.xml:** automatycznie generowany
- **robots.txt:** prawidłowo skonfigurowany
- **Canonical URLs:** dla każdej strony
- **Alt text:** dla wszystkich obrazów
- **Semantic HTML5:** prawidłowa struktura

### 3.4 Dostępność (Accessibility)
- **WCAG 2.1 Level AA compliance**
- **Kontrast kolorów:** min. 4.5:1 dla tekstu
- **Nawigacja klawiaturą:** pełna funkcjonalność
- **Screen reader friendly:** aria-labels gdzie potrzebne
- **Focus indicators:** widoczne dla wszystkich interaktywnych elementów

### 3.5 Bezpieczeństwo
- **HTTPS:** obowiązkowe (SSL certificate)
- **Walidacja formularzy:** po stronie klienta i serwera
- **Ochrona przed spamem:** reCAPTCHA v3 lub hCaptcha
- **RODO compliance:**
  - Polityka prywatności
  - Zgoda na przetwarzanie danych
  - Informacja o administratorze danych
- **XSS protection:** sanitization inputów
- **CSRF protection:** dla formularzy

### 3.6 Kompatybilność Przeglądarek
- **Wsparcie dla:**
  - Chrome (ostatnie 2 wersje)
  - Firefox (ostatnie 2 wersje)
  - Safari (ostatnie 2 wersje)
  - Edge (ostatnie 2 wersje)
- **Graceful degradation:** dla starszych przeglądarek

---

## 4. Design Requirements

### 4.1 Kolorystyka (Przykładowa - DO EDYCJI)
- **Tło główne:** #000000 (czarny) lub #1a1a1a (ciemny szary)
- **Tło sekcji:** #0f0f0f (bardzo ciemny szary)
- **Tekst główny:** #ffffff (biały)
- **Tekst drugorzędny:** #cccccc (jasny szary)
- **Akcenty:**
  - #ffa500 (pomarańczowy) - dla CTA
  - #ffd700 (złoty) - dla highlightów
  - #00bfff (niebieski) - dla linków
- **Hover states:** jaśniejsze odcienie kolorów akcentowych

### 4.2 Typografia (Przykładowa - DO EDYCJI)
- **Font główny:** Inter, Poppins, lub Montserrat (Google Fonts)
- **Font nagłówków:** Bold wariant fontu głównego
- **Rozmiary:**
  - H1: 48px (desktop), 32px (mobile)
  - H2: 36px (desktop), 28px (mobile)
  - H3: 24px (desktop), 20px (mobile)
  - Body: 16px (desktop), 14px (mobile)
  - Small: 14px (desktop), 12px (mobile)
- **Line height:** 1.6 dla body, 1.2 dla nagłówków

### 4.3 Spacing
- **Container max-width:** 1200px
- **Padding sekcji:** 80px (desktop), 40px (mobile)
- **Gap między elementami:** 24px (desktop), 16px (mobile)

### 4.4 Komponenty UI
- **Przyciski:**
  - Primary: pomarańczowy, padding 16px 32px, border-radius 4px
  - Secondary: transparent z border, padding 16px 32px
- **Karty:**
  - Tło: ciemny, border-radius 8px
  - Shadow: subtelny
  - Hover: scale 1.05, transition 0.3s
- **Formularz:**
  - Input: ciemne tło, biały tekst, border, padding 12px
  - Focus: border w kolorze akcentowym

---

## 5. Content Requirements

### 5.1 Teksty (Przykładowe - DO EDYCJI)

**Hero section:**
- "Obsługa techniczna koncertów, eventów i festiwali"
- "Nagłośnienie koncertowe, eventowe i konferencyjne"
- "Oświetlenie i multimedia"
- "Kompleksowa produkcja wydarzeń"

**O nas:**
- "Astral Concert – profesjonalna obsługa techniczna koncertów oraz eventów"
- "Obsługa techniczna eventu ma ogromne znaczenie nie tylko dla przebiegu imprezy zgodnie z planem, ale również dla osiągnięcia zamierzonych efektów dźwiękowych i wizualnych."
- "Firma Astral Concert specjalizuje się w nagłośnieniu oraz oświetleniu scenicznym."
- "Dysponujemy najwyższej jakości sprzętem do obsługi zarówno dużych imprez plenerowych, jak i małych kameralnych eventów."
- "Ponad 20 lat doświadczenia w technicznej obsłudze imprez masowych i eventów."

**Oferta - Nagłośnienie:**
- "Nagłośnienie imprez plenerowych, bankietów, pokazów mody i konferencji"
- "Firma Astral Concert dysponuje niezwykle popularnymi na Zachodzie systemami nagłośnieniowymi AiRAY i ViRAY Coda Audio."
- "Nasze systemy nagłośnieniowe sprawdzają się podczas realizacji festiwali rockowych, koncertów muzyki klasycznej, koncertów jazzowych czy też eventów firmowych."

**Oferta - Oświetlenie:**
- "Wynajem oświetlenia estradowego i scen estradowych"
- "Jesteśmy znani zarówno z profesjonalnego nagłośnienia festiwali, koncertów oraz eventów, jak i oświetlenia scenicznego."
- "Możemy pochwalić się współpracą z większością polskich artystów oraz wieloma zagranicznymi gwiazdami."

### 5.2 Obrazy
- **Hero images:** wysokiej jakości zdjęcia z eventów (min. 1920x1080px)
- **Realizacje:** min. 12 zdjęć z realizacji (min. 800x600px)
- **Logotypy klientów:** SVG lub PNG z transparentnym tłem
- **Ikony usług:** SVG icons
- **Format:** WebP z fallback do JPG/PNG

---

## 6. Integracje

### 6.1 Email Service
- **Formularz kontaktowy:** wysyłka przez SMTP lub service (SendGrid, Mailgun)
- **Email template:** profesjonalny template HTML
- **Notifications:** powiadomienie do firmy + auto-odpowiedź do klienta

### 6.2 Social Media
- **Facebook:** link do profilu
- **Instagram:** link do profilu
- **Ikony:** Font Awesome lub podobne

### 6.3 Google Services (Opcjonalnie)
- **Google Maps:** embed mapki z lokalizacją
- **Google Analytics:** tracking odwiedzin
- **Google Search Console:** monitoring SEO

---

## 7. Testowanie

### 7.1 Testy Funkcjonalne
- [ ] Wszystkie linki działają
- [ ] Formularz wysyła email
- [ ] Walidacja formularza działa
- [ ] Menu działa na wszystkich urządzeniach
- [ ] Smooth scroll działa
- [ ] Lazy loading obrazów działa

### 7.2 Testy Wydajności
- [ ] Lighthouse Performance > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 5s
- [ ] Obrazy są zoptymalizowane

### 7.3 Testy Responsywności
- [ ] Mobile (< 768px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (> 1024px)

### 7.4 Testy SEO
- [ ] Meta tagi są prawidłowe
- [ ] Structured data jest poprawny
- [ ] Sitemap.xml jest dostępny
- [ ] robots.txt jest poprawny
- [ ] Alt text dla wszystkich obrazów

### 7.5 Testy Dostępności
- [ ] WCAG 2.1 AA compliance
- [ ] Nawigacja klawiaturą działa
- [ ] Screen reader test
- [ ] Kontrast kolorów jest wystarczający

---

## 8. Deployment i Hosting

### 8.1 Hosting Requirements
- **Platform:** Vercel, Netlify, lub dedykowany hosting
- **SSL:** obowiązkowe (HTTPS)
- **CDN:** dla szybkiego ładowania
- **Backup:** automatyczne kopie zapasowe

### 8.2 Domain
- **Domena:** [do uzupełnienia]
- **DNS:** prawidłowo skonfigurowany
- **Email:** możliwość odbierania emaili na domenie

---

## 9. Maintenance

### 9.1 Aktualizacje Treści
- Możliwość aktualizacji:
  - Realizacji (dodawanie nowych)
  - Tekstów
  - Obrazów
- **Opcja 1:** Headless CMS (Strapi, Contentful)
- **Opcja 2:** Edycja przez developera

### 9.2 Monitoring
- **Uptime monitoring:** sprawdzanie dostępności strony
- **Error tracking:** monitoring błędów (Sentry)
- **Analytics:** Google Analytics dla statystyk

---

## 10. Timeline

### Faza 1: Design (2-3 tygodnie)
- Wireframes
- Mockupy
- Style guide
- Zatwierdzenie designu

### Faza 2: Development (4-6 tygodni)
- Setup projektu
- Implementacja komponentów
- Integracja formularza
- Optymalizacja

### Faza 3: Content & SEO (2 tygodnie)
- Przygotowanie treści
- Dodanie obrazów
- Optymalizacja SEO

### Faza 4: Testing (1-2 tygodnie)
- Testy funkcjonalne
- Testy wydajności
- Testy responsywności
- Poprawki

### Faza 5: Launch (1 tydzień)
- Deploy
- Finalne testy
- Monitoring

**Total:** 10-14 tygodni

---

**Status:** Draft - Wszystkie dane są przykładowe i bazują na stronie Astral Concert  
**Do edycji:** Wszystkie sekcje oznaczone jako "PRZYKŁADOWE - DO EDYCJI" wymagają uzupełnienia rzeczywistymi danymi

