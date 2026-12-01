# FHIR.ru — сайт российского сообщества FHIR

Новый сайт сообщества: единое оформление главной страницы и каталогов,
протоколы встреч без wiki-приложения и публикации руководств по реализации
FHIR под каноническими адресами на `https://fhir.ru`.

Репозиторий: [fhir-ru/fhir-ru-website](https://github.com/fhir-ru/fhir-ru-website).
Открытый [предпросмотр прототипа](https://fhir-ru.github.io/fhir-ru-website/).

## Начало работы

- [Спецификация сайта](spec/architecture/website_v1.md).
- [Инициатива «Новый сайт FHIR.ru»](spec/initiatives/website_v1/README.md).
- [Текущий статус](spec/initiatives/website_v1/status.md).
- [Backlog с критериями приёмки](spec/initiatives/website_v1/backlog.md).
- [Карта материалов и старых адресов](spec/initiatives/website_v1/materials-map.md).
- [Навигация по спецификациям и правилам](spec/README.md).
- [Правила работы агентов](AGENTS.md).

## Локальный прототип

В прототипе работает полное меню первого выпуска, каталоги с примерами
материалов и архив с двумя протоколами. Подготовка полного контента и
интеграция утверждённых сборок IG ведутся отдельными задачами.

```sh
npm ci
npm run dev
```

Astro укажет локальный адрес, обычно `http://localhost:4321/`.
`npm run check` проверяет типы и шаблоны, `npm run build` собирает сайт в
`dist/`, `npm run preview` показывает собранную версию. Сборка проверена
на Node.js 23.11.0. Версии зависимостей закреплены в `package-lock.json`.

## Публикация предпросмотра

Пуш в `main` запускает проверку, сборку и публикацию предпросмотра через
GitHub Actions. Готовые файлы сохраняются в `gh-pages`, а состояние выпуска
отображается в [Actions](https://github.com/fhir-ru/fhir-ru-website/actions/workflows/pages-preview.yml).

## Границы проекта

Исходники спецификаций остаются в отдельных репозиториях:

- [RuCore и проект ГОСТ](https://github.com/fhir-ru/RuCoreIG);
- [RuAmb / RuSEMDAmbIG](https://github.com/fhir-ru/RuSEMDAmbIG).

Этот проект отвечает за сайт и интеграцию готовых публикаций IG.
Публикация исходников в GitHub не переключает действующий FHIR.ru.

Технический и визуальный ориентир — существующий проект Kostasoft;
переиспользование предполагается выборочным, без копирования всего проекта.
