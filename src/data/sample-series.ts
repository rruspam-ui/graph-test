import { SeriesRenderType, type TimeSeriesChartProps, type TimeSeriesPoint } from '../types/time-series-chart.types';

/** Сколько дней назад начинается демо-период */
const DEMO_DAYS_COUNT = 21;

/** Количество миллисекунд в одних сутках */
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

/** Строит массив точек данных за последние DEMO_DAYS_COUNT дней по переданной функции значений */
function buildDemoPoints(valueAt: (dayIndex: number) => number): TimeSeriesPoint[] {
    const points: TimeSeriesPoint[] = [];
    const now = Date.now();

    for (let dayIndex = DEMO_DAYS_COUNT - 1; dayIndex >= 0; dayIndex -= 1) {
        points.push({
            timestamp: now - dayIndex * ONE_DAY_MS,
            value: valueAt(DEMO_DAYS_COUNT - 1 - dayIndex),
        });
    }

    return points;
}

/** Демо-данные из 4 серий: по одной на каждый тип отрисовки (area/spline/line/bar) */
export const SAMPLE_SERIES: TimeSeriesChartProps['series'] = [
    {
        id: 'cost',
        name: 'Cost',
        type: SeriesRenderType.Area,
        color: '#f5c542',
        data: buildDemoPoints((i) => Math.round((20 + i * 0.6 + Math.sin(i / 2) * 3) * 100) / 100),
    },
    {
        id: 'cpa',
        name: 'CPA',
        type: SeriesRenderType.Line,
        color: '#3b82f6',
        data: buildDemoPoints((i) => Math.round((0.5 + Math.sin(i / 3) * 0.3) * 100) / 100),
    },
    {
        id: 'roi-confirmed',
        name: 'ROI confirmed',
        type: SeriesRenderType.Spline,
        color: '#22c55e',
        data: buildDemoPoints((i) => Math.round((150 - Math.cos(i / 4) * 60 + i * 1.5) * 100) / 100),
    },
    {
        id: 'conversions',
        name: 'Conversions',
        type: SeriesRenderType.Bar,
        color: '#a855f7',
        data: buildDemoPoints((i) => Math.round(15 + i * 0.8 + Math.sin(i) * 4)),
    },
];
