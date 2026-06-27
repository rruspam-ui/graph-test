# Time Series Chart

Vite + React + TypeScript приложение с переиспользуемым компонентом графика смешанного типа на базе [ApexCharts](https://apexcharts.com/) (`apexcharts` + `react-apexcharts`). Компонент `TimeSeriesChart` принимает ровно 4 временных ряда и рисует каждый своим способом: **area**, **spline**, **line** или **bar** — назначается отдельно для каждой серии.

## Установка

```bash
npm install
```

## Запуск дев-сервера

```bash
npm run dev
```

Откройте адрес, который выведет команда (обычно `http://localhost:5173`).

## Production-сборка

```bash
npm run build
npm run preview
```

## Использование `TimeSeriesChart` со своими данными

Компонент находится в `src/components/TimeSeriesChart/TimeSeriesChart.tsx`, типы — в `src/types/time-series-chart.types.ts`.

Проп `series` — массив **ровно из 4 объектов** (TypeScript проверяет это на этапе компиляции через tuple-тип):

```ts
type TimeSeriesPoint = {
    timestamp: number; // epoch ms, либо любое значение, понятное new Date(...)
    value: number;
};

type TimeSeriesDefinition = {
    id: string;
    name: string;                 // отображается в тултипе
    type: 'area' | 'spline' | 'line' | 'bar';
    color: string;                // цвет линии/заливки и маркера в тултипе
    data: TimeSeriesPoint[];
};
```

Пример подключения собственных 4 рядов:

```tsx
import { TimeSeriesChart } from './components/TimeSeriesChart/TimeSeriesChart';
import { SeriesRenderType } from './types/time-series-chart.types';

const mySeries = [
    { id: 'cost', name: 'Cost', type: SeriesRenderType.Area, color: '#f5c542', data: costPoints },
    { id: 'cpa', name: 'CPA', type: SeriesRenderType.Line, color: '#3b82f6', data: cpaPoints },
    { id: 'roi', name: 'ROI confirmed', type: SeriesRenderType.Spline, color: '#22c55e', data: roiPoints },
    { id: 'conversions', name: 'Conversions', type: SeriesRenderType.Bar, color: '#a855f7', data: conversionPoints },
] as const;

<TimeSeriesChart series={mySeries} />
```

Все 4 серии должны покрывать сопоставимый временной диапазон (общая ось X); количество точек в сериях может отличаться — ApexCharts сопоставляет точки по значению `timestamp`, а не по индексу.

### Опциональные пропы

- `height?: number` — высота графика в пикселях (по умолчанию `350`).
- `plotBackgroundColor?: string` — цвет фона области графика (по умолчанию светло-розовый, как в референсном дизайне).

## Кастомизация внешнего вида

- Маппинг типов серий в опции ApexCharts (цвета, сглаживание кривой, маркеры, ширина столбцов, сетка) — `src/components/TimeSeriesChart/TimeSeriesChart.config.ts`.
- Вёрстка и стили тултипа/карточки — `src/components/TimeSeriesChart/TimeSeriesChart.css`.

## Поведение тултипа

При наведении на точку показывается кастомный тултип: дата (`ДД.ММ.ГГГГ`) и построчно — цветной маркер, название серии, значение жирным шрифтом. Форма маркера зависит от типа серии: **квадрат** — для серий типа `area`, **круг** — для `spline`, `line` и `bar`. Логика — в `src/components/TimeSeriesChart/TimeSeriesChart.tooltip.ts`.

## Демо-данные

`src/data/sample-series.ts` генерирует демонстрационные данные за последние 21 день, по одной серии на каждый из 4 типов рендера (`Cost` — area, `CPA` — line, `ROI confirmed` — spline, `Conversions` — bar), подключённые в `src/App.tsx`.
