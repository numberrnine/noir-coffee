# Third-party font notices

NOIR bundles the following typefaces through Fontsource npm packages. Font files are served from this website's own build; no runtime request to Google Fonts is made.

## Cormorant Garamond
- Designer: Christian Thalmann / Catharsis Fonts.
- Source: https://github.com/CatharsisFonts/Cormorant
- Official Google Fonts package directory: https://github.com/google/fonts/tree/main/ofl/cormorantgaramond
- npm package: @fontsource/cormorant-garamond
- Used styles: Regular 400, Medium 500.
- Font software license: SIL Open Font License 1.1. Full text: `public/fonts/licenses/OFL-Cormorant-Garamond.txt`.

## Manrope
- Designer: Mikhail Sharanda / The Manrope Project Authors.
- Source: https://github.com/googlefonts/manrope
- Official Google Fonts package directory: https://github.com/google/fonts/tree/main/ofl/manrope
- npm package: @fontsource-variable/manrope
- Used styles: variable weight range supplied by the package; CSS uses 400–700.
- Font software license: SIL Open Font License 1.1. Full text: `public/fonts/licenses/OFL-Manrope.txt`.

Both font families are distributed under SIL OFL 1.1, which permits embedding and redistribution with software, subject to the license terms. The typefaces are not sold as standalone files. The license texts below are included with the project.

## Аудит webfont · 13 декабря 2026

**Рекомендация для выпуска** — Cormorant Garamond 400/500 для крупных заголовков и Manrope Variable для интерфейса. Зафиксированы npm-версии 5.3.1 и 5.3.2 соответственно. Набор WOFF2 каждого начертания проверен через fc-query на А–Я, а–я, Ёё, A–Z, a–z. Стили Fontsource используют swap и unicode-range. Цена $0, оба допускают локальную загрузку, нет лимитов доменов и посещаемости. При распространении файлов сохранять copyright и OFL, соблюдать ограничения на переименование модификаций. [OFL](https://openfontlicense.org/how-to-modify-ofl-fonts/).

| Вариант | Проверка языка и стилей | Лицензия и цена |
|---|---|---|
| [Canela](https://commercialtype.com/catalog/canela/) | Латиница, Regular и Medium. Russian указан для Canela Text. Для конкретного Display до покупки нужен отдельный образец с ё, й, ₽ и курсивом. | [Web EULA](https://commercialtype.com/licenses) предусматривает собственный сервер, число доменов и суммарные уникальные посещения за месяц. Цена зависит от заказа, итог не подтверждён. |
| [Editorial New 2.2](https://pangrampangram.com/products/editorial-new) | 16 стилей, Regular 400, WOFF2. Латиница, русского нет в опубликованном списке. Для единой пары не рекомендован. | Web, цена в USD по конфигурации, подтверждённой суммы нет. |
| [Neue Montreal 3.00](https://pangrampangram.com/products/neue-montreal) | 36 стилей, Regular, Text Regular, Medium, латиница и Russian. Кандидат для платной замены Manrope. | Как у Editorial New, отдельно проверить включение кириллицы в заказ. |
| [Suisse Int’l](https://www.swisstypefaces.com/fonts/suisse/) | Актуальная версия без номера в каталоге, Regular, Book, Medium и Bold, латиница и кириллица в одном файле. | [Лицензия по компании](https://www.swisstypefaces.com/licensing/) включает Web, разовая. 500 → 50 CHF на странице относится к студенческому предложению Suisse Personal, не к коммерческому заказу NOIR. |

[Pangram FAQ](https://pangrampangram.com/pages/faq) требует web-покрытия сайтов и поддоменов по просмотрам. Самостоятельное размещение конкретного пакета и Preview проверить в приобретённой EULA. Для Swiss Typefaces отдельные ограничения self-hosting, трафика и доменов в открытой сводке не подтверждены. Для всех платных вариантов отсутствует подтверждение свободного распространения исходных файлов через GitHub. Не включать их в публичный репозиторий. Пробные лицензии не использованы.

Точную коммерческую цену не удалось подтвердить по открытым витринам. Для котировки нужны правообладатель, размер компании, домены включая Preview, месячная аудитория и просмотры, начертания и языки. Никаких покупок. Коммерческие файлы не загружались и их глифы локально не проверялись.

## Reference refinement · актуальные шрифты

В основном интерфейсе работают Prata 400 и Golos Text Variable 400–500. Только в режиме разработки на странице сравнения дополнительно используются Oranienbaum 400, Onest Variable, Cormorant Garamond 400 и Manrope Variable. Прежние лицензии сохранены. Новые лицензии SIL OFL 1.1 и сведения об авторах включены в public/fonts/licenses/OFL-{prata,golos-text,oranienbaum,onest}.txt. Fontsource, локальные WOFF2 с font-display swap. Подробности в NOIR_REFERENCE_REDESIGN_REPORT.md.

## Magic UI and Motion

- [Magic UI](https://github.com/magicuidesign/magicui/tree/56da040f33c58a697d7c39bff9ea1d5eb50646d3/apps/www/registry/magicui) — Scroll Progress, Blur Fade, Text Animate, Shimmer Button and Animated Shiny Text. Local variants use GSAP, SplitType, CSS and Web Animations for the hero and menu. Adapted for React 18, JSX, CSS Modules, reduced motion, changing menu length and the gallery dialog. MIT, copyright Magic UI. License in public/licenses/Magic-UI.md.
- [Motion](https://motion.dev/) — runtime for the two lazy components. MIT, license in public/licenses/Motion.md.
