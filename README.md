# Strona Wizytówka - Firma Nagłośnieniowa

Strona wizytówka dla firmy nagłośnieniowej zbudowana w Next.js.

## 🚀 Deployment na GitHub Pages

### Wymagania

1. Repozytorium GitHub
2. GitHub Actions enabled
3. GitHub Pages enabled w ustawieniach repo

### Kroki do wdrożenia

1. **Skonfiguruj Formspree (dla formularza kontaktowego)**
   - Zarejestruj się na [Formspree.io](https://formspree.io)
   - Utwórz nowy formularz
   - Skopiuj endpoint URL
   - Dodaj do `.env.local`:
     ```
     NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
     ```

2. **Włącz GitHub Pages**
   - Przejdź do Settings → Pages w swoim repo
   - Source: wybierz "GitHub Actions"

3. **Push do main branch**
   - GitHub Actions automatycznie zbuduje i wdroży stronę
   - Strona będzie dostępna pod: `https://USERNAME.github.io/REPO_NAME`

### Lokalny development

```bash
npm install
npm run dev
```

### Build dla produkcji

```bash
npm run build
```

## 📁 Struktura projektu

- `app/` - Next.js App Router
- `components/` - React komponenty
- `content/` - Statyczne dane (usługi, realizacje)
- `public/` - Statyczne pliki (obrazy, etc.)

## 🛠️ Technologie

- Next.js 16
- TypeScript
- Tailwind CSS
- React Hook Form
- Framer Motion

## 📝 Notatki

- API routes nie działają na GitHub Pages (używamy Formspree)
- Obrazy muszą być w folderze `public/`
- BasePath jest automatycznie ustawiany na nazwę repo

