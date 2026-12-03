import { mkdir, writeFile } from 'node:fs/promises';

const release = 'v0.0.2';
const packages = [
  'contracts', 'guest', 'manifest', 'policy', 'schema',
  'sdk', 'ui', 'ui-protocol', 'workflows'
];
const target = new URL('../.platform/packs/', import.meta.url);
await mkdir(target, { recursive: true });

for (const name of packages) {
  const file = `meitheal-${name}-0.0.0.tgz`;
  const url = `https://github.com/William-McGonagle/meitheal/releases/download/${release}/${file}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Download failed for ${file}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length === 0) throw new Error(`Empty release asset: ${file}`);
  await writeFile(new URL(file, target), bytes);
  console.log(`Downloaded ${file}`);
}
