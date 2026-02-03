import { ChildbirthCostInput } from '../logic/childbirthCostCalculations';

interface InputCardProps {
    inputs: ChildbirthCostInput;
    onInputChange: (newInputs: Partial<ChildbirthCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="deliveryType">Delivery Type</label>
                <select
                    id="deliveryType"
                    value={inputs.deliveryType}
                    onChange={(e) => onInputChange({ deliveryType: e.target.value as ChildbirthCostInput['deliveryType'] })}
                >
                    <option value="vaginal">Vaginal Delivery</option>
                    <option value="csection">C-Section (Cesarean)</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="insurance">Insurance Coverage</label>
                <select
                    id="insurance"
                    value={inputs.insurance}
                    onChange={(e) => onInputChange({ insurance: e.target.value as ChildbirthCostInput['insurance'] })}
                >
                    <option value="uninsured">Uninsured (self-pay)</option>
                    <option value="private">Private Insurance</option>
                    <option value="employer">Employer-Sponsored Plan</option>
                    <option value="medicaid">Medicaid</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="hospitalType">Hospital Type</label>
                <select
                    id="hospitalType"
                    value={inputs.hospitalType}
                    onChange={(e) => onInputChange({ hospitalType: e.target.value as ChildbirthCostInput['hospitalType'] })}
                >
                    <option value="public">Public / Community Hospital</option>
                    <option value="private">Private Hospital</option>
                    <option value="academic">Academic / Specialty Center</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="lengthOfStay">Length of Stay</label>
                <select
                    id="lengthOfStay"
                    value={inputs.lengthOfStay}
                    onChange={(e) => onInputChange({ lengthOfStay: e.target.value as ChildbirthCostInput['lengthOfStay'] })}
                >
                    <option value="short">1-2 days (standard vaginal)</option>
                    <option value="medium">3-4 days (standard C-section)</option>
                    <option value="extended">5+ days (extended recovery)</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="complications">Complications</label>
                <select
                    id="complications"
                    value={inputs.complications}
                    onChange={(e) => onInputChange({ complications: e.target.value as ChildbirthCostInput['complications'] })}
                >
                    <option value="none">None (uncomplicated delivery)</option>
                    <option value="minor">Minor (additional monitoring, minor intervention)</option>
                    <option value="major">Major (NICU, emergency intervention, extended care)</option>
                </select>
            </div>

            <div className="input-group">
                <label htmlFor="region">Region Cost Tier</label>
                <select
                    id="region"
                    value={inputs.region}
                    onChange={(e) => onInputChange({ region: e.target.value as ChildbirthCostInput['region'] })}
                >
                    <option value="low">Low-cost area (rural, lower cost of living)</option>
                    <option value="average">Average (suburban, typical metro)</option>
                    <option value="high">High-cost metro (NYC, SF, LA, Boston)</option>
                </select>
            </div>
        </div>
    );
}
