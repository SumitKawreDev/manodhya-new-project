// src/data/mockPlots.js
// DEVELOPMENT PROTOTYPE DATA — Replace with verified CAD/DWG coordinates and backend API inventory.

const SECTIONS_CONFIG = [
  { sectionId: 'A', label: 'A Section', startX: -26, startZ: -19, rows: 2, cols: 4, facingDefaults: ['East', 'West'] },
  { sectionId: 'B', label: 'B Section', startX: 6, startZ: -19, rows: 2, cols: 4, facingDefaults: ['East', 'West'] },
  { sectionId: 'C', label: 'C Section', startX: 22, startZ: -7, rows: 2, cols: 3, facingDefaults: ['North', 'South'] },
  { sectionId: 'D', label: 'D Section', startX: -26, startZ: 7, rows: 2, cols: 4, facingDefaults: ['East', 'West'] },
  { sectionId: 'E', label: 'E Section', startX: 6, startZ: 7, rows: 2, cols: 4, facingDefaults: ['East', 'West'] },
  { sectionId: 'F', label: 'F Section', startX: 22, startZ: 7, rows: 2, cols: 3, facingDefaults: ['North', 'South'] },
];

const STATUS_CYCLE = ['Available', 'Available', 'Booked', 'Available', 'Sold', 'Available'];

function generatePrototypePlots() {
  const plots = [];
  const plotWidth = 3.8; // 3D world units
  const plotDepth = 4.6; // 3D world units
  const gap = 0.45;

  SECTIONS_CONFIG.forEach((sec) => {
    let count = 1;
    for (let r = 0; r < sec.rows; r++) {
      for (let c = 0; c < sec.cols; c++) {
        const numStr = String(count).padStart(2, '0');
        const plotNumber = `${sec.sectionId}-${count === 12 ? '12' : numStr}`;
        const id = `plot-${sec.sectionId.toLowerCase()}-${numStr}`;

        const x = sec.startX + c * (plotWidth + gap);
        const z = sec.startZ + r * (plotDepth + gap);
        const availability = STATUS_CYCLE[(count + r + c) % STATUS_CYCLE.length];

        plots.push({
          id,
          plotNumber,
          section: `Section ${sec.sectionId}`,
          areaSqFt: '1,200 (Prototype Ref)',
          length: '40 ft (Ref)',
          width: '30 ft (Ref)',
          facing: sec.facingDefaults[r % sec.facingDefaults.length],
          availability,
          isPrototypeData: true,
          geometry: {
            x,
            z,
            width: plotWidth,
            depth: plotDepth,
          },
        });
        count++;
      }
    }
  });

  // Add specifically 'A-12' so the default selection matches the screenshot highlight
  const firstPlotIndex = plots.findIndex((p) => p.id === 'plot-a-04');
  if (firstPlotIndex !== -1) {
    plots[firstPlotIndex] = {
      ...plots[firstPlotIndex],
      id: 'plot-a-12',
      plotNumber: 'A-12',
      section: 'Section A',
      areaSqFt: '1,200 Sq.ft (Subject to Confirmation)',
      length: '40 ft',
      width: '30 ft',
      facing: 'East',
      availability: 'Available',
    };
  }

  return plots;
}

export const MOCK_PLOTS = generatePrototypePlots();

export const COLONY_SECTIONS = SECTIONS_CONFIG.map((sec) => ({
  id: sec.sectionId,
  label: sec.label,
  center: [sec.startX + 6, 1.8, sec.startZ + 2.2],
}));





// new version of the mockPlots.js
