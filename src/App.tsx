import { TimeSeriesChart } from './components/TimeSeriesChart/TimeSeriesChart';
import { SAMPLE_SERIES } from './data/sample-series';
import './App.css';

function App() {
    return (
        <div className="page">
            <h1>Time series chart demo</h1>
            <TimeSeriesChart series={SAMPLE_SERIES} />
        </div>
    );
}

export default App;
