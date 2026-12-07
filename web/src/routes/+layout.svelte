<script>
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/dm-sans';
	import '@fontsource/dm-mono/400.css';
	import '@fontsource/dm-mono/500.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { initLang, t } from '$lib/i18n.svelte.js';
	import Nav from '$lib/components/Nav.svelte';
	import LastUpdatedCard from '$lib/components/LastUpdatedCard.svelte';

	let { children } = $props();

	onMount(initLang);

	const isHome = $derived((page.url.pathname.slice(base.length) || '/') === '/');
</script>

<header class:home={isHome}>
	<Nav />
</header>

{#if isHome}
	{@render children()}
{:else}
	<main class="page">
		<LastUpdatedCard />
		{@render children()}
	</main>
{/if}

<footer>
	<div class="foot">
		<span>
			{t({ es: 'Datos', en: 'Data' })}:
			<a href="https://www.economia-sniim.gob.mx/TortillaMesPorDia.asp">SNIIM</a>,
			{t({ es: 'Secretaría de Economía', en: "Mexico's Ministry of Economy" })}.
			{t({ es: 'Precios en MXN por kilo.', en: 'Prices in MXN per kilo.' })}
		</span>
		<span>
			<a href="https://github.com/jrocha02/precio-tortillas-mexico">GitHub</a> ·
			<a href="{base}/dbt-docs/index.html">dbt docs</a> ·
			<a href="https://github.com/jrocha02/precio-tortillas-mexico/releases/latest">Parquet</a>
		</span>
	</div>
</footer>

<style>
	header {
		background: var(--surface);
		border-bottom: 2px solid var(--masa-line);
	}
	header.home {
		background: var(--corn);
		border-bottom: 0;
	}
	footer {
		background: var(--masa);
		margin-top: 2rem;
	}
	.foot {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 1.75rem 1.5rem;
		font-size: 0.9rem;
		color: var(--muted);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
	}
</style>
