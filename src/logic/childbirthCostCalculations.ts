export interface ChildbirthCostInput {
    deliveryType: 'vaginal' | 'csection';
    insurance: 'uninsured' | 'private' | 'employer' | 'medicaid';
    hospitalType: 'public' | 'private' | 'academic';
    lengthOfStay: 'short' | 'medium' | 'extended';
    complications: 'none' | 'minor' | 'major';
    region: 'low' | 'average' | 'high';
}

export interface ChildbirthCostResult {
    facilityFeeLow: number;
    facilityFeeHigh: number;
    physicianFeeLow: number;
    physicianFeeHigh: number;
    anesthesiaFeeLow: number;
    anesthesiaFeeHigh: number;
    newbornCareLow: number;
    newbornCareHigh: number;
    stayAdditionalLow: number;
    stayAdditionalHigh: number;
    complicationCostLow: number;
    complicationCostHigh: number;
    totalBillLow: number;
    totalBillHigh: number;
    insuranceCoveredLow: number;
    insuranceCoveredHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    nationalAverageVaginal: number;
    nationalAverageCsection: number;
}

export const defaultValues: ChildbirthCostInput = {
    deliveryType: 'vaginal',
    insurance: 'employer',
    hospitalType: 'public',
    lengthOfStay: 'short',
    complications: 'none',
    region: 'average'
};

export function calculateChildbirthCost(input: ChildbirthCostInput): ChildbirthCostResult {
    // Base facility costs by delivery type
    const baseFacilityCosts = {
        vaginal: { low: 7000, high: 14000 },
        csection: { low: 11000, high: 25000 }
    };

    // Hospital type multipliers
    const hospitalMultipliers = {
        public: 1.0,
        private: 1.25,
        academic: 1.50
    };

    // Physician fees
    const physicianFees = {
        vaginal: { low: 2000, high: 4000 },
        csection: { low: 3000, high: 6000 }
    };

    // Anesthesia fees
    const anesthesiaFees = {
        vaginal: { low: 800, high: 2000 },  // Epidural
        csection: { low: 1200, high: 3000 } // Spinal/epidural for surgery
    };

    // Newborn care
    const newbornCareCosts = { low: 1500, high: 4000 };

    // Additional stay costs
    const additionalStayCosts = {
        short: { low: 0, high: 0 },
        medium: { low: 2000, high: 6000 },
        extended: { low: 5000, high: 12000 }
    };

    // Complication costs
    const complicationCosts = {
        none: { low: 0, high: 0 },
        minor: { low: 2500, high: 7500 },
        major: { low: 8000, high: 20000 }
    };

    // Insurance coverage rates
    const insuranceCoverage = {
        uninsured: { low: 0, high: 0 },
        private: { low: 0.70, high: 0.85 },
        employer: { low: 0.75, high: 0.90 },
        medicaid: { low: 0.85, high: 1.00 }
    };

    // Regional multipliers
    const regionMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.30
    };

    const regionMultiplier = regionMultipliers[input.region];
    const hospitalMultiplier = hospitalMultipliers[input.hospitalType];

    // Calculate facility fees
    const baseFacilityLow = baseFacilityCosts[input.deliveryType].low * hospitalMultiplier * regionMultiplier;
    const baseFacilityHigh = baseFacilityCosts[input.deliveryType].high * hospitalMultiplier * regionMultiplier;

    // Calculate physician fees
    const physicianFeeLow = physicianFees[input.deliveryType].low * regionMultiplier;
    const physicianFeeHigh = physicianFees[input.deliveryType].high * regionMultiplier;

    // Calculate anesthesia fees
    const anesthesiaFeeLow = anesthesiaFees[input.deliveryType].low * regionMultiplier;
    const anesthesiaFeeHigh = anesthesiaFees[input.deliveryType].high * regionMultiplier;

    // Calculate newborn care
    const newbornCareLow = newbornCareCosts.low * regionMultiplier;
    const newbornCareHigh = newbornCareCosts.high * regionMultiplier;

    // Calculate additional stay costs
    const stayAdditionalLow = additionalStayCosts[input.lengthOfStay].low * regionMultiplier;
    const stayAdditionalHigh = additionalStayCosts[input.lengthOfStay].high * regionMultiplier;

    // Calculate complication costs
    const complicationCostLow = complicationCosts[input.complications].low * regionMultiplier;
    const complicationCostHigh = complicationCosts[input.complications].high * regionMultiplier;

    // Calculate total facility fee (includes stay additions)
    const facilityFeeLow = baseFacilityLow + stayAdditionalLow;
    const facilityFeeHigh = baseFacilityHigh + stayAdditionalHigh;

    // Calculate total bill
    const totalBillLow = facilityFeeLow + physicianFeeLow + anesthesiaFeeLow + newbornCareLow + complicationCostLow;
    const totalBillHigh = facilityFeeHigh + physicianFeeHigh + anesthesiaFeeHigh + newbornCareHigh + complicationCostHigh;

    // Calculate insurance coverage
    const coverageRates = insuranceCoverage[input.insurance];
    const insuranceCoveredLow = totalBillLow * coverageRates.low;
    const insuranceCoveredHigh = totalBillHigh * coverageRates.high;

    // Calculate out of pocket (low OOP uses high coverage, high OOP uses low coverage)
    const outOfPocketLow = Math.max(0, totalBillLow - insuranceCoveredHigh);
    const outOfPocketHigh = Math.max(0, totalBillHigh - insuranceCoveredLow);

    // National averages
    const nationalAverageVaginal = 15000;
    const nationalAverageCsection = 25000;

    return {
        facilityFeeLow: Math.round(facilityFeeLow),
        facilityFeeHigh: Math.round(facilityFeeHigh),
        physicianFeeLow: Math.round(physicianFeeLow),
        physicianFeeHigh: Math.round(physicianFeeHigh),
        anesthesiaFeeLow: Math.round(anesthesiaFeeLow),
        anesthesiaFeeHigh: Math.round(anesthesiaFeeHigh),
        newbornCareLow: Math.round(newbornCareLow),
        newbornCareHigh: Math.round(newbornCareHigh),
        stayAdditionalLow: Math.round(stayAdditionalLow),
        stayAdditionalHigh: Math.round(stayAdditionalHigh),
        complicationCostLow: Math.round(complicationCostLow),
        complicationCostHigh: Math.round(complicationCostHigh),
        totalBillLow: Math.round(totalBillLow),
        totalBillHigh: Math.round(totalBillHigh),
        insuranceCoveredLow: Math.round(insuranceCoveredLow),
        insuranceCoveredHigh: Math.round(insuranceCoveredHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        nationalAverageVaginal,
        nationalAverageCsection
    };
}
