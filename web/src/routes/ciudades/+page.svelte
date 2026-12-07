<script>
	import data from '$lib/data/ciudades.json';
	import index from '$lib/data/index.json';
	import { t } from '$lib/i18n.svelte.js';
	import Dropdown from '$lib/components/Dropdown.svelte';
	import MultiDropdown from '$lib/components/MultiDropdown.svelte';
	import LineChart from '$lib/components/LineChart.svelte';
	import DataTable from '$lib/components/DataTable.svelte';
	import PriceMap from '$lib/components/PriceMap.svelte';

	const canalOptions = $derived([
		{ value: 'tortillerias', label: t({ es: 'Tortillerías', en: 'Tortillerías' }) },
		{ value: 'autoservicios', label: t({ es: 'Supermercados', en: 'Supermarkets' }) }
	]);
	let canal = $state('tortillerias');
	let cities = $state(['Culiacán', 'Ciudad Juárez', 'Mérida']);

	const trends = $derived(
		data.city_series.filter((d) => d.canal === canal && cities.includes(d.ciudad_canonical))
	);
	const ranking = $derived(data.ranking.filter((d) => d.canal === canal));

	const columns = $derived([
		{ id: 'ciudad_canonical', title: t({ es: 'Ciudad', en: 'City' }) },
		{ id: 'estado_canonical', title: t({ es: 'Estado', en: 'State' }) },
		{ id: 'region', title: t({ es: 'Región', en: 'Region' }) },
		{ id: 'precio_mensual', title: t({ es: 'Precio (MXN/kg)', en: 'Price (MXN/kg)' }), fmt: 'currency' },
		{ id: 'inflacion_yoy', title: t({ es: 'Cambio anual', en: 'Yearly change' }), fmt: 'pct1' }
	]);
</script>

<svelte:head>
	<title>{t({ es: 'Ciudades', en: 'Cities' })} · {t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</title>
</svelte:head>

<div class="prose">
	<h1>{t({ es: 'Comparar ciudades', en: 'Compare cities' })}</h1>
	<p class="lead">
		{t({
			es: 'Elige varias ciudades para comparar cómo cambió su precio mes con mes.',
			en: 'Pick a few cities to compare how their price changed month by month.'
		})}
	</p>
</div>

<div class="controls">
	<MultiDropdown title={t({ es: 'Ciudades', en: 'Cities' })} options={data.cities_list} bind:selected={cities} />
	<Dropdown title={t({ es: 'Canal', en: 'Channel' })} options={canalOptions} bind:value={canal} />
</div>

<LineChart
	data={trends}
	x="mes"
	y="precio_mensual"
	series="ciudad_canonical"
	title={t({ es: 'Precio mensual por ciudad, MXN por kilo', en: 'Monthly price by city, MXN per kilo' })}
	yAxisTitle="MXN / kg"
	yFmt="currency"
/>

<div class="prose">
	<h2>{t({ es: 'Mapa de precios', en: 'Price map' })}</h2>
</div>
<div class="block">
	<PriceMap
		points={index.city_points}
		title={t({ es: 'Precio en tortillería, mes más reciente', en: 'Tortillería price, latest month' })}
	/>
</div>

<div class="prose">
	<h2>{t({ es: 'Ranking del mes más reciente', en: 'Latest month ranking' })}</h2>
</div>
<div class="block">
	<DataTable data={ranking} {columns} rows={15} search={true} />
</div>

<style>
	.controls {
		display: flex;
		gap: 1.5rem;
		flex-wrap: wrap;
		margin: 1.75rem 0 0.5rem;
		align-items: flex-start;
	}
	.block {
		margin-top: 1rem;
	}
</style>
