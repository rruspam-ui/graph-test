import { useMemo } from 'react';
import Chart from 'react-apexcharts';
import type { TimeSeriesChartProps } from '../../types/time-series-chart.types';
import { buildApexOptions, buildApexSeries } from './TimeSeriesChart.config';
import './TimeSeriesChart.css';

/** Графика смешанного типа для 4 временных рядов, каждый со своим способом отрисовки (area/spline/line/bar) */
export function TimeSeriesChart({ series, height, plotBackgroundColor }: TimeSeriesChartProps) {
    const apexSeries = useMemo(() => buildApexSeries(series), [series]);
    const apexOptions = useMemo(() => buildApexOptions(series, plotBackgroundColor), [series, plotBackgroundColor]);

    return (
        <div className="time-series-chart-card">
            <Chart options={apexOptions} series={apexSeries} type="line" height={height ?? 350} />
        </div>
    );
}
