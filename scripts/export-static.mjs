import { mkdir, cp, readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const root = process.cwd();
const destination = resolve(process.argv[2] || '/tmp/ranish-portfolio-source');
if (destination === root || destination.startsWith(root + '/')) throw new Error('Export outside the application checkout.');
await mkdir(join(destination, 'src/assets'), { recursive: true });
await mkdir(join(destination, 'public/documents'), { recursive: true });
await mkdir(join(destination, 'public/images'), { recursive: true });
for (const file of ['src/styles.css', 'src/components/portfolio/portfolio.tsx', 'src/components/portfolio/mechanical-scene.tsx', 'src/components/ui/button.tsx', 'src/lib/utils.ts', 'src/lib/portfolio-config.ts']) {
 await mkdir(resolve(destination, file, '..'), { recursive: true });
 await cp(join(root, file), join(destination, file));
}
for (const name of await readdir(join(root, 'src/assets'))) {
 if (!name.endsWith('.asset.json')) continue;
 const pointer = JSON.parse(await readFile(join(root, 'src/assets', name), 'utf8'));
 const relative = `${pointer.content_type === 'application/pdf' ? 'documents' : 'images'}/${pointer.original_filename}`;
 const response = await fetch(pointer.url.startsWith('https://') ? pointer.url : `http://localhost:8080${pointer.url}`);
 if (!response.ok) throw new Error(`Could not export ${name}: ${response.status}`);
 await writeFile(join(destination, 'public', relative), Buffer.from(await response.arrayBuffer()));
 await writeFile(join(destination, 'src/assets', name), JSON.stringify({ ...pointer, url: `./${relative}` }, null, 2));
}
await cp(join(root, 'scripts/static-entry.tsx'), join(destination, 'src/main.tsx'));
await cp(join(root, 'scripts/static-index.html'), join(destination, 'index.html'));
await cp(join(root, 'public/robots.txt'), join(destination, 'public/robots.txt'));
await cp(join(root, 'README.md'), join(destination, 'README.md'));
await mkdir(join(destination, 'scripts'), { recursive: true });
await cp(join(root, 'scripts/generate-sitemap.mjs'), join(destination, 'scripts/generate-sitemap.mjs'));
await writeFile(join(destination,'vite.config.ts'), `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwind from '@tailwindcss/vite';\nimport { fileURLToPath, URL } from 'node:url';\nexport default defineConfig({ base: './', plugins: [react(), tailwind()], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } } });\n`);
await writeFile(join(destination,'tsconfig.json'), JSON.stringify({compilerOptions:{target:'ES2022',lib:['ES2022','DOM','DOM.Iterable'],jsx:'react-jsx',module:'ESNext',moduleResolution:'Bundler',skipLibCheck:true,strict:true,noEmit:true,resolveJsonModule:true,allowSyntheticDefaultImports:true,paths:{'@/*':['./src/*']}},include:['src']},null,2));
await writeFile(join(destination,'package.json'),JSON.stringify({name:'ranish-umasuthan-portfolio',version:'1.0.0',private:true,type:'module',scripts:{dev:'vite',build:'vite build',preview:'vite preview'},dependencies:{react:'^19.2.0','react-dom':'^19.2.0',three:'^0.187.0','lucide-react':'^0.575.0','@radix-ui/react-slot':'^1.2.4','class-variance-authority':'^0.7.1',clsx:'^2.1.1','tailwind-merge':'^3.5.0','tw-animate-css':'^1.3.4'},devDependencies:{vite:'^8.1.7','@vitejs/plugin-react':'^5.2.0','@tailwindcss/vite':'^4.3.5',tailwindcss:'^4.3.5',typescript:'^5.8.3','@types/react':'^19.2.0','@types/react-dom':'^19.2.0','@types/three':'^0.187.0'}},null,2));
console.log(`Portable source exported to ${destination}`);
