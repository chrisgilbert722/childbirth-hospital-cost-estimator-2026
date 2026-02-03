import { ChildbirthCostResult } from '../logic/childbirthCostCalculations';

interface ResultsPanelProps {
    result: ChildbirthCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.outOfPocketHigh <= 5000 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Out-of-Pocket Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}
            </div>
            <div className="hero-label">your estimated hospital childbirth cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.totalBillLow)} – {formatCurrency(result.totalBillHigh)}</div>
                    <div className="stat-label">Total Hospital Bill</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</div>
                    <div className="stat-label">Insurance Covers</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.facilityFeeLow)} – {formatCurrency(result.facilityFeeHigh)}</div>
                    <div className="stat-label">Facility Fees</div>
                </div>
            </div>
        </div>
    );
}
