<script>
	import { currency } from '$lib/format.js';

	/**
	 * Horizontal bars for the most and least expensive cities.
	 * @property {{ciudad:string, estado:string, precio:number}[]} top
	 * @property {{ciudad:string, estado:string, precio:number}[]} bottom
	 */
	let { top = [], bottom = [], label = '', topLabel = '', bottomLabel = '' } = $props();

	const max = $derived(Math.max(...top.map((c) => c.precio)));
</script>

{#snippet group(title, cities, color)}
	<p class="group">{title}</p>
	{#each cities as c}
		<div class="row">
			<span class="name">{c.ciudad} <span class="state">{c.estado}</span></span>
			<span class="track"><span class="fill" style="width: {(c.precio / max) * 100}%; background: {color}"></span></span>
			<span class="price">{currency(c.precio)}</span>
		</div>
	{/each}
{/snippet}

<div class="card">
	<p class="chart-label">{label}</p>
	{@render group(topLabel, top, 'var(--fire)')}
	{@render group(bottomLabel, bottom, 'var(--blue)')}
</div>

<style>
	.chart-label {
		font-size: 0.9rem !important;
		font-weight: 600;
		color: var(--muted) !important;
	}
	.group {
		font-size: 0.8rem !important;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--ink) !important;
		margin: 1rem 0 0.4rem;
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 13rem) minmax(0, 1fr) 4.2rem;
		gap: 0.75rem;
		align-items: center;
		padding: 0.25rem 0;
		font-size: 0.95rem;
	}
	.name {
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.state {
		font-weight: 400;
		color: var(--muted);
		font-size: 0.85rem;
	}
	.track {
		height: 16px;
		background: var(--masa);
		border-radius: 8px;
		overflow: hidden;
	}
	.fill {
		display: block;
		height: 100%;
		border-radius: 8px;
	}
	.price {
		font-family: var(--font-mono);
		text-align: right;
	}
	@media (max-width: 560px) {
		.row {
			grid-template-columns: minmax(0, 1fr) 4.2rem;
		}
		.track {
			grid-column: 1 / -1;
			order: 3;
		}
	}
</style>
