# NOIR

Концептуальный сайт авторской specialty-кофейни **NOIR**.  
Вымышленный проект. Все адреса, цены, контакты и данные меню — демонстрационные.

## Стек

- React 18 + Vite
- JavaScript (без TypeScript)
- CSS (переменные + mobile-first)
- GSAP + SplitType (умеренно, с учётом `prefers-reduced-motion`)
- React Router (6 страниц: Home, Menu, About, Gallery, Reservations, Contacts)
- Собственная RU/EN локализация через React Context

## Основной сценарий разработки — iPhone + GitHub + Vercel

1. Репозиторий создаётся на GitHub.
2. Файлы добавляются и редактируются через веб-интерфейс GitHub или приложение (например, Working Copy). Все исходники текстовые.
3. Vercel подключается к репозиторию как проект **Vite**. Build Command и Output Directory уже описаны в `vercel.json`.
4. Каждый `git push` в основную ветку запускает Preview/Production-сборку.
5. Просмотр и проверка результата — в Safari на iPhone по URL деплоя Vercel.

## Дополнительно: локальный запуск (для разработчиков)

Требуется Node.js 18+ и npm.

```bash
npm install
npm run dev
```
npm run build
npm run preview
src/
  app/         # точка входа, корневой компонент
  router/      # маршруты
  pages/       # 6 страниц
  components/  # layout и ui
  features/    # i18n, animations
  data/        # menu, gallery, meta
  assets/styles/
public/        # favicon, apple-touch-icon, og-image, robots
