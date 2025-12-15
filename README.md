# Портал записи на онлайн курсы ДПО «Корочки.есть»

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-20%2B-green.svg)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/typescript-5.3%2B-blue.svg)](https://www.typescriptlang.org)

Автоматизированная информационная система для управления заявками на обучение по программам дополнительного профессионального образования.

## 📋 Описание проекта

**Корочки.есть** — современный веб-портал для:
- Автоматизации процесса записи граждан на платные онлайн-курсы ДПО
- Снижения трудозатрат сотрудников на обработку заявок минимум в 5 раз
- Повышения удобства и скорости подачи заявок для слушателей
- Обеспечения прозрачности статуса заявок

## 🏗️ Технологический стек

### Frontend
- **React 18** + TypeScript
- **Vite** — современный сборщик
- **React Router** — маршрутизация
- Адаптивный дизайн (320px — 2560px)

### Backend
- **Node.js 20+** + Express + TypeScript
- **PostgreSQL 16** — реляционная БД
- **Redis** — хранение сессий
- **bcrypt** — хеширование паролей (Argon2/PBKDF2)

### Безопасность
- ✅ CSRF-защита
- ✅ XSS-защита (автоматическое экранирование)
- ✅ Rate limiting (5 попыток входа за 15 минут)
- ✅ HTTP Security Headers (Helmet.js)
- ✅ HTTPS/TLS 1.3
- ✅ Логирование всех входов и изменений статусов

### DevOps
- **Docker** + Docker Compose
- **Git** для контроля версий
- Готовность к CI/CD (GitHub Actions/GitLab CI)

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 20+ ([скачать](https://nodejs.org))
- Docker Desktop ([скачать](https://www.docker.com/products/docker-desktop))
- Git

### Установка и запуск через Docker (рекомендуется)

1. **Клонируйте репозиторий:**
```powershell
git clone https://github.com/yourusername/korochki-est-portal.git
cd korochki-est-portal
```

2. **Создайте файл `.env` в корне проекта:**
```powershell
cp server/.env.example server/.env
```

3. **Отредактируйте `server/.env`** (установите надёжный `SESSION_SECRET`)

4. **Запустите все сервисы одной командой:**
```powershell
docker-compose up -d
```

5. **Откройте в браузере:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001/api/health

### Установка без Docker (для разработки)

#### Backend

```powershell
cd server
npm install
cp .env.example .env
# Отредактируйте .env и укажите DATABASE_URL и REDIS_URL
npm run dev
```

#### Frontend

```powershell
cd client
npm install
npm run dev
```

## 📁 Структура проекта

```
korochki-est-portal/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Компоненты (Header, Footer, Slider, CookieModal)
│   │   ├── pages/          # Страницы (Home, Login, Register, Dashboard, etc.)
│   │   ├── App.tsx         # Главный компонент
│   │   └── main.tsx        # Точка входа
│   ├── public/             # Статические файлы (изображения для слайдера)
│   ├── Dockerfile
│   └── package.json
│
├── server/                 # Backend (Node.js + Express)
│   ├── src/
│   │   ├── index.ts        # Точка входа (Express + middleware)
│   │   ├── routes/         # TODO: Маршруты API
│   │   ├── controllers/    # TODO: Контроллеры
│   │   ├── models/         # TODO: Модели данных
│   │   └── middleware/     # TODO: Middleware (auth, rate limit)
│   ├── Dockerfile
│   ├── tsconfig.json
│   └── package.json
│
├── db/
│   └── init.sql            # Инициализация БД (схема + тестовые данные)
│
├── docker-compose.yml      # Оркестрация контейнеров
├── README.md               # Этот файл
├── ADMIN_GUIDE.md          # Руководство администратора
└── CHANGELOG.md            # История изменений
```

## 🔐 Безопасность

### Реализованные меры защиты

1. **Аутентификация:**
   - Пароли хешируются с помощью bcrypt (10 раундов соли)
   - Сессии хранятся в Redis с httpOnly cookies
   - Автоматическое истечение сессий через 7 дней

2. **Защита от атак:**
   - **CSRF:** Проверка CSRF-токенов для всех POST/PUT/DELETE запросов
   - **XSS:** Автоматическое экранирование в React
   - **SQL Injection:** Параметризованные запросы (pg library)
   - **Rate Limiting:** 5 попыток входа за 15 минут с одного IP

3. **HTTP Security Headers (Helmet.js):**
   - Content-Security-Policy
   - Strict-Transport-Security (HSTS)
   - X-Content-Type-Options
   - X-Frame-Options

4. **Логирование:**
   - Все попытки входа логируются (успешные и неуспешные)
   - Изменения статусов заявок записываются в журнал

## 👥 Роли пользователей

### Слушатель (обычный пользователь)
- ✅ Регистрация и авторизация
- ✅ Просмотр доступных курсов
- ✅ Подача заявок на обучение
- ✅ Просмотр своих заявок в личном кабинете
- ✅ Оставление отзывов (только для завершённых курсов)

### Администратор
- ✅ Все возможности слушателя
- ✅ Просмотр всех заявок всех пользователей
- ✅ Изменение статусов заявок: Новая → Идёт обучение → Завершено
- ✅ Модерация отзывов (одобрение/отклонение)
- ✅ Фильтрация и поиск по заявкам

## 🎨 Особенности интерфейса

- ✨ Современный светлый дизайн
- 📱 Полностью адаптивная вёрстка (320px — 2560px)
- 🎞️ Автоматический слайдер на главной странице (4 изображения)
- 🍪 Модальное окно о cookie при первом посещении
- ⚡ Плавные микро-анимации и переходы
- ♿ Доступность (WCAG AA)

## 📊 База данных

### Схема PostgreSQL

- **users** — пользователи (логин, хеш пароля, ФИО, контакты, роль)
- **courses** — курсы (название, описание, цена, длительность)
- **applications** — заявки (пользователь, курс, дата начала, статус)
- **reviews** — отзывы (заявка, текст, статус модерации)

## 🧪 Тестирование

```powershell
# Backend unit-тесты (TODO)
cd server
npm test

# Frontend unit-тесты (TODO)
cd client
npm test

# E2E тесты (TODO)
npm run test:e2e
```

## 📦 Деплой на продакшен

### Требования к серверу
- ОС: Windows Server 2022 / Ubuntu 22.04 LTS
- CPU: 2+ ядра
- RAM: 4 ГБ
- Диск: 20 ГБ SSD
- Сеть: Статический IP, HTTPS (Let's Encrypt), >=100 Мбит/с

### Шаги деплоя

1. Установите Docker и Docker Compose на сервер
2. Клонируйте репозиторий
3. Создайте `server/.env` с production-настройками:
   - Надёжный `SESSION_SECRET` (минимум 32 символа)
   - `NODE_ENV=production`
   - Реальные DATABASE_URL и REDIS_URL
4. Запустите: `docker-compose up -d`
5. Настройте обратный прокси (Nginx/Caddy) для HTTPS
6. Настройте автоматические бэкапы БД (см. [ADMIN_GUIDE.md](ADMIN_GUIDE.md))

## 🛠️ Разработка

### Добавление нового API endpoint

1. Создайте контроллер в `server/src/controllers/`
2. Создайте маршрут в `server/src/routes/`
3. Подключите маршрут в `server/src/index.ts`
4. Добавьте тесты

### Добавление новой страницы

1. Создайте компонент в `client/src/pages/`
2. Добавьте маршрут в `client/src/App.tsx`
3. Обновите навигацию в `Header.tsx`

## 📝 TODO (будущие улучшения)

- [ ] Интеграция с 1С-Битрикс/АМО-СРМ
- [ ] Онлайн оплата через ЮKassa/Сбер
- [ ] История обучения и электронные сертификаты
- [ ] WebSockets для real-time уведомлений
- [ ] REST API для мобильного приложения
- [ ] Unit и E2E тесты (Jest + Playwright)
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Мониторинг (Grafana + Prometheus)

## 📄 Лицензия

MIT License. См. [LICENSE](LICENSE) для деталей.

## 👨‍💻 Автор

**Юденок Максим Алексеевич**  
Группа: ИСП 407  
Университетский колледж информационных технологий «УНИКИТ»

## 📞 Поддержка

При возникновении вопросов или проблем:
1. Изучите [ADMIN_GUIDE.md](ADMIN_GUIDE.md)
2. Проверьте [Issues](https://github.com/yourusername/korochki-est-portal/issues)
3. Создайте новый Issue с подробным описанием

---

**Гарантийная поддержка:** 60 календарных дней с момента сдачи проекта.
