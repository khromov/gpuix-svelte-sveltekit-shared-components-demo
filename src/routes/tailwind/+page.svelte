<script lang="ts">
	import '../../tailwind.css';
	import TailwindBoard from '#lib/tailwind/TailwindBoard.svelte';
</script>

<svelte:head>
	<title>Tailwind CSS v4 — gpuix-svelte + SvelteKit</title>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<div class="flex-1">
		<TailwindBoard />
	</div>
	<footer class="flex items-center justify-center gap-3 border-t px-6 py-4 text-xs text-zinc-500">
		<a class="underline" href="/">Back to the shared components showcase</a>
		<span>·</span>
		<span>Open natively with <code>npm run dev:tailwind:gpuix</code></span>
	</footer>
</div>
