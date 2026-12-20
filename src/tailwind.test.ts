import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, expect, test } from 'vitest';
import TailwindBoard from '#lib/tailwind/TailwindBoard.svelte';

let app: ReturnType<typeof mount>;

beforeEach(() => {
	app = mount(TailwindBoard, { target: document.body });
	flushSync();
});

afterEach(() => {
	unmount(app);
	document.body.innerHTML = '';
});

function button(label: string) {
	const found = [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === label);
	if (!found) throw new Error(`missing button: ${label}`);
	return found;
}

test('renders DOM badge and handles task and theme interactions', () => {
	expect(document.body.textContent).toContain('DOM');
	expect(document.body.textContent).toContain('Release Board');

	button('New task').click();
	flushSync();
	expect(document.body.textContent).toContain('Audit utility batch #5');

	button('Mark done').click();
	flushSync();
	expect(document.body.textContent).toContain('Completed and verified');

	button('Done').click();
	flushSync();
	expect(document.body.textContent).toContain('Audit utility batch #5');

	button('Dark mode').click();
	flushSync();
	expect(button('Light mode')).toBeTruthy();
	expect(document.querySelector('.dark')).toBeTruthy();
});
