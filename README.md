# Spirit Nexus — Real-time Anomaly Monitor

Дашборд для мониторинга духовных аномалий (ёкаев) в реальном времени.

## 🚀 Технологии

- **Frontend**: React 18, Next.js 14 (App Router)
- **Architecture**: Feature Sliced Design (FSD)
- **State Management**: TanStack Query
- **Styling**: SCSS Modules
- **Validation**: Zod
- **Real-time**: Server-Sent Events (SSE)
- **DevOps**: Docker & Docker Compose

## 📋 Функциональность

- ✅ Отображение списка духов с информацией о них
- ✅ Цветовая индикация уровня угрозы (Low, Medium, High, Critical)
- ✅ Захват духов с Optimistic Updates
- ✅ Обработка ошибок с 30% вероятностью отказа
- ✅ Real-time обновление уровня угрозы через SSE
- ✅ Toast уведомления для пользовательской обратной связи

## 🏗️ Структура проекта (FSD)

```
src/
├── app/                    # App Router (Next.js)
│   ├── api/               # Route Handlers
│   │   └── spirits/       # API endpoints
│   ├── monitoring/        # Страница мониторинга
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── entities/              # Бизнес-сущности
│   └── spirit/
│       ├── api/           # API клиент
│       ├── model/         # Hooks
│       └── ui/            # SpiritCard компонент
├── features/              # Фичи
│   ├── capture-spirit/    # Захват духа
│   └── spirit-updates/    # SSE обновления
├── widgets/               # Композитные блоки
│   └── spirits-monitor/   # Виджет мониторинга
└── shared/                # Переиспользуемый код
    ├── lib/               # Утилиты, валидация
    ├── styles/            # Глобальные стили
    ├── types/             # Типы TypeScript
    └── ui/                # UI компоненты
```

## 🛠️ Установка и запуск

### Локальная разработка

1. Установите зависимости:
```bash
npm install
```

2. Запустите dev сервер:
```bash
npm run dev
```

3. Откройте браузер: http://localhost:3000/monitoring

### Docker

1. Соберите и запустите через Docker Compose:
```bash
docker-compose up --build
```

2. Приложение будет доступно по адресу: http://localhost:3000

## 📝 API Endpoints

- `GET /api/spirits` - Получить список духов
- `POST /api/spirits/capture` - Захватить духа (30% вероятность ошибки)
- `GET /api/spirits/updates` - SSE поток для real-time обновлений

## 🎨 Особенности реализации

### Optimistic Updates
При захвате духа UI обновляется мгновенно, даже до получения ответа от сервера. В случае ошибки изменения откатываются.

### Server-Sent Events
Каждые 5 секунд случайный активный дух меняет уровень угрозы. Обновления приходят через SSE и автоматически отображаются в интерфейсе.

### Валидация с Zod
Все входящие данные валидируются с помощью Zod схем для обеспечения типобезопасности.

## 📦 Скрипты

- `npm run dev` - Запуск dev сервера
- `npm run build` - Сборка production версии
- `npm run start` - Запуск production сервера
- `npm run lint` - Проверка кода

## 🎯 Легенда проекта

Вы работаете в организации по отлову ёкаев (духов). Операторы используют этот дашборд для мониторинга всплесков духовной энергии в разных районах Токио и отправки отрядов зачистки.

---

Создано с использованием строгой архитектуры Feature Sliced Design.
