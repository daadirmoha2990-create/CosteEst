// Formula Engine — Engineering calculations for construction cost estimation
// All formulas include source references per project requirements

export interface FormulaResult {
  quantity: number;
  unit: string;
  description: string;
  source: string;
}

export interface MaterialLine {
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
}

export interface LabourLine {
  trade: string;
  hours: number;
  rate: number;
  total: number;
}

export interface PhaseEstimate {
  phase: string;
  week: number;
  materials: MaterialLine[];
  labour: LabourLine[];
  subtotal: number;
}

// ─── Foundation (Week 3) ───────────────────────────────────────────────────
// Source: ACI 318 / standard reinforced concrete practice

/**
 * Excavation volume for strip/ pad foundations
 * V = L × W × D
 * Source: Standard earthwork calculation (RSMeans Earthwork)
 */
export function excavationVolume(
  lengthM: number,
  widthM: number,
  depthM: number
): FormulaResult {
  return {
    quantity: lengthM * widthM * depthM,
    unit: "m³",
    description: "Excavation volume = length × width × depth",
    source: "RSMeans Earthwork & Grading Cost Data",
  };
}

/**
 * Concrete volume for footing
 * V = L × W × H
 * Source: ACI 318-19 Chapter 13 — Footings
 */
export function footingConcreteVolume(
  lengthM: number,
  widthM: number,
  heightM: number
): FormulaResult {
  return {
    quantity: lengthM * widthM * heightM,
    unit: "m³",
    description: "Footing concrete = length × width × height",
    source: "ACI 318-19 — Structural Concrete Building Code",
  };
}

/**
 * Cement bags for concrete mix (1:2:4 ratio)
 * 1 m³ ≈ 7 bags cement (50kg)
 * Source: IS 456 / standard site mix practice
 */
export function cementBagsForConcrete(volumeM3: number, mixRatio = 7): FormulaResult {
  return {
    quantity: volumeM3 * mixRatio,
    unit: "bags",
    description: `Cement = volume × ${mixRatio} bags/m³ (1:2:4 mix)`,
    source: "IS 456:2000 — Plain and Reinforced Concrete",
  };
}

/**
 * Steel reinforcement weight
 * W = (total length × bars) × unit weight
 * Unit weight of steel = 7850 kg/m³, bar weight = d²/162 kg/m (mm)
 * Source: BS 8666 / standard rebar calculation
 */
export function rebarWeight(diameterMm: number, totalLengthM: number): FormulaResult {
  const unitWeightKgPerM = (diameterMm * diameterMm) / 162;
  return {
    quantity: unitWeightKgPerM * totalLengthM,
    unit: "kg",
    description: `Rebar weight = (d²/162) × length, d=${diameterMm}mm`,
    source: "BS 8666:2020 — Scheduling & labeling of reinforcement",
  };
}

// ─── Columns (Week 4) ──────────────────────────────────────────────────────
// Source: ACI 318 Column Design

/**
 * Column concrete volume
 * V = n × (a × b × h)
 * Source: ACI 318-19
 */
export function columnConcreteVolume(
  count: number,
  widthM: number,
  depthM: number,
  heightM: number
): FormulaResult {
  return {
    quantity: count * widthM * depthM * heightM,
    unit: "m³",
    description: "Column concrete = count × width × depth × height",
    source: "ACI 318-19 — Column Design Requirements",
  };
}

// ─── Beams (Week 5) ────────────────────────────────────────────────────────

/**
 * Beam concrete volume
 * V = L × b × h
 * Source: ACI 318-19
 */
export function beamConcreteVolume(
  lengthM: number,
  widthM: number,
  heightM: number,
  count = 1
): FormulaResult {
  return {
    quantity: count * lengthM * widthM * heightM,
    unit: "m³",
    description: "Beam concrete = count × length × width × height",
    source: "ACI 318-19 — Beam Design Requirements",
  };
}

// ─── Slab (Week 5) ─────────────────────────────────────────────────────────

/**
 * Slab concrete volume
 * V = L × W × t
 * Source: ACI 318-19 One-way/two-way slabs
 */
export function slabConcreteVolume(
  lengthM: number,
  widthM: number,
  thicknessM: number
): FormulaResult {
  return {
    quantity: lengthM * widthM * thicknessM,
    unit: "m³",
    description: "Slab concrete = length × width × thickness",
    source: "ACI 318-19 — Slab Design",
  };
}

// ─── Walls (Week 6) ──────────────────────────────────────────────────────────

/**
 * Block wall quantity
 * Blocks = (wall area / block face area) × (1 + waste%)
 * Standard block face: 0.40m × 0.20m = 0.08 m²
 * Source: Standard CMU/block masonry practice
 */
export function blockWallQuantity(
  wallLengthM: number,
  wallHeightM: number,
  blockFaceAreaM2 = 0.08,
  wastePercent = 5
): FormulaResult {
  const area = wallLengthM * wallHeightM;
  const blocks = (area / blockFaceAreaM2) * (1 + wastePercent / 100);
  return {
    quantity: Math.ceil(blocks),
    unit: "blocks",
    description: "Blocks = (wall area / block face area) × (1 + waste%)",
    source: "Standard CMU masonry — 400×200×200mm block",
  };
}

/**
 * Mortar for block wall
 * ~0.025 m³ mortar per m² of wall
 * Source: Standard masonry practice
 */
export function mortarVolume(wallAreaM2: number): FormulaResult {
  return {
    quantity: wallAreaM2 * 0.025,
    unit: "m³",
    description: "Mortar = wall area × 0.025 m³/m²",
    source: "Masonry mortar quantity — standard site practice",
  };
}

// ─── Roof (Week 7) ─────────────────────────────────────────────────────────

/**
 * Roof area (flat or pitched)
 * Flat: A = L × W
 * Pitched: A = L × W / cos(pitch)
 * Source: Standard geometry / roofing practice
 */
export function roofArea(
  lengthM: number,
  widthM: number,
  pitchDegrees = 0
): FormulaResult {
  const pitchRad = (pitchDegrees * Math.PI) / 180;
  const area = lengthM * widthM / Math.cos(pitchRad);
  return {
    quantity: area,
    unit: "m²",
    description:
      pitchDegrees > 0
        ? `Roof area = L × W / cos(${pitchDegrees}°)`
        : "Roof area = length × width",
    source: "Standard roofing area calculation",
  };
}

/**
 * Timber rafters quantity
 * Linear meters = (span / spacing + 1) × length × 2 (both sides)
 * Source: Standard timber framing practice
 */
export function timberRafters(
  spanM: number,
  lengthM: number,
  spacingM = 0.6
): FormulaResult {
  const raftersPerSide = Math.ceil(spanM / spacingM) + 1;
  return {
    quantity: raftersPerSide * lengthM * 2,
    unit: "m",
    description: "Timber = (span/spacing + 1) × length × 2 sides",
    source: "Standard timber roof framing — 600mm spacing",
  };
}

// ─── Plaster (Week 8) ────────────────────────────────────────────────────────

/**
 * Plaster area (both sides if applicable)
 * A = L × H × sides
 * Source: Standard plastering practice
 */
export function plasterArea(
  lengthM: number,
  heightM: number,
  sides = 2
): FormulaResult {
  return {
    quantity: lengthM * heightM * sides,
    unit: "m²",
    description: `Plaster area = length × height × ${sides} sides`,
    source: "Standard plaster quantity — 12mm thickness",
  };
}

/**
 * Cement for plaster (1:4 mix)
 * ~0.015 m³ cement per m² for 12mm plaster
 * Source: IS 1661 plastering specification
 */
export function cementForPlaster(areaM2: number): FormulaResult {
  return {
    quantity: areaM2 * 0.015,
    unit: "m³",
    description: "Cement plaster = area × 0.015 m³/m² (12mm, 1:4 mix)",
    source: "IS 1661:1972 — Code of practice for plastering",
  };
}

// ─── Electrical (Week 9) ───────────────────────────────────────────────────

/**
 * Electrical rough estimate per m² built-up area
 * Source: NEC / local electrical estimating practice
 */
export function electricalEstimate(builtUpAreaM2: number, ratePerM2 = 15): FormulaResult {
  return {
    quantity: builtUpAreaM2 * ratePerM2,
    unit: "USD",
    description: `Electrical = built-up area × $${ratePerM2}/m²`,
    source: "NEC-based electrical estimating — rough allowance",
  };
}

// ─── Painting (Week 10) ─────────────────────────────────────────────────────

/**
 * Paint quantity
 * Coverage: ~10 m² per liter (2 coats)
 * Source: Standard paint manufacturer specs
 */
export function paintQuantity(areaM2: number, coats = 2, coveragePerLiter = 10): FormulaResult {
  return {
    quantity: (areaM2 * coats) / coveragePerLiter,
    unit: "liters",
    description: `Paint = (area × ${coats} coats) / ${coveragePerLiter} m²/L`,
    source: "Standard paint coverage — 10 m²/L per coat",
  };
}

// ─── Flooring (Week 11) ──────────────────────────────────────────────────────

/**
 * Flooring area with waste allowance
 * Source: Standard flooring installation practice
 */
export function flooringArea(
  lengthM: number,
  widthM: number,
  wastePercent = 10
): FormulaResult {
  const area = lengthM * widthM;
  return {
    quantity: area * (1 + wastePercent / 100),
    unit: "m²",
    description: `Flooring = L × W × (1 + ${wastePercent}% waste)`,
    source: "Standard flooring waste allowance — 10%",
  };
}

// ─── Finishing (Week 12) ─────────────────────────────────────────────────────

/**
 * Finishing allowance as percentage of construction cost
 * Source: Industry standard finishing allowance 8-15%
 */
export function finishingAllowance(
  constructionCost: number,
  percent = 10
): FormulaResult {
  return {
    quantity: constructionCost * (percent / 100),
    unit: "USD",
    description: `Finishing = construction cost × ${percent}%`,
    source: "Industry standard finishing allowance — 8-15% of construction",
  };
}

// ─── Aggregators ─────────────────────────────────────────────────────────────

export function calculateMaterialTotal(materials: MaterialLine[]): number {
  return materials.reduce((sum, m) => sum + m.total, 0);
}

export function calculateLabourTotal(labour: LabourLine[]): number {
  return labour.reduce((sum, l) => sum + l.total, 0);
}

export function calculatePhaseTotal(phase: PhaseEstimate): number {
  return calculateMaterialTotal(phase.materials) + calculateLabourTotal(phase.labour);
}

export function calculateGrandTotal(phases: PhaseEstimate[]): number {
  return phases.reduce((sum, p) => sum + p.subtotal, 0);
}

export function applyTax(amount: number, taxPercent: number): number {
  return amount * (1 + taxPercent / 100);
}

export function applyCurrencyConversion(
  amount: number,
  rate: number
): number {
  return amount * rate;
}