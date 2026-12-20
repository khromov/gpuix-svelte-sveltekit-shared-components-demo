// GPUI headless test for the shared Tailwind CSS v4 board (`npm run test:tailwind`).
import { fileURLToPath } from 'node:url';
import { tailwind } from 'gpuix-svelte/tailwind';
import { check, click_text, find_text, finish, mount_headless } from 'gpuix-svelte/test';
import TailwindBoard from './src/lib/tailwind/TailwindBoard.svelte';

const sheet = await tailwind(fileURLToPath(new URL('./src/tailwind.css', import.meta.url)), {
	sources: [fileURLToPath(new URL('./src/lib/tailwind', import.meta.url))]
});
check('TailwindBoard compiles with zero dropped utilities', sheet.dropped, []);

mount_headless(TailwindBoard, { width: 960, height: 520 });
check('the badge says GPUI', find_text('GPUI') !== null);

click_text('New task');
check('adding a task selects it in the inspector', find_text('Audit utility batch #5') !== null);

click_text('Mark done');
check('marking done updates status text', find_text('Completed and verified') !== null);

click_text('Dark mode');
check(
	'dark mode toggles the button and surface label',
	[find_text('Light mode') !== null, find_text('Dark') !== null],
	[true, true]
);

finish('tailwind-board', 5);
