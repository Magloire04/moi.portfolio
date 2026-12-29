// Termine l'export statique de Next.js. Lancé par `postbuild`, après chaque `npm run build`.
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SEGMENT_PREFIX = '__next.';

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(entryPath) : [entryPath];
  });
}

/**
 * Sous Windows, Next.js range les fichiers de préchargement dans des dossiers
 * (`__next.en/about/__PAGE__.txt`) alors que le navigateur demande des noms à points
 * (`__next.en.about.__PAGE__.txt`), d'où des 404. Sans effet sur un export déjà correct.
 * Renvoie le nombre de fichiers renommés.
 */
export function flattenSegmentFiles(directory) {
  let renamed = 0;

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const entryPath = path.join(directory, entry.name);

    if (!entry.name.startsWith(SEGMENT_PREFIX)) {
      renamed += flattenSegmentFiles(entryPath);
      continue;
    }

    for (const file of listFiles(entryPath)) {
      renameSync(file, path.join(directory, path.relative(directory, file).split(path.sep).join('.')));
      renamed += 1;
    }
    rmSync(entryPath, { recursive: true });
  }

  return renamed;
}

/** Le nom de ces fichiers change avec leur contenu : le navigateur peut les garder un an. */
export function writeStaticCacheRules(outDirectory) {
  writeFileSync(
    path.join(outDirectory, '_next', 'static', '.htaccess'),
    [
      '<IfModule mod_headers.c>',
      '  Header set Cache-Control "public, max-age=31536000, immutable"',
      '</IfModule>',
      '',
    ].join('\n'),
  );
}

/** Empreintes des scripts en ligne exécutés par la page. Le JSON-LD n'est que des données. */
function inlineScriptHashes(html) {
  return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attributes]) => !/\ssrc=|application\/ld\+json/.test(attributes))
    .map(([, , script]) => `'sha256-${createHash('sha256').update(script).digest('base64')}'`);
}

function buildPolicy(html) {
  return [
    "default-src 'self'",
    ['script-src', "'self'", ...inlineScriptHashes(html)].join(' '),
    // React et next/image posent des attributs style dans le HTML.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join('; ');
}

/**
 * Next.js écrit dans chaque page des scripts en ligne différents : chaque dossier reçoit donc
 * sa propre politique, avec les empreintes de sa page. La règle vise `index.html` pour que
 * l'API et l'administration, sous `/api`, n'en héritent pas.
 *
 * Mode rapport : rien n'est bloqué, les écarts s'affichent dans la console du navigateur.
 * Renvoie le nombre de pages couvertes.
 */
export function writeContentSecurityPolicies(outDirectory) {
  const pages = listFiles(outDirectory).filter((file) => path.basename(file) === 'index.html');

  for (const page of pages) {
    appendFileSync(
      path.join(path.dirname(page), '.htaccess'),
      [
        '',
        '<IfModule mod_headers.c>',
        '  <Files "index.html">',
        `    Header always set Content-Security-Policy-Report-Only "${buildPolicy(readFileSync(page, 'utf8'))}"`,
        '  </Files>',
        '</IfModule>',
        '',
      ].join('\n'),
    );
  }

  return pages.length;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDirectory = path.resolve('out');
  if (!existsSync(outDirectory)) throw new Error(`Export introuvable : ${outDirectory}`);

  console.log(`Fichiers de préchargement renommés : ${flattenSegmentFiles(outDirectory)}`);
  writeStaticCacheRules(outDirectory);
  console.log(`Pages avec une politique de sécurité : ${writeContentSecurityPolicies(outDirectory)}`);
}
