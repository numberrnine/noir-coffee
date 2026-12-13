# NOIR · Визуальный продакшен

Ветка noir-visual-production от noir-premium-redesign (ed2ddec). Использован интерфейс предыдущего прототипа 568d097. React 18, Router, Vite, стили компонентов и существующая локализация сохранены. Бронирование только проверяет поля локально. Адрес, схема и часы демонстрационные. В исходных данных вместо цен стоит ···, суммы из прототипа не добавлены.

## Изображения

Создано 40 новых сюжетов — 38 кадров товаров и две композиции интерьера. Ещё пять изображений взяты из прототипа. [Манифест](assets-manifest.json) и [источники](IMAGE_SOURCES.md). Пилот из espresso, pistachio-cloud, basque-cheesecake и avocado-toast просмотрен перед генерацией остальных. Единый боковой свет, натуральная посуда, орех, камень, лён. После нарезки проверены соответствие, отсутствие явных склеек, надписей и повторов. Это визуализации, не подтверждение ингредиентов.

Девять листов 1122 × 1402 по четыре кадра и один 1586 × 992 на два. Срезаны края панелей, экспортированы WebP 544 × 680 и 288 × 360. Не получены исходники 1600 × 2000 на каждый продукт. Для печати или полноэкранного увеличения нужна отдельная генерация. При повторении использовать sheets в порядке индексов, panel от 1, сопоставлять по id и проверять границы до экспорта. Манифест хранит полную историю, компактный menu-media.json используется в браузере. Для каждого товара srcset, sizes, alt RU/EN, фиксированные пропорции и lazy ниже первых четырёх. 79 различных Git-хешей у 76 файлов меню и 3 файлов обложки. Общий размер около 3 МиБ. Обложка 1536 × 864, 864 × 1536 и 432 × 768, приоритет загрузки на главной.

![Меню](docs/visual/menu.webp)

## Интерфейс и движение

Тёмный орех и слоновая кость, Cormorant Garamond и Manrope. [Сравнение гарнитур и лицензий](THIRD_PARTY_NOTICES.md). Коммерческие шрифты и платные API не приобретались. Перед покупкой согласовать бюджет, комплект начертаний, домены и объём трафика.

GSAP, ScrollTrigger, SplitType, CSS Modules и общий слой стилей. Ритм 200 / 380 / 740 / 1350 мс. Раскрытие строк и CTA, плавное приближение интерьера, параллакс только с точным указателем на широком экране, маски, последовательное появление карточек, подчёркивание категории, реакции на нажатия, переходы маршрутов. Правая панель и просмотр фотографий используют dialog, Escape и блокировку прокрутки. Галерея поддерживает стрелки и горизонтальный жест. matchMedia.revert и восстановление SplitType при размонтировании. Системное сокращение движения отключает GSAP и сокращает CSS-переходы.

## Проверка

- npm run build успешно. Chromium, Playwright, dist, 375, 390, 430, 768, 1024, 1440, 1920 px. Просмотрены 42 скриншота RU. На шести страницах обеих локалей проверена ширина документа. Ошибок JS и консоли в прогоне не зарегистрировано. Проверены декодирование изображений, все фильтры (38 / 7 / 4 / 5 / 8 / 4 / 4 / 6), меню, Escape, переходы, галерея с клавиатуры, ошибки пустой формы. Матрица размеров с reduced motion, дополнительный сценарий с движением.
- [Три замера](docs/visual/lighthouse.json). Lighthouse 13.8.0, mobile simulate, локальный HTTP, только главная страница. Первый результат 86/95, LCP 4,13 с. После приоритизации обложки, изменения начальной видимости элементов и улучшения контраста последний результат 100/100, LCP 1,05 с, CLS 0,00016, TBT 48,5 мс, Speed Index 2,28 с. Баллы и LCP не измеряют завершение всей анимации. Не измерены полевой INP и скорость Vercel. TBT не заменяет INP.
- Safari, физический iPhone, жесты на реальном устройстве, длительное профилирование памяти и тесты со скринридером не проводились. Перед выпуском нужна отдельная проверка. Никаких действий с main и production.

![390 px](docs/visual/screens-390.webp)
![1440 px](docs/visual/screens-1440.webp)

## Файлы относительно ed2ddec

```
NOIR_VISUAL_PRODUCTION_REPORT.md
IMAGE_SOURCES.md
THIRD_PARTY_NOTICES.md
assets-manifest.json
docs/visual/lighthouse.json
docs/visual/menu.webp
docs/visual/screens-1440.webp
docs/visual/screens-390.webp
index.html
package.json
public/beans.webp
public/hero.webp
public/images/hero/desktop.webp
public/images/hero/mobile.webp
public/images/hero/small.webp
public/images/menu/bakery/almond-croissant-288.webp
public/images/menu/bakery/almond-croissant.webp
public/images/menu/bakery/cinnamon-roll-288.webp
public/images/menu/bakery/cinnamon-roll.webp
public/images/menu/bakery/croissant-288.webp
public/images/menu/bakery/croissant.webp
public/images/menu/bakery/pistachio-croissant-288.webp
public/images/menu/bakery/pistachio-croissant.webp
public/images/menu/breakfast/avocado-toast-288.webp
public/images/menu/breakfast/avocado-toast.webp
public/images/menu/breakfast/french-toast-288.webp
public/images/menu/breakfast/french-toast.webp
public/images/menu/breakfast/granola-288.webp
public/images/menu/breakfast/granola.webp
public/images/menu/breakfast/noir-croissant-288.webp
public/images/menu/breakfast/noir-croissant.webp
public/images/menu/breakfast/oatmeal-288.webp
public/images/menu/breakfast/oatmeal.webp
public/images/menu/breakfast/syrniki-288.webp
public/images/menu/breakfast/syrniki.webp
public/images/menu/cold-brew/cold-brew-288.webp
public/images/menu/cold-brew/cold-brew.webp
public/images/menu/cold-brew/iced-americano-288.webp
public/images/menu/cold-brew/iced-americano.webp
public/images/menu/cold-brew/iced-latte-288.webp
public/images/menu/cold-brew/iced-latte.webp
public/images/menu/cold-brew/iced-pistachio-288.webp
public/images/menu/cold-brew/iced-pistachio.webp
public/images/menu/cold-brew/iced-vanilla-latte-288.webp
public/images/menu/cold-brew/iced-vanilla-latte.webp
public/images/menu/desserts/basque-cheesecake-288.webp
public/images/menu/desserts/basque-cheesecake.webp
public/images/menu/desserts/brownie-288.webp
public/images/menu/desserts/brownie.webp
public/images/menu/desserts/chocolate-tart-288.webp
public/images/menu/desserts/chocolate-tart.webp
public/images/menu/desserts/pistachio-tiramisu-288.webp
public/images/menu/desserts/pistachio-tiramisu.webp
public/images/menu/espresso-bar/americano-288.webp
public/images/menu/espresso-bar/americano.webp
public/images/menu/espresso-bar/cappuccino-288.webp
public/images/menu/espresso-bar/cappuccino.webp
public/images/menu/espresso-bar/double-espresso-288.webp
public/images/menu/espresso-bar/double-espresso.webp
public/images/menu/espresso-bar/espresso-288.webp
public/images/menu/espresso-bar/espresso.webp
public/images/menu/espresso-bar/flat-white-288.webp
public/images/menu/espresso-bar/flat-white.webp
public/images/menu/espresso-bar/latte-288.webp
public/images/menu/espresso-bar/latte.webp
public/images/menu/espresso-bar/raf-288.webp
public/images/menu/espresso-bar/raf.webp
public/images/menu/matcha-tea/berry-tea-288.webp
public/images/menu/matcha-tea/berry-tea.webp
public/images/menu/matcha-tea/black-tea-288.webp
public/images/menu/matcha-tea/black-tea.webp
public/images/menu/matcha-tea/iced-matcha-288.webp
public/images/menu/matcha-tea/iced-matcha-latte-288.webp
public/images/menu/matcha-tea/iced-matcha-latte.webp
public/images/menu/matcha-tea/iced-matcha.webp
public/images/menu/matcha-tea/jasmine-tea-288.webp
public/images/menu/matcha-tea/jasmine-tea.webp
public/images/menu/matcha-tea/matcha-288.webp
public/images/menu/matcha-tea/matcha-latte-288.webp
public/images/menu/matcha-tea/matcha-latte.webp
public/images/menu/matcha-tea/matcha.webp
public/images/menu/matcha-tea/sencha-288.webp
public/images/menu/matcha-tea/sencha.webp
public/images/menu/signature/black-velvet-288.webp
public/images/menu/signature/black-velvet.webp
public/images/menu/signature/midnight-288.webp
public/images/menu/signature/midnight.webp
public/images/menu/signature/noir-tonic-288.webp
public/images/menu/signature/noir-tonic.webp
public/images/menu/signature/pistachio-cloud-288.webp
public/images/menu/signature/pistachio-cloud.webp
public/machine.webp
public/room.webp
public/table.webp
src/app/main.jsx
src/assets/styles/noir.css
src/components/layout/Footer.module.css
src/components/layout/Header.jsx
src/components/layout/Header.module.css
src/components/layout/Layout.jsx
src/components/layout/Layout.module.css
src/components/ui/ScrollToTop.jsx
src/data/menu-media.json
src/data/menu.js
src/features/animations/Editorial.jsx
src/pages/About.jsx
src/pages/Collection.module.css
src/pages/Contacts.jsx
src/pages/Gallery.jsx
src/pages/Home.jsx
src/pages/Menu.jsx
src/pages/Reservations.jsx
```
