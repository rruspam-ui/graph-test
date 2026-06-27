/** Способ отрисовки серии на графике временного ряда */
export enum SeriesRenderType {
    /** Заполненная область под кривой */
    Area = 'area',
    /** Плавная (сглаженная) кривая */
    Spline = 'spline',
    /** Прямая линия между точками */
    Line = 'line',
    /** Столбчатая диаграмма */
    Bar = 'bar',
}

/** Одна точка временного ряда */
export type TimeSeriesPoint = {
    /** Временная метка в миллисекундах (Unix epoch) */
    timestamp: number;
    /** Значение точки */
    value: number;
};

/** Описание одной серии данных для графика */
export type TimeSeriesDefinition = {
    /** Уникальный идентификатор серии */
    id: string;
    /** Отображаемое имя серии (используется в легенде и тултипе) */
    name: string;
    /** Тип отрисовки серии */
    type: SeriesRenderType;
    /** Цвет серии (используется для линии/заливки и маркера в тултипе) */
    color: string;
    /** Точки данных серии */
    data: TimeSeriesPoint[];
};

/** Пропсы компонента TimeSeriesChart */
export type TimeSeriesChartProps = {
    /** Ровно 4 серии данных, каждая со своим типом отрисовки */
    series: [TimeSeriesDefinition, TimeSeriesDefinition, TimeSeriesDefinition, TimeSeriesDefinition];
    /** Высота графика в пикселях (по умолчанию 350) */
    height?: number;
    /** Цвет фона области графика (по умолчанию светло-розовый) */
    plotBackgroundColor?: string;
};
