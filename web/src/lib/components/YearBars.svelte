<script>
	import { pct1 } from '$lib/format.js';

	/**
	 * Column per year of the yearly price change; highlighted years in blue.
	 * @property {{anio:number, cambio:number}[]} data
	 * @property {number[]} highlight
	 */
	let { data = [], highlight = [], label = '' } = $props();

	const max = $derived(Math.max(...data.map((d) => d.cambio)));
</script>

<div class="card">
	<p class="chart-label">{label}</p>
	<ul class="bars" aria-label={label}>
		{#each data as d}
			{@const hot = highlight.includes(d.anio)}
			<li>
				<span class="v" class:hot>{pct1(d.cambio)}</span>
				<span class="bar" class:hot style="height: {Math.max((d.cambio / max) * 140, 2)}px"></span>
				<span class="y">'{String(d.anio).slice(2)}</span>
			</li>
		{/each}
	</ul>
</div>

<style>
	.chart-label {
		font-size: 0.9rem !important;
		font-weight: 600;
		color: var(--muted) !important;
		margin-bottom: 0.75rem;
	}
	.bars {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		align-items: flex-end;
		gap: 8px;
		height: 200px;
	}
	li {
		flex: 1;
		margin: 0;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
		gap: 6px;
		min-width: 0;
	}
	.bar {
		width: 100%;
		border-radius: 8px 8px 0 0;
		background: #e3d5b5;
	}
	.bar.hot {
		background: var(--blue);
	}
	.v {
		font-family: var(--font-mono);
		font-size: 11px;
		color: transparent;
		white-space: nowrap;
	}
	.v.hot,
	li:hover .v {
		color: var(--ink);
		font-weight: 500;
	}
	.y {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--muted);
	}
</style>
