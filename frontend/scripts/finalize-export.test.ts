// @vitest-environment node
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { flattenSegmentFiles, writeStaticCacheRules } from './finalize-export.mjs';

let outDirectory: string;

beforeEach(() => {
  outDirectory = mkdtempSync(path.join(tmpdir(), 'export-'));
});

afterEach(() => {
  rmSync(outDirectory, { recursive: true, force: true });
});

function write(relativePath: string, content: string) {
  const file = path.join(outDirectory, relativePath);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, content);
}

describe('flattenSegmentFiles', () => {
  it('renames nested prefetch files to the dotted names the browser requests', () => {
    write('projets/cypass/__next.!KGZyKQ/projets/$d$slug/__PAGE__.txt', 'segment');

    expect(flattenSegmentFiles(outDirectory)).toBe(1);

    const page = path.join(outDirectory, 'projets/cypass');
    expect(readFileSync(path.join(page, '__next.!KGZyKQ.projets.$d$slug.__PAGE__.txt'), 'utf8')).toBe('segment');
    expect(existsSync(path.join(page, '__next.!KGZyKQ'))).toBe(false);
  });

  it('leaves an already flat export untouched', () => {
    write('contact/__next._tree.txt', 'tree');
    write('contact/index.html', 'page');

    expect(flattenSegmentFiles(outDirectory)).toBe(0);
    expect(readFileSync(path.join(outDirectory, 'contact/__next._tree.txt'), 'utf8')).toBe('tree');
    expect(existsSync(path.join(outDirectory, 'contact/index.html'))).toBe(true);
  });
});

describe('writeStaticCacheRules', () => {
  it('puts a long cache on the versioned files only', () => {
    write('_next/static/chunks/a.js', '');

    writeStaticCacheRules(outDirectory);

    expect(readFileSync(path.join(outDirectory, '_next/static/.htaccess'), 'utf8')).toContain('immutable');
    expect(existsSync(path.join(outDirectory, '.htaccess'))).toBe(false);
  });
});
