import type { BuildingInputs, PhaseEstimate } from "@/types/project";
import {
  excavationVolume,
  footingConcreteVolume,
  cementBagsForConcrete,
  rebarWeight,
  columnConcreteVolume,
  beamConcreteVolume,
  slabConcreteVolume,
  blockWallQuantity,
  mortarVolume,
  roofArea,
  timberRafters,
  plasterArea,
  cementForPlaster,
  electricalEstimate,
  paintQuantity,
  flooringArea,
  finishingAllowance,
  calculateMaterialTotal,
  calculateLabourTotal,
} from "./index";

export interface PriceBook {
  cementBag: number;
  steelKg: number;
  blockUnit: number;
  sandM3: number;
  gravelM3: number;
  timberM: number;
  paintLiter: number;
  tileM2: number;
  labourExcavation: number;
  labourMason: number;
  labourCarpenter: number;
  labourPlasterer: number;
  labourElectrician: number;
  labourPainter: number;
  labourGeneral: number;
}

const DEFAULT_PRICES: PriceBook = {
  cementBag: 8.5,
  steelKg: 1.2,
  blockUnit: 0.85,
  sandM3: 25,
  gravelM3: 30,
  timberM: 12,
  paintLiter: 5,
  tileM2: 18,
  labourExcavation: 8,
  labourMason: 12,
  labourCarpenter: 14,
  labourPlasterer: 10,
  labourElectrician: 15,
  labourPainter: 9,
  labourGeneral: 7,
};

export function estimateFullProject(
  inputs: BuildingInputs,
  prices: PriceBook = DEFAULT_PRICES
): PhaseEstimate[] {
  const phases: PhaseEstimate[] = [];

  // Week 3 — Foundation
  const excav = excavationVolume(inputs.length, inputs.width, inputs.foundationDepth);
  const footing = footingConcreteVolume(
    inputs.length * 0.8,
    inputs.width * 0.8,
    inputs.foundationDepth * 0.4
  );
  const cement = cementBagsForConcrete(footing.quantity);
  const steel = rebarWeight(12, (inputs.length + inputs.width) * 4 * 2);

  const foundationMaterials = [
    { name: "Excavation", quantity: excav.quantity, unit: "m³", unitPrice: prices.labourExcavation * 2, total: excav.quantity * prices.labourExcavation * 2 },
    { name: "Concrete (footing)", quantity: footing.quantity, unit: "m³", unitPrice: prices.cementBag * 7 + prices.gravelM3, total: footing.quantity * (prices.cementBag * 7 + prices.gravelM3) },
    { name: "Cement", quantity: cement.quantity, unit: "bags", unitPrice: prices.cementBag, total: cement.quantity * prices.cementBag },
    { name: "Steel (rebar)", quantity: steel.quantity, unit: "kg", unitPrice: prices.steelKg, total: steel.quantity * prices.steelKg },
  ];
  const foundationLabour = [
    { trade: "Excavation crew", hours: excav.quantity * 2, rate: prices.labourExcavation, total: excav.quantity * 2 * prices.labourExcavation },
    { trade: "Mason", hours: footing.quantity * 8, rate: prices.labourMason, total: footing.quantity * 8 * prices.labourMason },
  ];
  phases.push({
    phase: "foundation",
    week: 3,
    materials: foundationMaterials,
    labour: foundationLabour,
    subtotal: calculateMaterialTotal(foundationMaterials) + calculateLabourTotal(foundationLabour),
  });

  // Week 4 — Columns
  const cols = columnConcreteVolume(inputs.columnCount, inputs.columnWidth, inputs.columnDepth, inputs.floorHeight * inputs.floors);
  const colSteel = rebarWeight(16, inputs.columnCount * inputs.floorHeight * inputs.floors * 4);
  const columnMaterials = [
    { name: "Column concrete", quantity: cols.quantity, unit: "m³", unitPrice: prices.cementBag * 7 + prices.gravelM3, total: cols.quantity * (prices.cementBag * 7 + prices.gravelM3) },
    { name: "Column steel", quantity: colSteel.quantity, unit: "kg", unitPrice: prices.steelKg, total: colSteel.quantity * prices.steelKg },
  ];
  const columnLabour = [
    { trade: "Mason", hours: cols.quantity * 10, rate: prices.labourMason, total: cols.quantity * 10 * prices.labourMason },
  ];
  phases.push({
    phase: "columns",
    week: 4,
    materials: columnMaterials,
    labour: columnLabour,
    subtotal: calculateMaterialTotal(columnMaterials) + calculateLabourTotal(columnLabour),
  });

  // Week 5 — Beams & Slab
  const beams = beamConcreteVolume(inputs.length, 0.25, 0.4, Math.ceil(inputs.width / 4));
  const slab = slabConcreteVolume(inputs.length, inputs.width, inputs.slabThickness);
  const beamSteel = rebarWeight(12, inputs.length * Math.ceil(inputs.width / 4) * 2);
  const slabSteel = rebarWeight(10, (inputs.length * inputs.width) / 0.15);

  const beamSlabMaterials = [
    { name: "Beam concrete", quantity: beams.quantity, unit: "m³", unitPrice: prices.cementBag * 7 + prices.gravelM3, total: beams.quantity * (prices.cementBag * 7 + prices.gravelM3) },
    { name: "Slab concrete", quantity: slab.quantity * inputs.floors, unit: "m³", unitPrice: prices.cementBag * 7 + prices.gravelM3, total: slab.quantity * inputs.floors * (prices.cementBag * 7 + prices.gravelM3) },
    { name: "Beam steel", quantity: beamSteel.quantity, unit: "kg", unitPrice: prices.steelKg, total: beamSteel.quantity * prices.steelKg },
    { name: "Slab steel", quantity: slabSteel.quantity * inputs.floors, unit: "kg", unitPrice: prices.steelKg, total: slabSteel.quantity * inputs.floors * prices.steelKg },
  ];
  const beamSlabLabour = [
    { trade: "Mason", hours: (beams.quantity + slab.quantity * inputs.floors) * 8, rate: prices.labourMason, total: (beams.quantity + slab.quantity * inputs.floors) * 8 * prices.labourMason },
  ];
  phases.push({
    phase: "beams",
    week: 5,
    materials: beamSlabMaterials,
    labour: beamSlabLabour,
    subtotal: calculateMaterialTotal(beamSlabMaterials) + calculateLabourTotal(beamSlabLabour),
  });

  // Week 6 — Walls
  const perimeter = 2 * (inputs.length + inputs.width);
  const wallHeight = inputs.floorHeight * inputs.floors;
  const blocks = blockWallQuantity(perimeter, wallHeight);
  const mortar = mortarVolume(perimeter * wallHeight);
  const wallMaterials = [
    { name: "Blocks", quantity: blocks.quantity, unit: "blocks", unitPrice: prices.blockUnit, total: blocks.quantity * prices.blockUnit },
    { name: "Mortar", quantity: mortar.quantity, unit: "m³", unitPrice: prices.sandM3 + prices.cementBag * 2, total: mortar.quantity * (prices.sandM3 + prices.cementBag * 2) },
  ];
  const wallLabour = [
    { trade: "Mason", hours: perimeter * wallHeight * 0.5, rate: prices.labourMason, total: perimeter * wallHeight * 0.5 * prices.labourMason },
  ];
  phases.push({
    phase: "walls",
    week: 6,
    materials: wallMaterials,
    labour: wallLabour,
    subtotal: calculateMaterialTotal(wallMaterials) + calculateLabourTotal(wallLabour),
  });

  // Week 7 — Roof
  const roof = roofArea(inputs.length, inputs.width, inputs.roofPitch);
  const timber = timberRafters(inputs.width, inputs.length);
  const roofMaterials = [
    { name: "Roof area", quantity: roof.quantity, unit: "m²", unitPrice: 25, total: roof.quantity * 25 },
    { name: "Timber rafters", quantity: timber.quantity, unit: "m", unitPrice: prices.timberM, total: timber.quantity * prices.timberM },
  ];
  const roofLabour = [
    { trade: "Carpenter", hours: timber.quantity * 0.3, rate: prices.labourCarpenter, total: timber.quantity * 0.3 * prices.labourCarpenter },
  ];
  phases.push({
    phase: "roof",
    week: 7,
    materials: roofMaterials,
    labour: roofLabour,
    subtotal: calculateMaterialTotal(roofMaterials) + calculateLabourTotal(roofLabour),
  });

  // Week 8 — Plaster
  const plaster = plasterArea(perimeter, wallHeight);
  const plasterCement = cementForPlaster(plaster.quantity);
  const plasterMaterials = [
    { name: "Plaster area", quantity: plaster.quantity, unit: "m²", unitPrice: 3, total: plaster.quantity * 3 },
    { name: "Plaster cement", quantity: plasterCement.quantity, unit: "m³", unitPrice: prices.cementBag * 7, total: plasterCement.quantity * prices.cementBag * 7 },
  ];
  const plasterLabour = [
    { trade: "Plasterer", hours: plaster.quantity * 0.4, rate: prices.labourPlasterer, total: plaster.quantity * 0.4 * prices.labourPlasterer },
  ];
  phases.push({
    phase: "plaster",
    week: 8,
    materials: plasterMaterials,
    labour: plasterLabour,
    subtotal: calculateMaterialTotal(plasterMaterials) + calculateLabourTotal(plasterLabour),
  });

  // Week 9 — Electrical
  const builtUp = inputs.length * inputs.width * inputs.floors;
  const electrical = electricalEstimate(builtUp);
  const electricalMaterials = [
    { name: "Electrical materials", quantity: 1, unit: "lot", unitPrice: electrical.quantity, total: electrical.quantity },
  ];
  const electricalLabour = [
    { trade: "Electrician", hours: builtUp * 0.15, rate: prices.labourElectrician, total: builtUp * 0.15 * prices.labourElectrician },
  ];
  phases.push({
    phase: "electrical",
    week: 9,
    materials: electricalMaterials,
    labour: electricalLabour,
    subtotal: calculateMaterialTotal(electricalMaterials) + calculateLabourTotal(electricalLabour),
  });

  // Week 10 — Painting
  const paint = paintQuantity(plaster.quantity + builtUp);
  const paintMaterials = [
    { name: "Paint", quantity: paint.quantity, unit: "liters", unitPrice: prices.paintLiter, total: paint.quantity * prices.paintLiter },
  ];
  const paintLabour = [
    { trade: "Painter", hours: (plaster.quantity + builtUp) * 0.2, rate: prices.labourPainter, total: (plaster.quantity + builtUp) * 0.2 * prices.labourPainter },
  ];
  phases.push({
    phase: "painting",
    week: 10,
    materials: paintMaterials,
    labour: paintLabour,
    subtotal: calculateMaterialTotal(paintMaterials) + calculateLabourTotal(paintLabour),
  });

  // Week 11 — Flooring
  const floor = flooringArea(inputs.length, inputs.width);
  const floorMaterials = [
    { name: "Floor tiles", quantity: floor.quantity * inputs.floors, unit: "m²", unitPrice: prices.tileM2, total: floor.quantity * inputs.floors * prices.tileM2 },
  ];
  const floorLabour = [
    { trade: "General worker", hours: floor.quantity * inputs.floors * 0.5, rate: prices.labourGeneral, total: floor.quantity * inputs.floors * 0.5 * prices.labourGeneral },
  ];
  phases.push({
    phase: "flooring",
    week: 11,
    materials: floorMaterials,
    labour: floorLabour,
    subtotal: calculateMaterialTotal(floorMaterials) + calculateLabourTotal(floorLabour),
  });

  // Week 12 — Finishing
  const constructionSoFar = phases.reduce((s, p) => s + p.subtotal, 0);
  const finishing = finishingAllowance(constructionSoFar);
  const finishingMaterials = [
    { name: "Finishing allowance", quantity: 1, unit: "lot", unitPrice: finishing.quantity, total: finishing.quantity },
  ];
  const finishingLabour = [
    { trade: "General finishing", hours: builtUp * 0.1, rate: prices.labourGeneral, total: builtUp * 0.1 * prices.labourGeneral },
  ];
  phases.push({
    phase: "finishing",
    week: 12,
    materials: finishingMaterials,
    labour: finishingLabour,
    subtotal: calculateMaterialTotal(finishingMaterials) + calculateLabourTotal(finishingLabour),
  });

  return phases;
}
