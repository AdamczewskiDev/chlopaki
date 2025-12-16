# Deployment na GitHub Pages - Przewodnik

## Wymagania

1. Repozytorium GitHub
2. GitHub Actions enabled
3. GitHub Pages enabled w ustawieniach repo

## Krok po kroku

### 1. Konfiguracja Next.js dla GitHub Pages

GitHub Pages wymaga statycznego eksportu. Musimy:
- Włączyć `output: 'export'` w next.config.js
- Ustawić `basePath` (nazwa repo) i `assetPrefix`
- Usunąć API routes (nie działają na statycznym hostingu)

### 2. Alternatywa dla formularza

Ponieważ API routes nie działają na GitHub Pages, użyjemy:
- **Formspree** (najprostsze) - darmowy plan
- **Netlify Forms** - jeśli używasz Netlify
- **EmailJS** - client-side tylko

### 3. GitHub Actions Workflow

Automatyczny deploy przy każdym push do main branch.

## Instrukcje

Zobacz pliki konfiguracyjne w tym folderze.

