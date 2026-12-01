# ADR-002. Открытый предпросмотр на GitHub Pages

- Дата: 2026-12-01.
- Статус: accepted.
- Задачи: [web-025](../initiatives/website_v1/backlog.md#web-025--предпросмотр-на-github-pages),
  [web-067](../initiatives/website_v1/backlog.md#web-067--автоматическая-публикация-предпросмотра).

Для обсуждения в рабочей группе Евгений Коган выбрал открытый предпросмотр
статического прототипа без аутентификации. Адрес площадки —
[fhir-ru.github.io/fhir-ru-website/](https://fhir-ru.github.io/fhir-ru-website/).

Источник публикации в GitHub Pages — GitHub Actions. После пуша в `main`
[workflow](../../.github/workflows/pages-preview.yml) проверяет исходники и
собирает сайт с базовым путём `/fhir-ru-website/`. Сборка с `.nojekyll`
сохраняется в истории `gh-pages` и передаётся GitHub Pages тем же workflow.
Коммит сборки указывает исходный SHA. Для публикации используется встроенный
токен GitHub Actions. Обычная сборка рассчитана на корень домена. Постоянный
хостинг FHIR.ru и публикационный контракт IG остаются открытыми решениями.
