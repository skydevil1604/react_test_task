# React Dropdown Component

Реализация переиспользуемого компонента dropdown с поддержкой асинхронного поиска.

## О проекте

Тестовое задание на создание dropdown компонента с учетом следующих требований:
- Поддержка синхронного и асинхронного поиска
- Context для глобальной координации (только один dropdown открыт в текущий момент)
- Кастомизация через render props
- Controlled и uncontrolled режимы работы
- Корректная обработка фокуса
- TypeScript strict mode
- AbortController
- Debounce
- Глобальный Click outside для закрытия дропдауна

## Установка и запуск

### Требования
- Node.js 18+
- npm или yarn

### Установка зависимостей
```bash
npm install
```

### Запуск dev сервера
```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`

### Production build
```bash
npm run build
npm run preview
```

### Проверка типов
```bash
npm run type-check
```

### Линтинг и форматирование
```bash
npm run lint
npm run format
```

## Использование

### Простой dropdown со статическими данными
```typescript
<Dropdown<string>
  items={['Київ', 'Львів', 'Одеса']}
  value={selected}
  onChange={setSelected}
  getItemKey={(item) => item}
  placeholder="Выберите город"
/>
```

### Async search dropdown
```typescript
<Dropdown<City>
  onSearch={async (query) => {
    const response = await fetch(`/api/cities?q=${query}`);
    return response.json();
  }}
  value={selected}
  onChange={setSelected}
  getItemKey={(city) => city.id}
  renderItem={(city) => `${city.name}, ${city.country}`}
/>
```

### С кастомным рендерингом
```typescript
<Dropdown<City>
  items={cities}
  renderItem={(city) => (
    <div>
      <strong>{city.name}</strong>
      <small>{city.country}</small>
    </div>
  )}
  renderValue={(city) => city?.name}
  getItemKey={(city) => city.id}
/>
```

## Известные ограничения

Следующие фичи не реализованы из-за временных ограничений тестового задания:

- Клавиатурная навигация
- Полная ARIA спецификация (`role="combobox"`, `aria-activedescendant`)
- Нет виртуализации или динамической подгрузки для больших списков
- Дропдаун не адаптируется при выходе за границы viewport
- Тесты (unit, integration)
- Подробная документация компонента
- Обработка ошибок рендеринга
- Не использована мемоизация


---

**Автор**: Валерия Кожевникова
