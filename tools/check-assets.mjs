import {readFileSync} from 'node:fs';
import {fileContentHash} from './lib/file-integrity.mjs';
const assets=JSON.parse(readFileSync('tools/baselines/assets.json','utf8'));
for(const asset of assets){const bytes=readFileSync(asset.path);if((asset.bytes!==undefined&&bytes.length!==asset.bytes)||fileContentHash(asset.path,bytes)!==asset.sha256)throw Error('Recurso de estudio modificado: '+asset.path);}
console.log('Recursos de estudio conservados: '+assets.length+' PDF, imágenes, fuentes, licencias y archivos de la aplicación.');
