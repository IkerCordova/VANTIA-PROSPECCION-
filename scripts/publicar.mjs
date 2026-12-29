/**
 * Construye la app y la copia a ventas/, la carpeta que publica GitHub Pages.
 *
 *   npm run publicar
 *
 * BASE_PATH cambia la ruta (por defecto /VANTIA-PROSPECCION-/ventas).
 * Para un dominio propio: BASE_PATH= npm run build y subir la carpeta out/.
 */
import { execSync } from 'node:child_process';
import { cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const destino = path.resolve(raiz, 'ventas');
const BASE_PATH = process.env.BASE_PATH ?? '/VANTIA-PROSPECCION-/ventas';

execSync('npx next build', { cwd: raiz, stdio: 'inherit', env: { ...process.env, BASE_PATH } });
await rm(destino, { recursive: true, force: true });
await cp(path.join(raiz, 'out'), destino, { recursive: true });
console.log(`\nListo: ventas (ruta base "${BASE_PATH}")`);
