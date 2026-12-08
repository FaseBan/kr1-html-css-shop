# Чайная лавка «Листок» (`kr1-html-css-shop`)

Контрольная работа №1 по дисциплине «Фронтенд и бэкенд разработка» (3 семестр, 2026/2027).  
Тема: «HTML и CSS: разработка многостраничного сайта».

Студент: Липецкий Алексей  
Группа: ЭФБО-06-25

Репозиторий: https://github.com/FaseBan/kr1-html-css-shop  
GitHub Pages: https://faseban.github.io/kr1-html-css-shop/

## О проекте

Многостраничный сайт интернет-магазина китайского чая «Листок» на чистом HTML и CSS без фреймворков. В проекте есть главная страница, каталог с фильтрами, страница товара, форма заявки, контакты и дополнительные страницы (доставка, подтверждение отправки, 404). JS используется только для открытия и закрытия модального окна `<dialog>`.

## Как посмотреть проект

- Онлайн: перейти по ссылке GitHub Pages выше.
- Локально: клонировать репозиторий и открыть `index.html` в браузере (или запустить через Live Server / `npx serve .`).

```bash
git clone https://github.com/FaseBan/kr1-html-css-shop.git
```

## Структура проекта

```
kr1-html-css-shop/
├── index.html
├── catalog.html
├── product.html
├── order.html
├── contacts.html
├── delivery.html
├── success.html
├── 404.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
├── README.md
└── .gitignore
```

## Технологии

- HTML5 (семантические теги `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `address`, `details/summary`, `dialog`)
- CSS3 (внешний файл `css/style.css`, переменные `:root`, Flexbox, CSS Grid, состояния `:hover`, `:focus-visible`, `:disabled`, `:user-invalid`, позиционирование `relative`, `absolute`, `sticky`, `fixed`, `z-index`)
- БЭМ-именование классов (`site-header__inner`, `site-nav__link--active`, `product-card--discount` и т. д.)
- Минимальный JS для `<dialog>` (`showModal()` / `close()`)

## Основные страницы

- `index.html` — hero-блок, преимущества (`#advantages`), популярные сорта (`#popular`), категории, отзывы (`#reviews`), CTA-блок, контакты в подвале (`#contacts`).
- `catalog.html` — хлебные крошки, боковой sticky-фильтр (`aside`), чипы-якоря по категориям (`#green`, `#oolong`, `#puer`, `#red`, `#white`), сортировка и 12 карточек в CSS Grid.
- `product.html` — галерея, описание, выбор фасовки, таблицы «Характеристики» и «Сравнение фасовок» (`caption`, `thead`, `tbody`, `th`, `td`), шаги заваривания, сопутствующие товары и модальное окно «Купить в 1 клик».
- `order.html` — форма заявки (контакты, выбор товара и фасовки, доставка, комментарий, согласие на обработку данных).
- `contacts.html` — адрес, телефон, почта, режим работы, схема проезда и форма обратной связи.

## Что доработано самостоятельно

- Добавил дополнительные страницы: `delivery.html` (таблица тарифов доставки, способы оплаты и FAQ на `details/summary`), `success.html` (страница после отправки форм) и `404.html`.
- Собрал свою палитру через CSS-переменные и нарисовал SVG-иллюстрации для всех видов чая, логотип, карту и favicon.
- Сделал несколько вариантов карточек через БЭМ-модификаторы (`--hit`, `--discount`, `--sold-out`, `--compact`) и бейджи через `position: absolute`.
- Добавил хлебные крошки, sticky-фильтр каталога, навигацию по категориям-якорям и `scroll-padding-top`, чтобы якоря не заходили под шапку.
- Улучшил доступность: добавил `skip-link`, заметный `:focus-visible`, `aria-current`, `aria-describedby` и `visually-hidden`, а без JS кнопка «Купить в 1 клик» работает как обычная ссылка на `order.html`.
- Добавил блок отзывов, FAQ и фиксированную кнопку «Наверх».
