# ✅ Checklist: Deployment na GitHub Pages

## Przed wdrożeniem

- [ ] **Formspree Setup**
  - [ ] Zarejestrowany na formspree.io
  - [ ] Utworzony nowy formularz
  - [ ] Skopiowany endpoint URL
  - [ ] Dodany do `.env.local`: `NEXT_PUBLIC_FORMSPREE_ENDPOINT=...`

- [ ] **GitHub Repository**
  - [ ] Repo utworzone na GitHub
  - [ ] Kod wypushowany do repo
  - [ ] GitHub Pages enabled (Settings → Pages → Source: GitHub Actions)

- [ ] **Konfiguracja**
  - [ ] `next.config.js` ma `output: 'export'`
  - [ ] `basePath` jest ustawiony (automatycznie z nazwy repo)
  - [ ] `ContactSection` używa `ContactFormFormspree`
  - [ ] `.nojekyll` jest w folderze `public/`

- [ ] **Test lokalny**
  - [ ] `npm run build` działa bez błędów
  - [ ] Folder `out/` został wygenerowany
  - [ ] Formularz działa z Formspree endpoint

## Po wdrożeniu

- [ ] **Sprawdzenie**
  - [ ] Strona działa pod `https://USERNAME.github.io/REPO_NAME`
  - [ ] Wszystkie sekcje się ładują
  - [ ] Formularz kontaktowy działa
  - [ ] Obrazy się ładują
  - [ ] Responsywność działa

- [ ] **SEO**
  - [ ] Sitemap dostępny: `/sitemap.xml`
  - [ ] Robots.txt dostępny: `/robots.txt`
  - [ ] Meta tagi są poprawne

## Troubleshooting

Jeśli coś nie działa:
1. Sprawdź GitHub Actions logs
2. Sprawdź console w przeglądarce
3. Sprawdź czy `basePath` jest poprawny
4. Sprawdź czy Formspree endpoint jest ustawiony

