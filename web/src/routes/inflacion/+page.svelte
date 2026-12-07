<script>
	import data from '$lib/data/inflacion.json';
	import story from '$lib/data/story.json';
	import { t } from '$lib/i18n.svelte.js';
	import { pct0 } from '$lib/format.js';
	import Dropdown from '$lib/components/Dropdown.svelte';
	import LineChart from '$lib/components/LineChart.svelte';
	import DataTable from '$lib/components/DataTable.svelte';

	const canalOptions = $derived([
		{ value: 'tortillerias', label: t({ es: 'Tortillerías', en: 'Tortillerías' }) },
		{ value: 'autoservicios', label: t({ es: 'Supermercados', en: 'Supermarkets' }) }
	]);
	let canal = $state('tortillerias');

	const yoy = $derived(data.yoy.filter((d) => d.canal === canal));
	const top10 = $derived(data.top_inflation.filter((d) => d.canal === canal).slice(0, 10));

	const columns = $derived([
		{ id: 'ciudad_canonical', title: t({ es: 'Ciudad', en: 'City' }) },
		{ id: 'estado_canonical', title: t({ es: 'Estado', en: 'State' }) },
		{ id: 'mes', title: t({ es: 'Mes', en: 'Month' }), fmt: 'monthYear' },
		{ id: 'precio_mensual', title: t({ es: 'Precio', en: 'Price' }), fmt: 'currency' },
		{ id: 'inflacion_yoy', title: t({ es: 'Cambio anual', en: 'Yearly change' }), fmt: 'pct1', colorscale: true }
	]);
</script>

<svelte:head>
	<title>{t({ es: 'Inflación', en: 'Inflation' })} · {t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</title>
</svelte:head>

<div class="prose">
	<h1>{t({ es: 'Inflación de la tortilla', en: 'Tortilla inflation' })}</h1>
	<p class="lead">
		{t({
			es: `Desde ${story.first_year}, el precio en tortillería subió ${pct0(story.change_since_first)}. Aquí puedes ver cuánto cambió cada mes respecto al mismo mes del año anterior.`,
			en: `Since ${story.first_year}, the tortillería price has risen ${pct0(story.change_since_first)}. Here you can see how much it changed each month compared with the same month a year earlier.`
		})}
	</p>
</div>

<div class="controls">
	<Dropdown title={t({ es: 'Canal', en: 'Channel' })} options={canalOptions} bind:value={canal} />
</div>

<LineChart
	data={yoy}
	x="mes"
	y="inflacion_yoy_nacional"
	title={t({ es: 'Cambio anual del precio, promedio nacional', en: 'Yearly price change, national average' })}
	yAxisTitle={t({ es: 'Cambio anual', en: 'Yearly change' })}
	yFmt="pct1"
/>
<p class="note">
	{t({
		es: 'Cada punto compara el precio de ese mes con el de doce meses antes (promedio móvil de tres meses).',
		en: 'Each point compares that month’s price with the price twelve months earlier (three-month moving average).'
	})}
</p>

<div class="prose">
	<h2>{t({ es: 'Los mayores aumentos por ciudad', en: 'The biggest increases by city' })}</h2>
	<p>
		{t({
			es: 'El mes con el mayor cambio anual de cada ciudad. Estas son las diez más altas.',
			en: 'Each city’s month with the largest yearly change. These are the top ten.'
		})}
	</p>
</div>
<div class="block">
	<DataTable data={top10} {columns} rows={10} />
</div>

<style>
	.controls {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		margin: 1.75rem 0 0.5rem;
	}
	.block {
		margin-top: 1rem;
	}
</style>
