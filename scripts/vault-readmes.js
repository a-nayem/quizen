#!/usr/bin/env node
/** Regenerates vault/04-segments/<id>/README.md and vault/04-segments/README.md from the data.js specs:  node scripts/vault-readmes.js */
const fs = require('fs');
const path = require('path');
const { loadSpecs, TIERS } = require('../vault/lib/spec');

const specs = loadSpecs();
specs.forEach((s) => {
  const dir = path.join(__dirname, '..', 'vault', '04-segments', s.dir);
  const lang = s.languages ? `three language banks (${s.languages.join(', ')}), each ${s.perTier * 5} questions` : `one bank of ${s.perTier * 5} questions, no \`language\` field`;
  let md = `# ${s.name} (\`${s.id}\`)\n\nMachine-readable spec: \`data.js\` (the checker reads it). This page is the human summary.\n\n`;
  md += `## Size\n- ${s.target} questions: ${lang}.\n- ${s.perTier} per tier (${TIERS.join(', ')})${s.chunksPerTier > 1 ? `, written as ${s.chunksPerTier} chunks of 100 per tier` : ''}.\n- Cell = 100 questions: ${s.kinds.technical} technical, ${s.kinds.theoretical} theoretical, ${s.kinds.scenario} scenario.\n- Time per question: ${s.seconds} seconds.\n- ${s.cells.length} cells to write. File pattern: \`src/data/segments/parts/${s.banks[0].key}-<tier>-<chunk>.json\`${s.languages ? ' (one set per language)' : ''}.\n- Wired into the app by \`${s.file}\` (generated).\n\n`;
  md += `## Kinds in this segment\n${Object.entries(s.kindGuide || {}).map(([k, v]) => `- **${k}**: ${v}`).join('\n')}\n\n`;
  md += `## Code rule\n- technical questions: \`${s.code.technical}\`\n- ${s.code.note}\n\n`;
  if (s.tierGuide) md += `## Tier guidance\n${TIERS.map((t) => `- **${t}**: ${s.tierGuide[t]}`).join('\n')}\n\n`;
  if (s.languageFlavor) md += `## Language flavor\n${Object.entries(s.languageFlavor).map(([k, v]) => `- **${k}**: ${v}`).join('\n')}\n\n`;
  if (s.contentNotes) md += `## Content notes\n${s.contentNotes.map((n) => `- ${n}`).join('\n')}\n\n`;
  md += `## Topics (${Object.keys(s.topics).length}) with pattern inspiration\nUse the topic key exactly. Inspiration is for patterns only, never copy text.\n\n${Object.entries(s.topics).map(([k, v]) => `- **${k}**: ${v.join('; ')}`).join('\n')}\n\n`;
  md += `## Sources for patterns\n${s.sources.map((x) => `- ${x}`).join('\n')}\n\n## Avoid\n${s.avoid.map((x) => `- ${x}`).join('\n')}\n\n`;
  md += `## Cells\n${s.cells.map((c) => `\`${c.file.replace('.json', '')}\``).join(', ')}\n`;
  fs.writeFileSync(path.join(dir, 'README.md'), md);
});
let idx = '# Segment specs\n\nOne folder per segment: `data.js` (spec) and `README.md` (summary). Both follow `../03-questions/FORMAT.md`.\n\n| Segment | Folder | Prefix | Questions | Cells | Topics |\n|---|---|---|---|---|---|\n';
specs.forEach((s) => { idx += `| ${s.name} | [${s.dir}](./${s.dir}/README.md) | \`${s.prefix}\` | ${s.target} | ${s.cells.length} | ${Object.keys(s.topics).length} |\n`; });
idx += `\nTotal: ${specs.reduce((n, s) => n + s.target, 0)} questions, ${specs.reduce((n, s) => n + s.cells.length, 0)} cells.\n`;
fs.writeFileSync(path.join(__dirname, '..', 'vault', '04-segments', 'README.md'), idx);
console.log('wrote', specs.length, 'segment READMEs');
