// Termine l'export statique de Next.js. Lancé par `postbuild`, après chaque `npm run build`.
import { existsSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDirectory = path.resolve('out');
  if (!existsSync(outDirectory)) throw new Error(`Export introuvable : ${outDirectory}`);

  console.log(`Fichiers de préchargement renommés : ${flattenSegmentFiles(outDirectory)}`);
  writeStaticCacheRules(outDirectory);
}
