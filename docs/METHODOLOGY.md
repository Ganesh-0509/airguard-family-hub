# Scientific Impact Methodology

## Principle: The LLM Explains; Code Calculates

All quantitative health and environmental calculations in AirGuard Family Hub are performed by deterministic TypeScript functions. The AI provides contextual synthesis and personalized guidance, but never generates numerical claims.

---

## 1. Berkeley Earth Cigarette Equivalence

**Formula:**
```
Cigarettes/day = Daily PM2.5 Exposure (µg/m³) / 22
```

**Scientific Basis:**
- Inhaling 22 µg/m³ of PM2.5 continuously over 24 hours produces systemic inflammatory and oxidative stress biomarkers equivalent to smoking one conventional tobacco cigarette
- Source: Muller & Muller (2015), Berkeley Earth Research

**Implementation:** `src/services/impact-calculator.ts` → `pm25ToCigarettes()`

---

## 2. PM2.5 Exposure Reduction

**Formula:**
```
Dose = Σ [C × (1 - η) × V_in × t]

Where:
- C = PM2.5 concentration (µg/m³)
- η = Intervention efficiency (0-1)
- V_in = Breathing rate (m³/h)
- t = Exposure duration (hours)
```

**Intervention Efficiencies:**
- True HEPA Air Purifier: 80% reduction
- N95 Mask Outdoors: 85% reduction
- DIY Box Fan + MERV 13: 65% reduction
- Peak Hour Shift: 40% reduction
- Wet Mopping: 20% reduction

**Breathing Rates by Activity:**
- Resting: 0.5 m³/h
- Light Activity: 0.8 m³/h
- Moderate Activity: 1.2 m³/h
- Strenuous Activity: 2.5 m³/h

**Implementation:** `src/services/impact-calculator.ts` → `calculatePm25Exposure()`

---

## 3. Transport CO2 Emissions

**Formula:**
```
ΔCO2 (kg) = Distance × (EF_current - EF_alternative) / 1000
```

**Emission Factors (g CO2/passenger-km):**
- Solo Petrol Car: 160
- Solo Two-Wheeler: 55
- Carpool (3 occupants): 53
- Electric Metro: 18
- Electric Bus: 25
- Bicycle/Walking: 0

**Source:** CPCB (Central Pollution Control Board) and India GHG Programme

**Implementation:** `src/services/impact-calculator.ts` → `calculateTransportCo2()`

---

## 4. Health Vulnerability Multiplier

**Formula:**
```
Multiplier = Base_Vulnerability + Additional_Risk_Factors

Where Additional Risk Factors:
- Respiratory condition: +0.2
- Cardiac condition: +0.15
- Allergies: +0.1
- Age < 5 or > 65: +0.15

Maximum: 2.5x
```

**Base Vulnerability Levels:**
- LOW: 1.0x
- MODERATE: 1.3x
- HIGH: 1.6x
- CRITICAL: 2.0x

**Implementation:** `src/services/impact-calculator.ts` → `calculateVulnerabilityMultiplier()`

---

## 5. Temperature Inversion Detection

**Criteria:**
- Boundary Layer Height < 300m
- Wind Speed < 1.4 m/s (5 km/h)

**Impact:**
Pollutants trapped near ground level, significantly increasing exposure for all outdoor activities.

**Data Source:** Open-Meteo Weather API (boundary layer height, wind speed)

**Implementation:** `src/services/aqi-service.ts` → `detectInversion()`

---

## 6. Family Impact Aggregation

Combines individual member exposures weighted by:
1. Health vulnerability multiplier
2. Activity-based breathing rates
3. Applied interventions
4. Commute mode emissions

**Implementation:** `src/services/impact-calculator.ts` → `calculateFamilyImpact()`

---

## Verification

All formulas are implemented as pure TypeScript functions with zero side effects and are designed for comprehensive unit testing.

Test coverage targets: 95%+ for all calculation functions.
