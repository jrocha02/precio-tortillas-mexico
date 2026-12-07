<script>
	import { onMount } from 'svelte';
	import 'leaflet/dist/leaflet.css';
	import { currency, colorScale } from '$lib/format.js';
	import { t } from '$lib/i18n.svelte.js';

	/** @property {{ciudad_canonical:string,estado_canonical:string,lat:number,lng:number,precio:number}[]} points */
	let { points = [], title = '' } = $props();

	let el;

	onMount(async () => {
		const L = (await import('leaflet')).default;

		const map = L.map(el, { scrollWheelZoom: false, attributionControl: true }).setView(
			[23.6, -102.5],
			5
		);

		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 18,
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
		}).addTo(map);

		const prices = points.map((p) => p.precio).filter((v) => v != null);
		const min = Math.min(...prices);
		const max = Math.max(...prices);
		const t = (v) => (max > min ? (v - min) / (max - min) : 0.5);

		for (const p of points) {
			L.circleMarker([p.lat, p.lng], {
				radius: 7,
				color: '#ffffff',
				weight: 1.5,
				fillColor: colorScale(t(p.precio)),
				fillOpacity: 0.9
			})
				.bindTooltip(
					`<strong>${p.ciudad_canonical}</strong>, ${p.estado_canonical}<br>${currency(p.precio)} / kg`,
					{ direction: 'top' }
				)
				.addTo(map);
		}

		const ro = new ResizeObserver(() => map.invalidateSize());
		ro.observe(el);
		return () => {
			ro.disconnect();
			map.remove();
		};
	});
</script>

{#if title}
	<h3 class="chart-title">{title}</h3>
{/if}
<div class="map" bind:this={el}></div>
<p class="legend">
	{t({
		es: 'Color más oscuro = precio más alto (tortillerías, mes más reciente).',
		en: 'Darker = more expensive (tortillerías, latest month).'
	})}
</p>

<style>
	.chart-title {
		font-family: var(--font-body);
		font-size: 0.95rem;
		font-weight: 600;
		letter-spacing: 0;
		color: var(--muted);
		margin: 0 0 0.5rem;
	}
	.map {
		width: 100%;
		height: 480px;
		border-radius: var(--radius);
		border: 2px solid var(--masa-line);
		z-index: 0;
	}
	.map :global(.leaflet-tile-pane) {
		filter: sepia(0.12) saturate(1.05);
	}
	.legend {
		font-size: 0.85rem;
		color: var(--muted);
		margin: 0.6rem 0 0;
	}
</style>
