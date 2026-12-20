// Desktop entry for the shared Tailwind CSS v4 demo (`npm run dev:tailwind:gpuix`).
import { fileURLToPath } from 'node:url';
import { render_hot } from 'gpuix-svelte';
import { root_style, tailwind } from 'gpuix-svelte/tailwind';

const sheet = await tailwind(fileURLToPath(new URL('./src/tailwind.css', import.meta.url)), {
	sources: [fileURLToPath(new URL('./src/lib/tailwind', import.meta.url))]
});
if (sheet.dropped.length > 0) console.warn(`[tailwind] no GPUI equivalent: ${sheet.dropped.join(' ')}`);

render_hot(new URL('./src/lib/tailwind/TailwindBoard.svelte', import.meta.url), {
	title: 'gpuix-svelte + SvelteKit — Tailwind',
	width: 960,
	height: 640,
	rootStyle: root_style(sheet)
});
