# UX Design: Strona Wizytówka dla Firmy Nagłośnieniowej

**Dokument:** UX Design & Wireframes  
**Wersja:** 1.0  
**Data:** 2024-01-01  
**Bazowane na:** [Astral Concert](https://astralconcert.pl/)  
**Status:** Przykładowe - DO EDYCJI

---

## 1. Przegląd Designu

### 1.1 Koncepcja Designu
Strona wizytówka dla firmy nagłośnieniowej z profesjonalnym, eleganckim designem nawiązującym do branży eventowej. Ciemna kolorystyka (czarny/ciemny szary) z akcentami w kolorach związanych z oświetleniem scenicznym.

### 1.2 Style Guide

#### Kolorystyka (PRZYKŁADOWA - DO EDYCJI)

**Paleta główna:**
- **Tło główne:** `#000000` (czarny)
- **Tło sekcji:** `#0f0f0f` (bardzo ciemny szary)
- **Tło kart:** `#1a1a1a` (ciemny szary)
- **Tekst główny:** `#ffffff` (biały)
- **Tekst drugorzędny:** `#cccccc` (jasny szary)
- **Tekst pomocniczy:** `#999999` (szary)

**Paleta akcentów:**
- **Akcent główny:** `#ffa500` (pomarańczowy) - dla CTA i highlightów
- **Akcent drugi:** `#ffd700` (złoty) - dla ważnych elementów
- **Akcent trzeci:** `#00bfff` (niebieski) - dla linków
- **Hover:** `#ff8c00` (ciemniejszy pomarańczowy)

**Status colors:**
- **Sukces:** `#4caf50` (zielony)
- **Błąd:** `#f44336` (czerwony)
- **Ostrzeżenie:** `#ff9800` (pomarańczowy)
- **Info:** `#2196f3` (niebieski)

#### Typografia (PRZYKŁADOWA - DO EDYCJI)

**Font główny:** Inter (Google Fonts)
- Regular: 400
- Medium: 500
- SemiBold: 600
- Bold: 700

**Rozmiary:**
- **H1:** 48px (desktop) / 32px (mobile) - Bold
- **H2:** 36px (desktop) / 28px (mobile) - Bold
- **H3:** 24px (desktop) / 20px (mobile) - SemiBold
- **H4:** 20px (desktop) / 18px (mobile) - SemiBold
- **Body Large:** 18px (desktop) / 16px (mobile) - Regular
- **Body:** 16px (desktop) / 14px (mobile) - Regular
- **Small:** 14px (desktop) / 12px (mobile) - Regular
- **Caption:** 12px (desktop) / 11px (mobile) - Regular

**Line Height:**
- Nagłówki: 1.2
- Body: 1.6
- Small: 1.5

**Letter Spacing:**
- Nagłówki: -0.5px
- Body: 0px
- Uppercase: 1px

#### Spacing System

**Base unit:** 8px

**Scale:**
- 4px (0.5x)
- 8px (1x)
- 16px (2x)
- 24px (3x)
- 32px (4x)
- 40px (5x)
- 48px (6x)
- 64px (8x)
- 80px (10x)
- 96px (12x)

**Padding sekcji:**
- Desktop: 80px vertical, 24px horizontal
- Tablet: 60px vertical, 20px horizontal
- Mobile: 40px vertical, 16px horizontal

#### Border Radius

- **Small:** 4px (przyciski, małe elementy)
- **Medium:** 8px (karty, inputy)
- **Large:** 12px (duże karty, modale)
- **Round:** 50% (avatary, ikony okrągłe)

#### Shadows

- **Small:** `0 2px 4px rgba(0, 0, 0, 0.3)`
- **Medium:** `0 4px 8px rgba(0, 0, 0, 0.4)`
- **Large:** `0 8px 16px rgba(0, 0, 0, 0.5)`
- **Hover:** `0 12px 24px rgba(0, 0, 0, 0.6)`

#### Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px
- **Large Desktop:** > 1440px

---

## 2. Komponenty UI

### 2.1 Przyciski (Buttons)

#### Primary Button
```
Background: #ffa500 (pomarańczowy)
Text: #000000 (czarny)
Padding: 16px 32px
Border-radius: 4px
Font: 16px, SemiBold
Hover: background #ff8c00, scale 1.05
Transition: all 0.3s ease
```

#### Secondary Button
```
Background: transparent
Border: 2px solid #ffa500
Text: #ffa500
Padding: 14px 30px
Border-radius: 4px
Font: 16px, SemiBold
Hover: background #ffa500, color #000000
Transition: all 0.3s ease
```

#### Text Button
```
Background: transparent
Text: #ffffff
Padding: 12px 24px
Font: 16px, Medium
Hover: color #ffa500
Transition: color 0.3s ease
```

### 2.2 Karty (Cards)

#### Service Card
```
Background: #1a1a1a
Border-radius: 8px
Padding: 32px
Shadow: medium
Hover: scale 1.05, shadow large
Transition: all 0.3s ease
```

#### Realization Card
```
Background: #1a1a1a
Border-radius: 8px
Overflow: hidden
Aspect ratio: 16:9 (dla obrazów)
Hover: scale 1.03, shadow large
Transition: all 0.3s ease
```

### 2.3 Formularz (Form)

#### Input Field
```
Background: #1a1a1a
Border: 1px solid #333333
Border-radius: 4px
Padding: 12px 16px
Color: #ffffff
Font: 16px, Regular
Focus: border-color #ffa500, outline none
Placeholder: #999999
```

#### Textarea
```
Background: #1a1a1a
Border: 1px solid #333333
Border-radius: 4px
Padding: 12px 16px
Color: #ffffff
Font: 16px, Regular
Min-height: 120px
Resize: vertical
Focus: border-color #ffa500, outline none
```

#### Checkbox
```
Size: 20px x 20px
Border: 2px solid #333333
Border-radius: 4px
Background: #1a1a1a
Checked: background #ffa500, border-color #ffa500
Focus: outline 2px solid #ffa500, outline-offset 2px
```

### 2.4 Navigation

#### Header
```
Background: rgba(0, 0, 0, 0.95)
Backdrop-filter: blur(10px)
Height: 80px (desktop) / 60px (mobile)
Padding: 0 24px
Position: sticky
Top: 0
Z-index: 1000
Border-bottom: 1px solid rgba(255, 255, 255, 0.1)
```

#### Menu Item
```
Color: #ffffff
Font: 16px, Medium
Padding: 8px 16px
Hover: color #ffa500
Transition: color 0.3s ease
```

#### Dropdown Menu
```
Background: #1a1a1a
Border-radius: 8px
Padding: 8px
Shadow: large
Min-width: 200px
```

### 2.5 Icons

**Biblioteka:** Font Awesome 6 lub Heroicons
**Rozmiar:** 24px (standard), 32px (duże), 16px (małe)
**Color:** #ffffff (domyślnie), #ffa500 (akcent)

---

## 3. Wireframes - Struktura Strony

### 3.1 Strona Główna - Desktop Layout

```
┌─────────────────────────────────────────────────────────┐
│ HEADER (Sticky)                                         │
│ [Logo]  [Home] [O nas] [Oferta▼] [Realizacje] [Kontakt]│
│                                    [FB] [IG]            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ HERO SECTION (Full width, 100vh)                       │
│ ┌───────────────────────────────────────────────────┐ │
│ │ Carousel: 4 slides                                 │ │
│ │ [Slide 1] "Obsługa techniczna koncertów..."       │ │
│ │ [Slide 2] "Nagłośnienie koncertowe..."             │ │
│ │ [Slide 3] "Oświetlenie i multimedia"              │ │
│ │ [Slide 4] "Kompleksowa produkcja wydarzeń"        │ │
│ │ [◀ Prev] [Next ▶]                                 │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: O NAS (Container: 1200px)                     │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Astral Concert – profesjonalna obsługa..."    │ │
│ │                                                     │ │
│ │ [Tekst opisowy o firmie - 2-3 akapity]            │ │
│ │                                                     │ │
│ │ ┌──────────────┐  ┌──────────────┐                │ │
│ │ │ Kim jesteśmy │  │ Co robimy    │                │ │
│ │ │ [Tekst]      │  │ [Tekst]      │                │ │
│ │ └──────────────┘  └──────────────┘                │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: REALIZACJE (Container: 1200px)                │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Nasza działalność" / "Realizacje"            │ │
│ │                                                     │ │
│ │ ┌────┐ ┌────┐ ┌────┐ ┌────┐                        │ │
│ │ │Img │ │Img │ │Img │ │Img │  (Grid 4 kolumny)     │ │
│ │ │Txt │ │Txt │ │Txt │ │Txt │                        │ │
│ │ │[+] │ │[+] │ │[+] │ │[+] │                        │ │
│ │ └────┘ └────┘ └────┘ └────┘                        │ │
│ │ ┌────┐ ┌────┐ ┌────┐ ┌────┐                        │ │
│ │ │Img │ │Img │ │Img │ │Img │                        │ │
│ │ │Txt │ │Txt │ │Txt │ │Txt │                        │ │
│ │ │[+] │ │[+] │ │[+] │ │[+] │                        │ │
│ │ └────┘ └────┘ └────┘ └────┘                        │ │
│ │ [Load More] lub [Zobacz wszystkie]                 │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: OFERTA (Container: 1200px)                     │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Zorganizujemy całe show" / "Oferta"          │ │
│ │                                                     │ │
│ │ ┌────────┐ ┌────────┐ ┌────────┐                  │ │
│ │ │[Icon]  │ │[Icon]  │ │[Icon]  │  (Grid 3 kolumny)│ │
│ │ │Nagłoś. │ │Oświetl.│ │Produkc.│                  │ │
│ │ │[Więcej]│ │[Więcej]│ │[Więcej]│                  │ │
│ │ └────────┘ └────────┘ └────────┘                  │ │
│ │ ┌────────┐ ┌────────┐                             │ │
│ │ │[Icon]  │ │[Icon]  │                             │ │
│ │ │Sceny   │ │Multimed│                             │ │
│ │ │[Więcej]│ │[Więcej]│                             │ │
│ │ └────────┘ └────────┘                             │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: SZCZEGÓŁY USŁUG (Container: 1200px)            │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Nagłośnienie imprez plenerowych..."           │ │
│ │ [Szczegółowy tekst o nagłośnieniu]                 │ │
│ │                                                     │ │
│ │ H2: "Wynajem oświetlenia estradowego..."           │ │
│ │ [Szczegółowy tekst o oświetleniu]                  │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: REFERENCJE (Container: 1200px)                  │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Zaufali nam" / "Nasi klienci"                 │ │
│ │                                                     │ │
│ │ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                │ │
│ │ │Logo│ │Logo│ │Logo│ │Logo│ │Logo│  (Grid 5 kol.) │ │
│ │ └────┘ └────┘ └────┘ └────┘ └────┘                │ │
│ │ "... I WIELE INNYCH"                               │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ SECTION: KONTAKT (Container: 1200px)                    │
│ ┌───────────────────────────────────────────────────┐ │
│ │ H2: "Skontaktuj się z nami"                        │ │
│ │                                                     │ │
│ │ ┌──────────────┐  ┌──────────────┐                │ │
│ │ │ FORMULARZ    │  │ DANE KONTAKT.│                │ │
│ │ │ [Imię]       │  │ 📞 501 020 522│                │ │
│ │ │ [Email]      │  │ ✉ office@... │                │ │
│ │ │ [Telefon]    │  │ 📍 Adres...  │                │ │
│ │ │ [Temat]      │  │ [Mapka?]     │                │ │
│ │ │ [Wiadomość]  │  │              │                │ │
│ │ │ [✓ RODO]     │  │              │                │ │
│ │ │ [Wyślij]     │  │              │                │ │
│ │ └──────────────┘  └──────────────┘                │ │
│ └───────────────────────────────────────────────────┘ │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ FOOTER                                                   │
│ ┌───────────────────────────────────────────────────┐ │
│ │ [Logo]                                             │ │
│ │                                                     │ │
│ │ ┌──────────┐ ┌──────────┐ ┌──────────┐            │ │
│ │ │Kim jeste-│ │Co robimy │ │Oferta    │            │ │
│ │ │śmy      │ │          │ │[Lista]   │            │ │
│ │ │[Tekst]  │ │[Tekst]   │ │          │            │ │
│ │ └──────────┘ └──────────┘ └──────────┘            │ │
│ │                                                     │ │
│ │ [FB] [IG]  "Projekt i realizacja [Agencja]"       │ │
│ │ Copyright © 2024                                   │ │
│ └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Mobile Layout

```
┌─────────────────────┐
│ HEADER (60px)       │
│ [☰] [Logo]    [FB][IG]│
├─────────────────────┤
│                     │
│ HERO (100vh)        │
│ [Carousel]          │
│ [Slide 1]           │
│ [◀] [●] [●] [●] [▶] │
│                     │
├─────────────────────┤
│ O NAS               │
│ [Tekst]             │
│                     │
├─────────────────────┤
│ REALIZACJE          │
│ ┌──┐ ┌──┐          │
│ │  │ │  │  (2 kol.) │
│ └──┘ └──┘          │
│ ┌──┐ ┌──┐          │
│ │  │ │  │          │
│ └──┘ └──┘          │
│                     │
├─────────────────────┤
│ OFERTA              │
│ ┌──────────┐        │
│ │ [Icon]   │        │
│ │ Nagłoś.  │        │
│ │ [Więcej] │        │
│ └──────────┘        │
│ ┌──────────┐        │
│ │ [Icon]   │        │
│ │ Oświetl. │        │
│ │ [Więcej] │        │
│ └──────────┘        │
│ (Stack vertical)     │
│                     │
├─────────────────────┤
│ REFERENCJE          │
│ ┌──┐ ┌──┐ ┌──┐    │
│ │  │ │  │ │  │     │
│ └──┘ └──┘ └──┘    │
│                     │
├─────────────────────┤
│ KONTAKT             │
│ ┌──────────────┐    │
│ │ FORMULARZ    │    │
│ │ [Imię]       │    │
│ │ [Email]      │    │
│ │ [Telefon]    │    │
│ │ [Wiadomość]  │    │
│ │ [✓ RODO]     │    │
│ │ [Wyślij]     │    │
│ └──────────────┘    │
│                     │
│ DANE KONTAKTOWE     │
│ 📞 501 020 522      │
│ ✉ office@...       │
│ 📍 Adres...         │
│                     │
├─────────────────────┤
│ FOOTER              │
│ [Logo]              │
│ [Tekst]             │
│ [FB] [IG]           │
│ Copyright           │
└─────────────────────┘
```

---

## 4. User Flows

### 4.1 Flow: Przeglądanie Oferty

```
Start → Strona główna
  ↓
Scroll do sekcji "Oferta"
  ↓
Kliknięcie karty "Nagłośnienie"
  ↓
Przewinięcie do szczegółów nagłośnienia
  ↓
Kliknięcie "Skontaktuj się" lub scroll do formularza
  ↓
Wypełnienie formularza
  ↓
Wysłanie zapytania
  ↓
Potwierdzenie wysłania
```

### 4.2 Flow: Przeglądanie Realizacji

```
Start → Strona główna
  ↓
Kliknięcie "Realizacje" w menu lub scroll
  ↓
Przeglądanie gridu realizacji
  ↓
Kliknięcie "Więcej" na wybranej realizacji
  ↓
[Opcjonalnie: Modal/lightbox z większym zdjęciem i opisem]
  ↓
Powrót do gridu lub scroll do formularza
```

### 4.3 Flow: Kontakt

```
Start → Strona główna
  ↓
Kliknięcie "Kontakt" w menu lub scroll do sekcji
  ↓
Wypełnienie formularza:
  - Imię i nazwisko
  - Email
  - Telefon (opcjonalnie)
  - Temat
  - Wiadomość
  - Zgoda RODO
  ↓
Walidacja formularza
  ↓
Wysłanie
  ↓
Komunikat sukcesu
  ↓
[Opcjonalnie: Auto-odpowiedź email]
```

---

## 5. Interakcje i Animacje

### 5.1 Scroll Animations

**Fade In:**
- Sekcje pojawiają się z fade-in przy scrollowaniu
- Delay: 100ms między elementami
- Duration: 600ms

**Slide Up:**
- Karty w gridzie slide-up przy pojawieniu się
- Stagger: 100ms między kartami
- Duration: 500ms

### 5.2 Hover Effects

**Karty usług:**
- Scale: 1.05
- Shadow: zwiększona
- Transition: 0.3s ease

**Przyciski:**
- Background color change
- Scale: 1.02
- Transition: 0.3s ease

**Realizacje:**
- Overlay z tytułem
- Scale: 1.03
- Transition: 0.3s ease

### 5.3 Micro-interactions

**Formularz:**
- Input focus: border color change + glow
- Checkbox: scale animation przy kliknięciu
- Button: loading state podczas wysyłania
- Success/Error: slide-in notification

**Carousel:**
- Smooth transition między slajdami
- Auto-play z pauzą przy hover
- Dot indicators aktywny state

---

## 6. Accessibility Considerations

### 6.1 Keyboard Navigation
- Wszystkie interaktywne elementy dostępne przez Tab
- Focus indicators widoczne (outline: 2px solid #ffa500)
- Skip to content link na początku strony
- Escape zamyka modale/dropdowny

### 6.2 Screen Readers
- Semantic HTML5 (header, nav, main, section, footer)
- ARIA labels dla ikon bez tekstu
- Alt text dla wszystkich obrazów
- ARIA live regions dla dynamicznych treści

### 6.3 Visual
- Kontrast kolorów min. 4.5:1
- Focus indicators widoczne
- Tekst nie mniejszy niż 14px
- Touch targets min. 44x44px

---

## 7. Responsive Design Details

### 7.1 Mobile (< 768px)

**Zmiany:**
- Hamburger menu zamiast pełnego menu
- Grid realizacji: 2 kolumny zamiast 4
- Grid oferty: 1 kolumna (stack)
- Formularz: pełna szerokość
- Padding sekcji: 40px zamiast 80px
- Font sizes: zmniejszone o 20-30%

**Touch optimizations:**
- Większe przyciski (min. 44x44px)
- Większe odstępy między elementami
- Swipe gestures dla carousel

### 7.2 Tablet (768px - 1024px)

**Zmiany:**
- Grid realizacji: 3 kolumny
- Grid oferty: 2 kolumny
- Menu: może być hamburger lub compact
- Padding sekcji: 60px

### 7.3 Desktop (> 1024px)

**Zmiany:**
- Pełny layout z wszystkimi elementami
- Grid realizacji: 4 kolumny
- Grid oferty: 3 kolumny (lub 5 w jednym rzędzie)
- Hover effects aktywne
- Większe obrazy i więcej whitespace

---

## 8. Performance Considerations

### 8.1 Image Optimization
- WebP format z fallback do JPG
- Lazy loading dla obrazów poniżej fold
- Responsive images (srcset)
- Compression: max 200KB per image
- Thumbnails dla realizacji: 400x300px
- Hero images: 1920x1080px (optymalizowane)

### 8.2 Code Optimization
- Minified CSS i JavaScript
- Critical CSS inline
- Defer non-critical JavaScript
- Tree shaking dla nieużywanych kodów

### 8.3 Loading Strategy
- Above-the-fold content: priorytet
- Below-the-fold: lazy load
- Fonts: preload critical, async dla reszty
- Icons: SVG sprite lub icon font

---

## 9. Prototypy i Mockupy

### 9.1 Narzędzia Sugerowane
- **Wireframes:** Figma, Sketch, Adobe XD
- **Prototypy:** Figma (interactive), InVision
- **Design:** Figma, Sketch, Adobe XD

### 9.2 Deliverables

**Faza 1: Wireframes**
- [ ] Desktop wireframes (wszystkie sekcje)
- [ ] Mobile wireframes
- [ ] Tablet wireframes (opcjonalnie)

**Faza 2: Mockupy**
- [ ] Desktop mockupy (wszystkie sekcje)
- [ ] Mobile mockupy
- [ ] Style guide dokument

**Faza 3: Prototyp**
- [ ] Interactive prototype (Figma/InVision)
- [ ] User flow diagrams
- [ ] Animation specifications

---

## 10. Checklist Designu

### 10.1 Visual Design
- [ ] Style guide kompletny
- [ ] Kolorystyka zdefiniowana
- [ ] Typografia wybrana
- [ ] Spacing system ustalony
- [ ] Komponenty UI zaprojektowane
- [ ] Icons wybrane/stworzone

### 10.2 Layout
- [ ] Desktop layout zaprojektowany
- [ ] Mobile layout zaprojektowany
- [ ] Tablet layout zaprojektowany (opcjonalnie)
- [ ] Grid system zdefiniowany
- [ ] Breakpoints ustalone

### 10.3 Interakcje
- [ ] Hover states zdefiniowane
- [ ] Focus states zdefiniowane
- [ ] Animacje określone
- [ ] Transitions określone
- [ ] Loading states zdefiniowane

### 10.4 Accessibility
- [ ] Kontrast kolorów sprawdzony
- [ ] Keyboard navigation przetestowana
- [ ] Screen reader compatibility
- [ ] Focus indicators widoczne

### 10.5 Content
- [ ] Wszystkie teksty przygotowane
- [ ] Placeholder images przygotowane
- [ ] Icons wybrane
- [ ] Logo przygotowane

---

**Status:** Przykładowe - Wszystkie dane bazują na stronie Astral Concert  
**Do edycji:** Kolorystyka, typografia, treści wymagają dostosowania do rzeczywistych potrzeb

