<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { i18n, setLang, t } from '$lib/i18n.svelte.js';

	const links = [
		{ href: '/', label: { es: 'Inicio', en: 'Home' } },
		{ href: '/inflacion/', label: { es: 'Inflación', en: 'Inflation' } },
		{ href: '/ciudades/', label: { es: 'Ciudades', en: 'Cities' } },
		{ href: '/canales/', label: { es: 'Canales', en: 'Channels' } },
		{ href: '/sql/', label: { es: 'Consola SQL', en: 'SQL console' } },
		{ href: '/metodologia/', label: { es: 'Metodología', en: 'Methodology' } }
	];

	const current = $derived(page.url.pathname.slice(base.length) || '/');
</script>

<nav>
	<a class="brand" href="{base}/">
		<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
			<circle cx="20" cy="20" r="18" fill="#F9E2A2" stroke="#2B1D0E" stroke-width="2" />
			<ellipse cx="14" cy="15" rx="3" ry="2" fill="#C98B3A" />
			<ellipse cx="25" cy="24" rx="4" ry="2.5" fill="#C98B3A" />
			<ellipse cx="24" cy="12" rx="2" ry="1.5" fill="#C98B3A" />
			<ellipse cx="13" cy="26" rx="2" ry="1.4" fill="#C98B3A" />
		</svg>
		<span>{t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</span>
	</a>
	<div class="right">
		<div class="links">
			{#each links as l}
				<a
					href="{base}{l.href}"
					aria-current={current === l.href ? 'page' : undefined}>{t(l.label)}</a
				>
			{/each}
		</div>
		<div class="lang" role="group" aria-label={t({ es: 'Idioma', en: 'Language' })}>
			<button type="button" aria-pressed={i18n.lang === 'es'} onclick={() => setLang('es')}>ES</button>
			<button type="button" aria-pressed={i18n.lang === 'en'} onclick={() => setLang('en')}>EN</button>
		</div>
	</div>
</nav>

<style>
	nav {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 1rem 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
		align-items: center;
		justify-content: space-between;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--ink);
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.2rem;
		letter-spacing: -0.01em;
	}
	.brand:hover {
		text-decoration: none;
		color: var(--ink);
	}
	.right {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
		align-items: center;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.1rem;
	}
	.links a {
		color: var(--ink);
		font-weight: 600;
		font-size: 0.95rem;
		padding: 0.35rem 0;
		text-decoration-thickness: 3px;
		text-underline-offset: 6px;
	}
	.links a[aria-current='page'] {
		text-decoration: underline;
	}
	.lang {
		display: flex;
		background: var(--ink);
		border-radius: 999px;
		padding: 4px;
	}
	.lang button {
		min-height: 36px;
		min-width: 44px;
		padding: 0 12px;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: var(--corn);
		font: inherit;
		font-weight: 700;
		font-size: 0.875rem;
		cursor: pointer;
	}
	.lang button[aria-pressed='true'] {
		background: var(--corn);
		color: var(--ink);
	}
</style>
