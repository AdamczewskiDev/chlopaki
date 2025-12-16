# 🚀 Quick Start: GitHub Pages Deployment

## Szybki przewodnik (5 minut)

### 1. Formspree Setup (2 min)

1. Idź na [formspree.io](https://formspree.io) i zarejestruj się (darmowe)
2. Kliknij "New Form"
3. Skopiuj endpoint URL (np. `https://formspree.io/f/xpzgkqyz`)
4. Utwórz plik `.env.local`:
   ```env
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xpzgkqyz
   ```

### 2. GitHub Pages Setup (1 min)

1. W GitHub repo: **Settings** → **Pages**
2. **Source**: wybierz **"GitHub Actions"**
3. Zapisz

### 3. Push do GitHub (2 min)

```bash
git add .
git commit -m "Configure for GitHub Pages"
git push origin main
```

### 4. Sprawdź deployment

1. Przejdź do **Actions** w GitHub
2. Zobacz workflow "Deploy to GitHub Pages"
3. Po zakończeniu: `https://USERNAME.github.io/REPO_NAME`

## ✅ Gotowe!

Strona jest już wdrożona. Każdy push do `main` automatycznie aktualizuje stronę.

## 📝 Ważne

- **Nazwa repo** = basePath (automatycznie)
- **Formspree** = formularz kontaktowy działa
- **Obrazy** = muszą być w `public/`
- **API routes** = nie działają (używamy Formspree)

## 🔧 Jeśli coś nie działa

Zobacz pełną instrukcję: `docs/deployment/github-pages-instructions.md`

