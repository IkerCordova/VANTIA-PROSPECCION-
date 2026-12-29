/**
 * Construye la app y la copia a docs/, la carpeta que publica GitHub Pages.
 *
 *   npm run publicar
 *
 * BASE_PATH cambia la ruta (por defecto /VANTIA-PROSPECCION-).
 * Para un dominio propio: BASE_PATH= npm run build y subir la carpeta out/.
 */
import { execSync } from 'node:child_process';
import { cp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = path.resolve(raiz, 'docs');
const BASE_PATH = process.env.BASE_PATH ?? '/VANTIA-PROSPECCION-';

execSync('npx next build', { cwd: raiz, stdio: 'inherit', env: { ...process.env, BASE_PATH } });
await rm(docs, { recursive: true, force: true });
await cp(path.join(raiz, 'out'), docs, { recursive: true });
await writeFile(path.join(docs, '.nojekyll'), '');
console.log(`\nListo: docs (ruta base "${BASE_PATH}")`);
