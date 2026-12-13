# NOIR · Сравнение с референсом

Ветка noir-reference-refinement от noir-unslop, 1e868ff. Последняя включает визуальную версию 822f4c3. Архитектура React, маршруты, RU/EN, локальная проверка формы и детектор Unslop сохранены. Без слияния и выпуска в production.

## Результат

- Первый экран возвращает оригинальный hero.webp с матовой чашкой. Интерьеры сохранены в проекте. Отдельная кадрировка на узких экранах, слева заголовок в две строки на широком экране и три на телефоне. Шапка прозрачная, при прокрутке темнеет.
- Цвета, размеры, межстрочные интервалы и трекинг в src/assets/styles/variables.css. На 1440 px главный заголовок около 96 px, базовый H1 около 85, H2 около 66. На 390 px соответственно 48, 44 и 39 px. Для длинного заголовка формы кегль уменьшен.
- Меню открывается четвёркой авторских напитков. Все остальные позиции доступны ниже. Фильтры и подписи набраны гротеском. 38 основных фотографий и 38 уменьшенных копий остались побайтно прежними. Git diff по public/images/menu и src/data пустой. Имена, описания, цены и привязки сохранены. Значение цены в данных у всех позиций — ···. Числовые цены на сайте не придуманы. При появлении суммы она выводится отдельной строкой.
- Разворот «О нас», фотомозаика с диалогом, форма и страница контактов выдержаны в единой тёмной палитре. В форме сначала дата и время, затем гости и контакты. Обязательное имя оставлено из-за валидации, комментарий свёрнут. Данные никуда не передаются.
- GSAP и SplitType, раскрытие текста с маской, последовательные CTA, плавное смещение кадра при прокрутке на desktop, анимации карточек, подчеркиваний и переходов, выезд панели с последовательным появлением ссылок. При reduced motion движение отключено или сведено к минимуму. Диалог блокирует прокрутку, поддерживает Escape и возвращает фокус.
- Город указан по контексту проекта. Подтверждённых адреса, часов и профилей нет. В src/data/contacts.js были только заглушки. Убраны данные референса, схема иллюстративная. Telegram и VK открывают отправку ссылки на сайт. Для замены на профили нужны фактические URL.

## Выбор шрифтов

В режиме разработки откройте /typography-preview?pair=0, 1 или 2. Ссылки в заголовке переключают пары. На одном фоне показаны реальные заголовки, меню, товар, образец цены из референса и элементы формы. Снимки страницы сделаны в отдельной тестовой сборке с включённым маршрутом. В обычной сборке маршрут исключён.

| Пара | 1440 px | 390 px | Вывод |
|---|---|---|---|
| Prata / Golos Text | [A](docs/refinement/type-1440-0.webp) | [A](docs/refinement/type-390-0.webp) | Временный выбор. Контрастная пластика и широкая кириллица, спокойная навигация. |
| Oranienbaum / Onest | [B](docs/refinement/type-1440-1.webp) | [B](docs/refinement/type-390-1.webp) | Экономит ширину, более узкий и строгий рисунок. |
| Cormorant Garamond / Manrope | [C](docs/refinement/type-1440-2.webp) | [C](docs/refinement/type-390-2.webp) | Контрольная пара из предыдущей версии. В том же кегле буквы выглядят мельче. |

Все шесть комплектов проверены через fc-query по WOFF2 на А–Я, а–я, Ёё, A–Z, a–z. SIL OFL 1.1, $0, без лимита доменов и трафика, собственный хостинг и распространение с лицензиями. [OFL](https://openfontlicense.org/), каталоги [Prata](https://fonts.google.com/specimen/Prata), [Golos Text](https://fonts.google.com/specimen/Golos+Text), [Oranienbaum](https://fonts.google.com/specimen/Oranienbaum), [Onest](https://fonts.google.com/specimen/Onest), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Manrope](https://fonts.google.com/specimen/Manrope). Точные версии пакетов в package.json. Синтез начертаний отключён.

## Коммерческие кандидаты · 13.12.2026

Только исследование каталогов. Первый кандидат для примерки — TT Ramillas Regular, второй — Kazimir Regular. Окончательный выбор за заказчиком. Право распространять демонстрационные файлы в открытом GitHub не подтверждено. Коммерческие файлы не скачаны, не протестированы в верстке и не приобретены. Цены в USD из витрин, без расчёта трафика и налогов. «От» не означает цену конкретной web-лицензии.

| Гарнитура | Язык и пригодность | Публичный ориентир |
|---|---|---|
| [TT Ramillas](https://typetype.org/fonts/tt-ramillas/) | Regular, контрастная кириллица. Выбирать основной рисунок, не Initials | От $29 за стиль, от $399 за 28 стилей. На странице Regular от $42.99 |
| [Kazimir](https://type.today/en/kazimir) | Regular, русский, характерные засечки | Web $40 Regular, $250 семейство из 10 стилей |
| [SangBleu Empire](https://www.swisstypefaces.com/fonts/sangbleu/) | Regular, кириллица, WOFF2. Проверить именно Empire в заказе | По размеру компании, сумма не подтверждена |
| [Canela](https://commercialtype.com/catalog/canela/) | Для Text указан Russian. Для базовой Display не подтверждено, исключена | По конфигурации |
| [PP Editorial New 2.2](https://pangrampangram.com/products/editorial-new) | WOFF2, русский не заявлен, исключена | По конфигурации |
| [CSTM Xprmntl 01](https://tomorrow.type.today/en/cstm_xprmntl01) | Русский есть, экспериментальный рисунок слишком активен | Web $30 |
| [TT Norms Pro](https://typetype.org/fonts/tt-norms-pro/) | Regular, кириллица | От $42.99 за стиль, $599 за семейство |
| [TT Commons Pro](https://typetype.org/fonts/tt-commons-pro/) | Regular, кириллица | От $42.99 за стиль, $599 за семейство |
| [Suisse Int’l](https://www.swisstypefaces.com/fonts/suisse/) | Regular, кириллица в общей поставке | По компании |
| [Neue Montreal 3.00](https://pangrampangram.com/products/neue-montreal) | Regular, Text Regular, Russian в каталоге | По комплектации |
| [Graphik](https://commercialtype.com/news/cyrillic_and_greek_support_added_to_graphik) | Только с Cyrillic, включает русский | По конфигурации |

### Условия по поставщикам

- [TypeType Web](https://typetype.org/wp-content/uploads/Web-font-License.pdf) разрешает хостинг для веб-страниц на контролируемых доменах в пределах оплаченных просмотров. [Кириллические семейства](https://typetype.org/fonts/cyrillic/).
- [type.today](https://type.today/en/faq/today) — лицензия на конкретный сайт, при росте трафика нужен пересмотр.
- [Commercial Type](https://commercialtype.com/licenses) — собственное размещение, оплаченные домены и уникальные посетители за месяц, без стороннего шрифтового сервиса.
- [Pangram](https://pangrampangram.com/pages/faq) — Web с учётом сайтов, поддоменов и просмотров. [Swiss Typefaces](https://www.swisstypefaces.com/licensing/) — Web входит в лицензию организации, числовые лимиты доменов и трафика не подтверждены.
- Лицензия Web требуется для коммерческой публикации или должна входить в пакет. Если в таблице не указан формат, точная поставка WOFF2 не установлена. Условия самостоятельного размещения, если не оговорены выше, точные номера коммерческих сборок, итоговую цену, Preview-домен и права хранения проверять по заказу до оплаты. Публичное распространение платных файлов не предполагается.

## Снимки первых экранов

| Страница | До desktop | После desktop | До mobile | После mobile |
|---|---|---|---|---|
| Главная | [1440](docs/refinement/before-1440-0.webp) | [1440](docs/refinement/after-1440-0.webp) | [390](docs/refinement/before-390-0.webp) | [390](docs/refinement/after-390-0.webp) |
| Меню | [1440](docs/refinement/before-1440-1.webp) | [1440](docs/refinement/after-1440-1.webp) | [390](docs/refinement/before-390-1.webp) | [390](docs/refinement/after-390-1.webp) |
| О нас | [1440](docs/refinement/before-1440-2.webp) | [1440](docs/refinement/after-1440-2.webp) | [390](docs/refinement/before-390-2.webp) | [390](docs/refinement/after-390-2.webp) |
| Галерея | [1440](docs/refinement/before-1440-3.webp) | [1440](docs/refinement/after-1440-3.webp) | [390](docs/refinement/before-390-3.webp) | [390](docs/refinement/after-390-3.webp) |
| Бронь | [1440](docs/refinement/before-1440-4.webp) | [1440](docs/refinement/after-1440-4.webp) | [390](docs/refinement/before-390-4.webp) | [390](docs/refinement/after-390-4.webp) |
| Контакты | [1440](docs/refinement/before-1440-5.webp) | [1440](docs/refinement/after-1440-5.webp) | [390](docs/refinement/before-390-5.webp) | [390](docs/refinement/after-390-5.webp) |

Панель — [desktop](docs/refinement/after-1440-6.webp) и [mobile](docs/refinement/after-390-6.webp).

## Проверка

npm run build успешно. Реальный Vite dev отдал три образца с ожидаемыми computed font-family. В dist нет страницы сравнения и файлов дополнительных пар. Chromium в Playwright, 375, 390, 414, 430, 768, 1024, 1440 и 1920 px. Сняты и проверены первые экраны RU, на всех ширинах проверены размеры документа RU/EN, декодирование изображений и переключатель языка. Переполнения документа и ошибок консоли в сценарии не зарегистрировано. Исправлены лишний перенос на телефоне и конфликт .word между SplitType и логотипом. Повторно проверено с включёнными анимациями на 390 px. Пройдены фильтры 38/7/4/5/8/4/4/6, галерея с клавиатурой, Escape и возврат фокуса, ошибки пустой формы и локальная проверка заполненной формы. Проверки не заменяют физический iPhone, Safari, оценку скринридером или измерения реального трафика. Lighthouse предыдущей версии к этой сборке не относится.
