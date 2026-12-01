const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function siteHref(href: string) {
  return href.startsWith('/') && !href.startsWith('//') ? `${base}${href}` : href;
}

export const fhirSpecificationHref = 'https://hl7.org/fhir/';
const communityChatHref = 'https://t.me/fhir_ru';

export const homeSections = [
  { label: 'Спецификации', href: '/ig/' },
  { label: 'Встречи', href: '/meetings/' },
  { label: 'Обучение', href: '/what-is-fhir/' },
  { label: 'Продукты', href: '/apps/' },
  { label: 'Переводы', href: '/spec/' },
  { label: 'Сообщество', href: '/community/' },
];

export const navigationGroups = [
  {
    label: 'FHIR в мире',
    links: [
      { label: 'Базовая спецификация HL7 FHIR', href: fhirSpecificationHref },
      { label: 'Обучение', href: '/what-is-fhir/' },
      { label: 'Международный чат', href: 'https://chat.fhir.org/' },
    ],
  },
  {
    label: 'FHIR в России',
    links: [
      { label: 'Каталог спецификаций', href: '/ig/' },
      { label: 'RuCore', href: '/ig/#rucore' },
      { label: 'RuAmb', href: '/ig/#ruamb' },
      { label: 'Продукты', href: '/apps/' },
      { label: 'Переводы', href: '/spec/' },
    ],
  },
  {
    label: 'Сообщество',
    links: [
      { label: 'О сообществе', href: '/community/' },
      { label: 'Протоколы встреч', href: '/meetings/' },
      { label: 'Чат в Telegram', href: communityChatHref },
    ],
  },
];

export const guides = [
  {
    name: 'RuCore',
    description: 'Базовые профили, терминология и идентификаторы для применения FHIR в России.',
    ci: 'https://build.fhir.org/ig/fhir-ru/RuCoreIG/',
    history: 'https://build.fhir.org/ig/fhir-ru/RuCoreIG/history.html',
  },
  {
    name: 'RuAmb',
    description: 'Руководство по представлению протокола амбулаторной консультации СЭМД 290 в FHIR R5.',
    ci: 'https://build.fhir.org/ig/fhir-ru/RuSEMDAmbIG/',
  },
];

type Directory = {
  title: string;
  description: string;
  entries: { title: string; detail: string; description: string; href: string }[];
};

export const directories: Record<string, Directory> = {
  'what-is-fhir': {
    title: 'Обучение',
    description: 'Лекции, практические курсы и статьи для знакомства с FHIR.',
    entries: [
      { title: 'Введение в HL7 FHIR', detail: 'Статья · Health Samurai', description: 'Зачем нужен стандарт, как устроены ресурсы и где применяется FHIR.', href: 'https://evercare.ru/vvedenie-v-hl7-fhir' },
      { title: 'Мини-курс по FHIR', detail: 'Практикум · Илья Беда', description: 'Материалы курса и примеры для самостоятельной работы в Jupyter.', href: 'https://github.com/Aidbox/jupyter-course' },
      { title: 'Введение в Search API', detail: 'Видео · FHIR Starter', description: 'Юрий Махоткин о поиске ресурсов через FHIR API.', href: 'https://www.youtube.com/watch?v=LFyVqngtlF4' },
    ],
  },
  apps: {
    title: 'Продукты',
    description: 'Российские решения, в которых используется HL7 FHIR.',
    entries: [
      { title: 'Удар', detail: 'МПГ · FHIR R4', description: 'Платформа организации и мониторинга оказания помощи пациентам.', href: 'https://udar.su/' },
      { title: 'Онколинк', detail: 'МираМедикс · FHIR R4', description: 'Обмен демографическими и клиническими данными для онкологических консилиумов.', href: 'https://youtu.be/Uq82EuGOgIA?t=6258' },
      { title: 'Профмед', detail: 'Медлинкс · FHIR R4', description: 'Материалы о системе управления здоровьем на предприятии.', href: 'https://medlinx.online/ru/' },
    ],
  },
  spec: {
    title: 'Переводы',
    description: 'Материалы базового стандарта FHIR на русском языке с указанием редакции.',
    entries: [
      { title: 'FHIR Release 3 (STU)', detail: 'Перевод · Health Samurai', description: 'Перевод базового стандарта на русский язык. Опубликован в 2017 году.', href: 'https://web.archive.org/web/20171010001134/http:/fhir-ru.github.io/documentation.html' },
      { title: 'FHIR Release 5', detail: 'Оригинал · HL7', description: 'Англоязычная спецификация, на которой основаны действующие проекты RuCore и RuAmb.', href: 'https://hl7.org/fhir/R5/' },
    ],
  },
  community: {
    title: 'Сообщество',
    description: 'Присоединяйтесь к обсуждению FHIR и работе над российскими руководствами.',
    entries: [
      { title: 'Встречи сообщества', detail: 'Протоколы и записи', description: 'Темы встреч, обсуждения рабочих групп, решения и видеозаписи.', href: '/meetings/' },
      { title: 'Чат FHIR RU', detail: 'Telegram', description: 'Обсуждение вопросов внедрения и новости сообщества.', href: communityChatHref },
      { title: 'Проекты сообщества', detail: 'GitHub', description: 'Исходники руководств и история изменений.', href: 'https://github.com/fhir-ru' },
      { title: 'Дискуссии сообщества', detail: 'GitHub Discussions', description: 'Вопросы по реализации FHIR и обсуждения рабочих групп.', href: 'https://github.com/fhir-ru/core/discussions' },
    ],
  },
};
