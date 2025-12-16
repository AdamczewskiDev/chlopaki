# Instrukcja: Deployment na GitHub Pages

## ⚠️ Ważne zmiany dla GitHub Pages

GitHub Pages to **statyczny hosting**, więc:

1. ❌ **API Routes nie działają** - musimy użyć zewnętrznego serwisu (Formspree)
2. ✅ **Static Export** - Next.js eksportuje statyczne pliki HTML/CSS/JS
3. ✅ **BasePath** - automatycznie ustawiany na nazwę repo

## 📋 Krok po kroku

### Krok 1: Przygotowanie Formspree

1. Zarejestruj się na [https://formspree.io](https://formspree.io) (darmowy plan)
2. Kliknij "New Form"
3. Skopiuj endpoint URL (np. `https://formspree.io/f/xpzgkqyz`)
4. Dodaj do `.env.local`:
   ```env
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xpzgkqyz
   ```

### Krok 2: Aktualizacja formularza

Zamień `ContactForm` na `ContactFormFormspree` w `components/sections/ContactSection.tsx`:

```typescript
import { ContactFormFormspree } from '@/components/forms/ContactFormFormspree'
```

### Krok 3: Konfiguracja GitHub Pages

1. Przejdź do **Settings** → **Pages** w swoim repo
2. **Source**: wybierz **"GitHub Actions"**
3. Zapisz zmiany

### Krok 4: Push do GitHub

```bash
git add .
git commit -m "Configure for GitHub Pages"
git push origin main
```

### Krok 5: Sprawdź deployment

1. Przejdź do **Actions** w swoim repo
2. Zobacz workflow "Deploy to GitHub Pages"
3. Po zakończeniu, strona będzie dostępna pod:
   - `https://USERNAME.github.io/REPO_NAME`

## 🔧 Troubleshooting

### Problem: Strona nie ładuje się poprawnie

**Rozwiązanie**: Sprawdź czy `basePath` w `next.config.js` jest poprawny (nazwa repo).

### Problem: Obrazy nie ładują się

**Rozwiązanie**: Upewnij się, że obrazy są w folderze `public/` i używają ścieżek względnych.

### Problem: Formularz nie działa

**Rozwiązanie**: 
- Sprawdź czy `NEXT_PUBLIC_FORMSPREE_ENDPOINT` jest ustawiony
- Sprawdź console w przeglądarce pod kątem błędów
- Upewnij się, że używasz `ContactFormFormspree` zamiast `ContactForm`

## 📝 Alternatywy dla formularza

Jeśli nie chcesz używać Formspree:

1. **EmailJS** - client-side tylko
2. **Netlify Forms** - jeśli używasz Netlify
3. **Web3Forms** - prosty alternatywa

## 🎯 Następne kroki

Po wdrożeniu:
1. Dodaj custom domain (opcjonalnie)
2. Skonfiguruj Google Analytics
3. Dodaj rzeczywiste obrazy
4. Zoptymalizuj SEO

