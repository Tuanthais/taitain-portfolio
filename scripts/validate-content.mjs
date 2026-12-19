#!/usr/bin/env node
/**
 * TAITAIN. Content Readiness Validator (Development-only CLI script).
 * Checks actual local files in public/ and centralized TypeScript data files
 * without requiring a browser dashboard, backend, or paid service.
 *
 * Usage: npm run validate:content
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const existsInPublic = (relPath) => {
  if (!relPath || /^https?:\/\//i.test(relPath) || /^data:/i.test(relPath)) return true;
  const clean = relPath.replace(/^\.?\//, '');
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
};

const blockers = [];
const optionalWarnings = [];
const passedChecks = [];

/* 1. Duplicate project slugs & valid project relationships */
const projectsText = read('src/data/projects.ts');
const projectSlugs = [...projectsText.matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]);
const slugSet = new Set(projectSlugs);
if (projectSlugs.length !== slugSet.size) {
  blockers.push(`Duplicate project slugs detected (${projectSlugs.length} total, ${slugSet.size} unique).`);
} else {
  passedChecks.push(`Project slugs unique: ${slugSet.size} entries.`);
}

const badRelSlugs = [];
for (const file of [
  'src/data/profile.ts',
  'src/data/skills.ts',
  'src/data/experience.ts',
  'src/data/organizations.ts',
  'src/data/aiSolutions.ts',
]) {
  const txt = read(file);
  for (const m of txt.matchAll(/relatedProjectSlugs:\s*\[([^\]]*)\]/g)) {
    for (const s of m[1].matchAll(/'([^']+)'/g)) {
      if (!slugSet.has(s[1])) badRelSlugs.push(`${file}: ${s[1]}`);
    }
  }
  for (const m of txt.matchAll(/caseStudySlug:\s*'([^']+)'/g)) {
    if (!slugSet.has(m[1])) badRelSlugs.push(`${file}: ${m[1]}`);
  }
}
if (badRelSlugs.length > 0) {
  blockers.push(`Invalid project slug references: ${badRelSlugs.join(', ')}`);
} else {
  passedChecks.push('All cross-page project slug references resolve cleanly.');
}

/* 2. Check Asset Registry IDs, local file paths, and readiness status */
const assetsText = read('src/data/assets.ts');
const assetIdMatches = [...assetsText.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]);
if (assetIdMatches.length !== new Set(assetIdMatches).size) {
  blockers.push('Duplicate asset IDs detected in src/data/assets.ts.');
} else {
  passedChecks.push(`Asset Registry IDs unique: ${assetIdMatches.length} records.`);
}

const assetObjects = [...assetsText.matchAll(/\{[^{}]*\bid:\s*'([^']+)'[^{}]*\}/g)];
let missingRequired = 0;
let missingOptional = 0;
let brokenLocalPaths = [];
let readyLocal = 0;

for (const m of assetObjects) {
  const block = m[0];
  const id = m[1];
  const status = (block.match(/verificationStatus:\s*'([^']+)'/) || [])[1] || 'unknown';
  const required = /required:\s*true/.test(block);
  const paths = [...block.matchAll(/\b(?:path|lightPath|darkPath):\s*'([^']+)'/g)].map((p) => p[1]);

  for (const p of paths) {
    if (!existsInPublic(p)) {
      brokenLocalPaths.push(`${id} -> public/${p.replace(/^\.?\//, '')}`);
    } else {
      readyLocal += 1;
    }
  }

  if (status === 'missing') {
    if (required) {
      missingRequired += 1;
      blockers.push(`Missing required asset: ${id}`);
    } else {
      missingOptional += 1;
    }
  }
  if (status === 'incomplete') {
    optionalWarnings.push(`Incomplete asset (upgrade recommended): ${id}`);
  }
}

if (brokenLocalPaths.length > 0) {
  blockers.push(`Broken local asset path(s): ${brokenLocalPaths.join(', ')}`);
} else {
  passedChecks.push(`Local asset path verification passed (${readyLocal} verified file reference(s)).`);
}

if (missingOptional > 0) {
  optionalWarnings.push(`${missingOptional} optional visual assets currently missing (fallbacks active).`);
}

/* 3. Contact configuration check */
const siteConfigText = read('src/data/siteConfig.ts');
const emailVal = (siteConfigText.match(/\bemail:\s*'([^']*)'/) || [])[1] || '';
const linkedInVal = (siteConfigText.match(/\blinkedInUrl:\s*'([^']*)'/) || [])[1] || '';
const prodUrlVal = (siteConfigText.match(/\bproductionSiteUrl:\s*'([^']*)'/) || [])[1] || '';
if (!emailVal) blockers.push('Missing contact email in src/data/siteConfig.ts (contactConfig.email).');
if (!linkedInVal) optionalWarnings.push('LinkedIn profile URL not configured in src/data/siteConfig.ts.');
if (!prodUrlVal) optionalWarnings.push('productionSiteUrl not set in src/data/siteConfig.ts (ready for DEV-09).');

/* 4. Unverified testimonials check */
const testimonialsText = read('src/data/testimonials.ts');
const verifiedCount = [...testimonialsText.matchAll(/\bverified:\s*true/g)].length;
if (verifiedCount === 0) {
  optionalWarnings.push('0 verified testimonials — Testimonials section remains safely hidden in public mode.');
} else {
  passedChecks.push(`${verifiedCount} verified testimonial(s) present.`);
}

/* 5. Private files accidentally placed inside public/ */
function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(path.relative(PUBLIC_DIR, full));
  }
  return out;
}
const publicFiles = walk(PUBLIC_DIR).filter((f) => !f.endsWith('.gitkeep'));
const privateFiles = publicFiles.filter((f) => /private|confidential|secret|internal-only/i.test(f));
if (privateFiles.length > 0) {
  blockers.push(`Potentially private file(s) inside public/: ${privateFiles.join(', ')}`);
} else {
  passedChecks.push(`No private/confidential filenames detected in public/ (${publicFiles.length} public asset file(s)).`);
}

/* 6. Editorial mode safety check */
if (/caseStudyEditorialMode:\s*true/.test(siteConfigText)) {
  blockers.push('siteConfig.caseStudyEditorialMode is true — set to false before public deployment.');
} else {
  passedChecks.push('Public mode active (caseStudyEditorialMode: false).');
}

/* 7. Duplicate organization IDs */
const orgText = read('src/data/organizations.ts');
const orgIds = [...orgText.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]);
if (orgIds.length !== new Set(orgIds).size) {
  blockers.push('Duplicate organization IDs in src/data/organizations.ts.');
} else {
  passedChecks.push(`Organization Registry IDs unique: ${orgIds.length} entries.`);
}

/* 8. Report Output */
console.log('\n=== TAITAIN. Content Readiness Report ===\n');
console.log(`Passed Checks (${passedChecks.length}):`);
for (const c of passedChecks) console.log(`  [PASS] ${c}`);

console.log(`\nPublication Blockers (${blockers.length}):`);
if (blockers.length === 0) {
  console.log('  None.');
} else {
  for (const b of blockers) console.log(`  [BLOCKER] ${b}`);
}

console.log(`\nOptional Enhancements (${optionalWarnings.length}):`);
if (optionalWarnings.length === 0) {
  console.log('  None.');
} else {
  for (const w of optionalWarnings) console.log(`  [INFO] ${w}`);
}
console.log(`\nPublic asset files present: ${publicFiles.join(', ') || '(none)'}\n`);
