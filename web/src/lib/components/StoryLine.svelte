<script>
	import { currency } from '$lib/format.js';

	/**
	 * Small SVG line of one yearly series, with an area fill and a label on the
	 * last point.
	 * @property {{anio:number, precio:number}[]} points
	 */
	let { points = [], label = '', endNote = '' } = $props();

	const W = 920;
	const H = 250;
	const left = 44;
	const right = 900;
	const top = 20;
	const bottom = 220;

	const yMax = $derived(Math.ceil(Math.max(...points.map((p) => p.precio)) / 10) * 10);
	const ticks = $derived([0, yMax / 2, yMax]);
	const x = (i) => left + (i * (right - left)) / Math.max(points.length - 1, 1);
	const y = (v) => bottom - (v / yMax) * (bottom - top);
	const line = $derived(points.map((p, i) => `${x(i).toFixed(1)},${y(p.precio).toFixed(1)}`).join(' '));
	const area = $derived(`${left},${bottom} ${line} ${right},${bottom}`);
	const last = $derived(points[points.length - 1]);
</script>

<div class="card chart">
	<p class="chart-label">{label}</p>
	<svg viewBox="0 0 {W} {H}" role="img" aria-label={label}>
		<g stroke="var(--masa-line)" stroke-width="1.5">
			{#each ticks as tk}
				<line x1={left} y1={y(tk)} x2={right} y2={y(tk)} />
			{/each}
		</g>
		<g class="axis">
			{#each ticks as tk}
				<text x="0" y={y(tk) + 4}>${tk}</text>
			{/each}
			<text x={left - 12} y={H - 4}>{points[0]?.anio}</text>
			<text x={right} y={H - 4} text-anchor="end">{last?.anio}</text>
		</g>
		<polygon points={area} fill="#D3DCEB" />
		<polyline
			points={line}
			fill="none"
			stroke="var(--blue)"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		{#if last}
			<circle cx={right} cy={y(last.precio)} r="7" fill="var(--blue)" />
			<text class="end" x={right - 14} y={y(last.precio) - 14} text-anchor="end">
				{currency(last.precio)}{endNote ? ` · ${endNote}` : ''}
			</text>
		{/if}
	</svg>
</div>

<style>
	.chart-label {
		font-size: 0.9rem !important;
		font-weight: 600;
		color: var(--muted) !important;
		margin-bottom: 0.5rem;
	}
	svg {
		width: 100%;
		height: auto;
		display: block;
	}
	.axis text {
		font-family: var(--font-mono);
		font-size: 13px;
		fill: var(--muted);
	}
	.end {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 22px;
		fill: var(--ink);
	}
</style>
