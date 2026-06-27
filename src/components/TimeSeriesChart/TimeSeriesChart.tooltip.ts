import { SeriesRenderType, type TimeSeriesDefinition } from '../../types/time-series-chart.types';

/** Параметры, передаваемые ApexCharts в callback tooltip.custom */
type ApexTooltipContext = {
    series: number[][];
    seriesIndex: number;
    dataPointIndex: number;
    w: {
        globals: {
            seriesX: number[][];
        };
    };
};

/** Форматирует timestamp в строку формата DD.MM.YYYY */
function formatTooltipDate(timestamp: number): string {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

/** Строит одну строку тултипа для серии: маркер + название + значение */
function buildTooltipRow(seriesDefinition: TimeSeriesDefinition, value: number): string {
    const swatchClass =
        seriesDefinition.type === SeriesRenderType.Area
            ? 'custom-tooltip-swatch custom-tooltip-swatch--square'
            : 'custom-tooltip-swatch custom-tooltip-swatch--circle';

    return `
        <div class="custom-tooltip-row">
            <span class="${swatchClass}" style="background-color: ${seriesDefinition.color}"></span>
            <span class="custom-tooltip-label">${seriesDefinition.name}:</span>
            <span class="custom-tooltip-value">${value}</span>
        </div>
    `;
}

/** Создаёт callback для опции tooltip.custom, повторяющий вид тултипа со скриншота */
export function buildCustomTooltip(seriesDefinitions: TimeSeriesDefinition[]) {
    return ({ series, seriesIndex, dataPointIndex, w }: ApexTooltipContext): string => {
        const timestamp = w.globals.seriesX[seriesIndex]?.[dataPointIndex] ?? Date.now();
        const dateLabel = formatTooltipDate(timestamp);

        const rows = seriesDefinitions
            .map((definition, index) => buildTooltipRow(definition, series[index]?.[dataPointIndex]))
            .join('');

        return `
            <div class="custom-tooltip">
                <div class="custom-tooltip-header">${dateLabel}</div>
                ${rows}
            </div>
        `;
    };
}
