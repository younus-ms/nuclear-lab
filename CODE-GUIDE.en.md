# Code guide — Atomic & Nuclear Energy Lab

## Tree

```
nuclear-lab/
├── build.mjs                  build script: inlines everything into one HTML file
├── check.mjs                  reads the self-test report out of the browser dump
├── src/
│   ├── template.html          shell: title, #app container, slots for styles and scripts
│   ├── styles.css             all styling, dark theme, full RTL support
│   ├── engine.js              engine: language, routing, index, station page, self-test
│   ├── draw.js                drawing library: bidi-safe text, axes, bars, nucleus, atom, slabs
│   └── stations/              one file per station, 100 files
└── dist/
    ├── Atomic-Nuclear-Lab.html   the deliverable
    └── stations.md              station index
```

## Station shape

Each station file calls `LAB.add({...})` with one object:

```js
LAB.add({
  g: 'atom',                       // group: atom, nucl, decay, dose, fiss, mod, fuse, heat, safety, cycle
  id: 'bohr-levels',
  t: ['مستويات بور', 'Bohr energy levels'],
  idea: ['Arabic sentence', 'English sentence'],
  eq: 'E_n = -13.6 eV / n²',
  simp: ['Arabic', 'English: what the model leaves out'],
  take: ['Arabic', 'English takeaway'],
  src: 'reference',
  ctrl: [['n', 'رقم المدار', 'Orbit number', 1, 6, 1, 1]],  // key, AR label, EN label, min, max, step, default, unit
  calc(v) { /* returns { tiles, plot?, draw? } */ }
});
```

`calc` receives the slider values and returns:

- `tiles`: `[labelAr, labelEn, value, unit, decimals or 'sci']`.
- `plot`: `{ xr, yr, xl, yl, xu, yu, curves, marks, hlines, vlines, xlog, ylog }`.
- `draw`: `(ctx, W, H, lang)` for freehand drawing.

Nothing is cached: every value is recomputed on every slider move.

## Controls

- Slider: `['d', 'العمق', 'Depth', 0, 100, 1, 20, 'm']`.
- Select: ninth element is the option list `[value, labelAr, labelEn]`, and the seventh is the default.

## Drawing

| Call | Use |
|---|---|
| `L.plot` | axes, grid, curves, markers, optional log axes |
| `L.bars` / `L.hbars` | value comparisons |
| `L.nucleus` | proton/neutron cluster |
| `L.atom` | nucleus, shells, electrons |
| `L.slabs` | shielding layers with relative thickness |
| `L.mix` | mixed text drawn as separate, ordered pieces |
| `L.text` | single-direction text |
| `L.caption` | small caption at the top of the canvas |

## Bidi rule

Inside Arabic prose every number or Latin symbol is drawn as its own piece through `L.mix`, never left inside one string, and in HTML every number is wrapped in `<bdi dir="ltr">`. That is why formulas do not flip and units stay with their numbers.

## Self-test

`?selftest=1` runs `LAB.selfTest()`: it renders all 100 stations in Arabic then English on a hidden canvas and checks:

1. station count is 100;
2. no `calc` throws and no value is non-finite;
3. every tile has a value and a label in both languages;
4. every canvas actually has pixels drawn (more than 500 differing from the background);
5. no English text in the Arabic station and no Arabic in the English one;
6. no Latin words hidden inside Arabic prose.

## Adding a station

1. Create `src/stations/station-101-name.js` with the object above.
2. `node build.mjs`.
3. Open `?selftest=1` and confirm the report is clean.
4. Add the reference and simplification line to `SOURCES.md`.
