// Rewrites the hard-coded palette in the compiled Pterodactyl bundle to CSS variables,
// so every screen follows the active theme. Safe to run more than once.
//   node scripts/apply-theme-tokens.mjs
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../frontend/public/assets');
const HSL = {
    '216,33,97': 'n50', '214,15,91': 'n100', '210,16,82': 'n200', '211,13,65': 'n300', '211,10,53': 'n400',
    '211,12,43': 'n500', '209,14,37': 'n600', '209,18,30': 'n700', '209,20,25': 'n800', '210,24,16': 'n900',
    '212,92,43': 'a',
};
const RGB = {
    '59,130,246': 'a', '37,99,235': 'a', '29,78,216': 'as', '96,165,250': 'al', '147,197,253': 'al',
    '6,182,212': 'a', '8,145,178': 'a', '34,211,238': 'al', '239,246,255': 'oa',
};

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'playit-panel.js')) {
    const full = path.join(dir, file);
    const before = fs.readFileSync(full, 'utf8');
    let after = before.replace(/hsla\((\d+), ?(\d+)%, ?(\d+)%, ?/g, (m, h, s, l) =>
        HSL[`${h},${s},${l}`] ? `rgba(var(--${HSL[`${h},${s},${l}`]}), ` : m
    );
    // Opaque hsl() only inside stylesheet text: chart.js draws on <canvas>, which cannot read variables.
    after = after.replace(/(?<!color:")hsl\((\d+)(?:deg)?[, ] ?(\d+)%[, ] ?(\d+)%\)/g, (m, h, s, l) =>
        HSL[`${h},${s},${l}`] ? `rgb(var(--${HSL[`${h},${s},${l}`]}))` : m
    );
    after = after.replace(/rgba\((\d+), ?(\d+), ?(\d+), ?/g, (m, r, g, b) =>
        RGB[`${r},${g},${b}`] ? `rgba(var(--${RGB[`${r},${g},${b}`]}), ` : m
    );
    if (after !== before) fs.writeFileSync(full, after);
}
