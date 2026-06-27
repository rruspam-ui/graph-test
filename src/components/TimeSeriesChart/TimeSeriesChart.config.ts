import type { ApexOptions } from 'apexcharts';
import { SeriesRenderType, type TimeSeriesDefinition } from '../../types/time-series-chart.types';
import { buildCustomTooltip } from './TimeSeriesChart.tooltip';

/** Цвет фона плота по умолчанию (повторяет светло-розовый фон со скриншота) */
const DEFAULT_PLOT_BACKGROUND_COLOR = '#fdeef1';

/** Маппит публичный тип отрисовки серии в тип серии ApexCharts */
export function mapRenderTypeToApexSeriesType(type: SeriesRenderType): 'area' | 'line' | 'bar' {
    if (type === SeriesRenderType.Area) {
        return 'area';
    }
    if (type === SeriesRenderType.Bar) {
        return 'bar';
    }
    return 'line';
}

/** Маппит публичный тип отрисовки серии в тип сглаживания кривой ApexCharts */
export function mapRenderTypeToCurve(type: SeriesRenderType): 'smooth' | 'straight' {
    return type === SeriesRenderType.Spline ? 'smooth' : 'straight';
}

/** Строит массив серий в формате, ожидаемом ApexCharts, из публичных описаний серий */
export function buildApexSeries(seriesDefinitions: TimeSeriesDefinition[]): ApexOptions['series'] {
    return seriesDefinitions.map((definition) => ({
        name: definition.name,
        type: mapRenderTypeToApexSeriesType(definition.type),
        data: definition.data.map((point) => ({ x: point.timestamp, y: point.value })),
    }));
}

/** Строит объект опций ApexCharts из публичных описаний серий */
export function buildApexOptions(seriesDefinitions: TimeSeriesDefinition[], plotBackgroundColor?: string): ApexOptions {
    return {
        chart: {
            type: 'line',
            background: plotBackgroundColor ?? DEFAULT_PLOT_BACKGROUND_COLOR,
            toolbar: { show: false },
        },
        colors: seriesDefinitions.map((definition) => definition.color),
        stroke: {
            curve: seriesDefinitions.map((definition) => mapRenderTypeToCurve(definition.type)),
            width: seriesDefinitions.map((definition) => (definition.type === SeriesRenderType.Bar ? 0 : 2)),
        },
        markers: {
            size: seriesDefinitions.map((definition) => (definition.type === SeriesRenderType.Line ? 6 : 0)),
            shape: 'square',
            strokeWidth: 0,
        },
        fill: {
            opacity: seriesDefinitions.map((definition) => (definition.type === SeriesRenderType.Area ? 0.5 : 1)),
        },
        plotOptions: {
            bar: {
                columnWidth: '40%',
            },
        },
        grid: {
            borderColor: 'rgba(0, 0, 0, 0.08)',
            strokeDashArray: 4,
        },
        xaxis: {
            type: 'datetime',
        },
        /**
         * Каждая серия получает собственную ось Y без фиксированного min/max,
         * поэтому она растягивается на всю высоту графика независимо от
         * абсолютных значений других серий. Из-за этого кривые с разным
         * порядком величины визуально пересекаются по тренду — как на видео,
         * а не сжимаются в полоску у нуля из-за серии с большими значениями.
         */
        yaxis: seriesDefinitions.map(() => ({ show: false })),
        tooltip: {
            shared: true,
            custom: buildCustomTooltip(seriesDefinitions),
        },
    };
}
