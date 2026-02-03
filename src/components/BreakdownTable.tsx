import { ChildbirthCostResult, ChildbirthCostInput } from '../logic/childbirthCostCalculations';

interface BreakdownTableProps {
    result: ChildbirthCostResult;
    inputs: ChildbirthCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const deliveryLabels = {
        vaginal: 'Vaginal Delivery',
        csection: 'C-Section (Cesarean)'
    };

    const insuranceLabels = {
        uninsured: 'Uninsured (self-pay)',
        private: 'Private Insurance',
        employer: 'Employer-Sponsored Plan',
        medicaid: 'Medicaid'
    };

    const hospitalLabels = {
        public: 'Public / Community Hospital',
        private: 'Private Hospital',
        academic: 'Academic / Specialty Center'
    };

    const stayLabels = {
        short: '1-2 days',
        medium: '3-4 days',
        extended: '5+ days'
    };

    const complicationLabels = {
        none: 'None',
        minor: 'Minor',
        major: 'Major'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost metro'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Delivery Type</td>
                        <td style={{ textAlign: 'right' }}>{deliveryLabels[inputs.deliveryType]}</td>
                    </tr>
                    <tr>
                        <td>Hospital Type</td>
                        <td style={{ textAlign: 'right' }}>{hospitalLabels[inputs.hospitalType]}</td>
                    </tr>
                    <tr>
                        <td>Length of Stay</td>
                        <td style={{ textAlign: 'right' }}>{stayLabels[inputs.lengthOfStay]}</td>
                    </tr>
                    <tr>
                        <td>Complications</td>
                        <td style={{ textAlign: 'right' }}>{complicationLabels[inputs.complications]}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Hospital Facility Fees</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.facilityFeeLow)} – {formatCurrency(result.facilityFeeHigh)}</td>
                    </tr>
                    <tr>
                        <td>Physician / OB Fees</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.physicianFeeLow)} – {formatCurrency(result.physicianFeeHigh)}</td>
                    </tr>
                    <tr>
                        <td>Anesthesia (Epidural)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.anesthesiaFeeLow)} – {formatCurrency(result.anesthesiaFeeHigh)}</td>
                    </tr>
                    <tr>
                        <td>Newborn Care</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.newbornCareLow)} – {formatCurrency(result.newbornCareHigh)}</td>
                    </tr>
                    {result.stayAdditionalHigh > 0 && (
                        <tr>
                            <td>Extended Stay Costs</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.stayAdditionalLow)} – {formatCurrency(result.stayAdditionalHigh)}</td>
                        </tr>
                    )}
                    {result.complicationCostHigh > 0 && (
                        <tr>
                            <td>Complication Costs</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.complicationCostLow)} – {formatCurrency(result.complicationCostHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Hospital Bill</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalBillLow)} – {formatCurrency(result.totalBillHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Insurance</td>
                        <td style={{ textAlign: 'right' }}>{insuranceLabels[inputs.insurance]}</td>
                    </tr>
                    <tr style={{ color: 'var(--color-positive)' }}>
                        <td>Insurance Covers</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.outOfPocketHigh <= 5000 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Your Out-of-Pocket Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            Cost Comparisons (informational)
                        </td>
                    </tr>
                    <tr>
                        <td>National Average (vaginal)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.nationalAverageVaginal)}</td>
                    </tr>
                    <tr>
                        <td>National Average (C-section)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.nationalAverageCsection)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
