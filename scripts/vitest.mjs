// Windows : avec un lecteur en minuscule (c:\), Vitest charge certains modules
// deux fois et échoue. On remet la majuscule avant de le charger.
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

const root = process.cwd().replace(/^[a-z]:/, (d) => d.toUpperCase())
process.chdir(root)
await import(pathToFileURL(path.join(root, 'node_modules/vitest/vitest.mjs')).href)
