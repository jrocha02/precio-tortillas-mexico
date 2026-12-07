<script>
	import data from '$lib/data/canales.json';
	import story from '$lib/data/story.json';
	import { t } from '$lib/i18n.svelte.js';
	import { currency, pct0 } from '$lib/format.js';
	import LineChart from '$lib/components/LineChart.svelte';
	import DataTable from '$lib/components/DataTable.svelte';

	const seriesNames = $derived({
		precio_tortilleria: t({ es: 'Tortillería', en: 'Tortillería' }),
		precio_autoservicio: t({ es: 'Supermercado', en: 'Supermarket' })
	});

	const columns = $derived([
		{ id: 'ciudad_canonical', title: t({ es: 'Ciudad', en: 'City' }) },
		{ id: 'estado_canonical', title: t({ es: 'Estado', en: 'State' }) },
		{ id: 'region', title: t({ es: 'Región', en: 'Region' }) },
		{ id: 'precio_tortilleria', title: t({ es: 'Tortillería', en: 'Tortillería' }), fmt: 'currency' },
		{ id: 'precio_autoservicio', title: t({ es: 'Supermercado', en: 'Supermarket' }), fmt: 'currency' },
		{ id: 'gap_absoluto', title: t({ es: 'Diferencia', en: 'Difference' }), fmt: 'currency' },
		{ id: 'gap_relativo', title: t({ es: 'Brecha %', en: 'Gap %' }), fmt: 'pct1', colorscale: true }
	]);
</script>

<svelte:head>
	<title>{t({ es: 'Canales', en: 'Channels' })} · {t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</title>
</svelte:head>

<div class="prose">
	<h1>{t({ es: 'Tortillería vs supermercado', en: 'Tortillería vs supermarket' })}</h1>
	<p class="lead">
		{t({
			es: `En ${story.last_year} el kilo cuesta ${currency(story.tort_last)} en tortillería y ${currency(story.super_last)} en supermercado: ${pct0(story.super_discount)} menos.`,
			en: `In ${story.last_year} a kilo costs ${currency(story.tort_last)} at a tortillería and ${currency(story.super_last)} at the supermarket: ${pct0(story.super_discount)} less.`
		})}
	</p>
	<p class="caveat">
		<strong>{t({ es: 'Ojo con la comparación.', en: 'A note on comparing them.' })}</strong>
		{t({
			es: 'El SNIIM registra en supermercados sobre todo tortilla empacada y en tortillerías tortilla recién hecha. Son productos distintos, así que la diferencia de precio no es solo margen.',
			en: 'SNIIM mostly records packaged tortillas at supermarkets and freshly made tortillas at tortillerías. They are different products, so the price gap is not just margin.'
		})}
	</p>
</div>

<LineChart
	data={data.channel_trend}
	x="mes"
	y={['precio_tortilleria', 'precio_autoservicio']}
	names={seriesNames}
	title={t({ es: 'Precio promedio nacional por canal, MXN por kilo', en: 'National average price by channel, MXN per kilo' })}
	yAxisTitle="MXN / kg"
	yFmt="currency"
/>

<LineChart
	data={data.gap_over_time}
	x="mes"
	y="gap_promedio"
	title={t({ es: '¿Cuánto más cuesta en tortillería?', en: 'How much more does it cost at a tortillería?' })}
	yAxisTitle={t({ es: 'Diferencia relativa', en: 'Relative difference' })}
	yFmt="pct1"
/>
<p class="note">
	{t({
		es: 'Un valor de 100% significa que en tortillería cuesta el doble que en supermercado.',
		en: 'A value of 100% means the tortillería price is double the supermarket price.'
	})}
</p>

<div class="prose">
	<h2>{t({ es: 'La brecha por ciudad', en: 'The gap by city' })}</h2>
	<p>{t({ es: 'Diferencia entre canales en el mes más reciente.', en: 'Difference between channels in the latest month.' })}</p>
</div>
<div class="block">
	<DataTable data={data.current_gap_by_city} {columns} rows={20} search={true} />
</div>

<style>
	.caveat {
		background: var(--masa);
		border-radius: var(--radius-sm);
		padding: 1rem 1.25rem;
	}
	.block {
		margin-top: 1rem;
	}
</style>
