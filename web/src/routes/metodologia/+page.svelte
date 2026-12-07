<script>
	import { base } from '$app/paths';
	import { t } from '$lib/i18n.svelte.js';

	const RELEASE = 'https://github.com/jrocha02/precio-tortillas-mexico/releases/latest';
</script>

<svelte:head>
	<title>{t({ es: 'Metodología', en: 'Methodology' })} · {t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</title>
</svelte:head>

<div class="prose">
	<h1>{t({ es: 'Metodología', en: 'Methodology' })}</h1>
	<p class="lead">
		{t({
			es: 'De dónde vienen los datos, cómo se procesan y qué saber antes de citar los números.',
			en: 'Where the data comes from, how it is processed, and what to know before citing the numbers.'
		})}
	</p>

	<h2>{t({ es: 'Fuente de los datos', en: 'Data source' })}</h2>
	<p>
		{t({ es: 'Todos los precios vienen del', en: 'All prices come from' })}
		<a href="https://www.economia-sniim.gob.mx/TortillaMesPorDia.asp">SNIIM</a>
		{t({
			es: '(Sistema Nacional de Información e Integración de Mercados) de la Secretaría de Economía, que publica precios de la tortilla por ciudad y por canal de venta desde 2007.',
			en: "(National Market Information and Integration System) of Mexico's Ministry of Economy, which publishes tortilla prices by city and sales channel since 2007."
		})}
	</p>
	<p>
		{t({
			es: 'El SNIIM publica precios tres veces por semana (lunes, miércoles y viernes). Este sitio los descarga automáticamente, los limpia, los modela y los vuelve a publicar en formato abierto.',
			en: 'SNIIM publishes prices three times a week (Monday, Wednesday and Friday). This site downloads them automatically, cleans and models them, and republishes them in an open format.'
		})}
	</p>

	<h2>{t({ es: 'Cómo se actualiza', en: 'How it updates' })}</h2>
	<p>
		{t({
			es: 'Un flujo de GitHub Actions corre martes, jueves y sábado, un día después de cada publicación del SNIIM, y reconstruye este sitio en GitHub Pages.',
			en: 'A GitHub Actions workflow runs on Tuesday, Thursday and Saturday, a day after each SNIIM release, and rebuilds this site on GitHub Pages.'
		})}
	</p>

	<h2>{t({ es: 'Herramientas', en: 'Tools' })}</h2>
	<ul>
		<li><strong>Python 3.13</strong> {t({ es: 'con', en: 'with' })} <code>uv</code>, <code>httpx</code> + <code>pandas</code> {t({ es: 'para el scraper', en: 'for the scraper' })}</li>
		<li><strong>dbt-duckdb</strong> {t({ es: 'para el modelo de datos (esquema en estrella)', en: 'for the data model (star schema)' })}</li>
		<li><strong>DuckDB</strong> {t({ es: 'como motor de consultas, también en tu navegador en la', en: 'as the query engine, also in your browser in the' })} <a href="{base}/sql/">{t({ es: 'consola SQL', en: 'SQL console' })}</a></li>
		<li><strong>GitHub Actions</strong> {t({ es: 'y', en: 'and' })} <strong>GitHub Pages</strong> {t({ es: 'para correr el proceso y hospedar el sitio', en: 'to run the pipeline and host the site' })}</li>
		<li><strong>SvelteKit</strong> {t({ es: '(sitio estático) con', en: '(static site) with' })} <strong>ECharts</strong> {t({ es: 'y', en: 'and' })} <strong>Leaflet + OpenStreetMap</strong></li>
	</ul>

	<h2>{t({ es: 'Modelo de datos', en: 'Data model' })}</h2>
	<ul>
		<li><strong>Staging</strong> (<code>stg_sniim__tortilla_prices</code>): {t({ es: 'datos crudos limpios.', en: 'cleaned raw data.' })}</li>
		<li><strong>{t({ es: 'Dimensiones', en: 'Dimensions' })}</strong> (<code>dim_city</code>): {t({ es: 'catálogo de 56 ciudades con código INEGI y región.', en: 'catalog of 56 cities with INEGI code and region.' })}</li>
		<li><strong>{t({ es: 'Hechos', en: 'Facts' })}</strong> (<code>fct_tortilla_prices_daily</code>): {t({ es: 'un registro por ciudad, canal y fecha.', en: 'one row per city, channel and date.' })}</li>
		<li><strong>Marts</strong> (<code>mart_price_inflation</code>, <code>mart_price_dispersion</code>, <code>mart_channel_gap</code>): {t({ es: 'tablas pre-agregadas.', en: 'pre-aggregated tables.' })}</li>
	</ul>

	<h2>{t({ es: 'Descarga los datos', en: 'Download the data' })}</h2>
	<p>
		{t({ es: 'Cada corrida publica los marts como archivos Parquet en un', en: 'Every run publishes the marts as Parquet files to a' })}
		<a href={RELEASE}>{t({ es: 'release público de GitHub', en: 'public GitHub release' })}</a>.
		{t({
			es: 'Puedes leerlos desde DuckDB, Python, R o cualquier herramienta que lea Parquet por URL.',
			en: 'You can read them from DuckDB, Python, R or any tool that reads Parquet from a URL.'
		})}
	</p>
</div>

<div class="table-wrap">
	<table>
		<thead>
			<tr>
				<th>{t({ es: 'Archivo', en: 'File' })}</th>
				<th>{t({ es: 'Una fila por', en: 'One row per' })}</th>
			</tr>
		</thead>
		<tbody>
			<tr><td><code>fct_tortilla_prices_daily.parquet</code></td><td>{t({ es: 'Ciudad × canal × día', en: 'City × channel × day' })}</td></tr>
			<tr><td><code>dim_city.parquet</code></td><td>{t({ es: 'Ciudad', en: 'City' })}</td></tr>
			<tr><td><code>mart_price_inflation.parquet</code></td><td>{t({ es: 'Ciudad × canal × mes', en: 'City × channel × month' })}</td></tr>
			<tr><td><code>mart_price_dispersion.parquet</code></td><td>{t({ es: 'Canal × mes', en: 'Channel × month' })}</td></tr>
			<tr><td><code>mart_channel_gap.parquet</code></td><td>{t({ es: 'Ciudad × mes', en: 'City × month' })}</td></tr>
		</tbody>
	</table>
</div>

<pre><code>import duckdb
df = duckdb.sql("""
    SELECT *
    FROM 'https://github.com/jrocha02/precio-tortillas-mexico/releases/latest/download/fct_tortilla_prices_daily.parquet'
    WHERE ciudad_canonical = 'Culiacán'
""").df()</code></pre>

<div class="prose">
	<h2>{t({ es: 'Antes de citar los números', en: 'Before you cite the numbers' })}</h2>
	<ul>
		<li>
			<strong>{t({ es: 'Los canales no son directamente comparables.', en: 'The channels are not directly comparable.' })}</strong>
			{t({
				es: 'En supermercados se registra sobre todo tortilla empacada; en tortillerías, tortilla recién hecha.',
				en: 'Supermarkets mostly record packaged tortillas; tortillerías, freshly made ones.'
			})}
		</li>
		<li>
			<strong>{t({ es: 'La cobertura cambia año con año.', en: 'Coverage changes from year to year.' })}</strong>
			{t({ es: 'Cada año hay precios de entre 50 y 56 ciudades.', en: 'Each year has prices for between 50 and 56 cities.' })}
		</li>
		<li>
			<strong>{t({ es: 'El año en curso es parcial.', en: 'The current year is partial.' })}</strong>
			{t({ es: 'Sus promedios usan los datos publicados hasta hoy.', en: 'Its averages use the data published so far.' })}
		</li>
		<li>
			<strong>{t({ es: 'Los promedios nacionales son simples.', en: 'National averages are simple averages.' })}</strong>
			{t({
				es: 'Cada ciudad pesa lo mismo, sin importar su población.',
				en: 'Every city counts the same, regardless of population.'
			})}
		</li>
		<li>
			<strong>{t({ es: 'El SNIIM a veces corrige meses pasados.', en: 'SNIIM sometimes revises past months.' })}</strong>
			{t({ es: 'Este sitio refleja la versión más reciente.', en: 'This site reflects the latest version.' })}
		</li>
		<li>
			<strong>{t({ es: 'Algunas ciudades son zonas metropolitanas (ZM).', en: 'Some cities are metropolitan areas (ZM).' })}</strong>
		</li>
	</ul>

	<h2>{t({ es: 'Código', en: 'Code' })}</h2>
	<p>
		{t({ es: 'Todo el código es público:', en: 'All the code is public:' })}
		<a href="https://github.com/jrocha02/precio-tortillas-mexico">github.com/jrocha02/precio-tortillas-mexico</a>.
	</p>
</div>

<style>
	.table-wrap {
		overflow-x: auto;
		border: 2px solid var(--masa-line);
		border-radius: 20px;
		margin: 1.25rem 0;
	}
	th,
	td {
		padding: 0.65rem 1rem;
		text-align: left;
		border-bottom: 1px solid var(--masa-line);
	}
	th {
		background: var(--masa);
	}
	tbody tr:last-child td {
		border-bottom: none;
	}
</style>
