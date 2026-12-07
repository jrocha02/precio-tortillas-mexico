<script>
	import { base } from '$app/paths';
	import { t } from '$lib/i18n.svelte.js';

	const MAX_ROWS = 1000;

	const descriptions = {
		mart_price_inflation: { es: 'Precio mensual e inflación por ciudad y canal', en: 'Monthly price and inflation by city and channel' },
		fct_tortilla_prices_daily: { es: 'Cada precio diario publicado por el SNIIM', en: 'Every daily price published by SNIIM' },
		mart_channel_gap: { es: 'Tortillería vs supermercado, por ciudad y mes', en: 'Tortillería vs supermarket, by city and month' },
		mart_price_dispersion: { es: 'Qué tan distintos son los precios entre ciudades', en: 'How much prices vary between cities' },
		dim_city: { es: 'Ciudades, estados y regiones', en: 'Cities, states and regions' }
	};

	const examples = [
		{
			label: { es: 'Ciudades más caras', en: 'Most expensive cities' },
			sql: `SELECT ciudad_canonical, estado_canonical, round(precio_mensual, 2) AS precio
FROM mart_price_inflation
WHERE canal = 'tortillerias'
  AND mes = (SELECT max(mes) FROM mart_price_inflation)
ORDER BY precio DESC
LIMIT 10;`
		},
		{
			label: { es: 'Culiacán año por año', en: 'Culiacán year by year' },
			sql: `SELECT anio, round(avg(precio_kg), 2) AS precio
FROM fct_tortilla_prices_daily
WHERE ciudad_canonical = 'Culiacán' AND canal = 'tortillerias'
GROUP BY anio
ORDER BY anio;`
		},
		{
			label: { es: 'Tortillería vs súper', en: 'Tortillería vs supermarket' },
			sql: `SELECT anio, canal, round(avg(precio_kg), 2) AS precio
FROM fct_tortilla_prices_daily
WHERE anio IN (SELECT min(anio) FROM fct_tortilla_prices_daily
               UNION SELECT max(anio) FROM fct_tortilla_prices_daily)
GROUP BY ALL
ORDER BY anio, canal;`
		}
	];

	let status = $state('idle'); // idle | loading | ready | error
	let loadError = $state('');
	let conn;
	let tableToRows;
	let toCsv;

	let schema = $state([]);
	let sql = $state(examples[0].sql);
	let running = $state(false);
	let result = $state(null); // { columns, rows, total, ms }
	let queryError = $state('');
	let csvSource = null;

	async function start() {
		status = 'loading';
		try {
			const mod = await import('$lib/duckdb.js');
			tableToRows = mod.tableToRows;
			toCsv = mod.toCsv;
			({ conn } = await mod.openDatabase(`${base}/data`));
			const cols = mod.tableToRows(
				await conn.query(
					`SELECT table_name, column_name, data_type FROM information_schema.columns
					 ORDER BY table_name, ordinal_position`
				)
			);
			const byTable = new Map();
			for (const [table, column, type] of cols.rows) {
				if (!byTable.has(table)) byTable.set(table, []);
				byTable.get(table).push({ column, type });
			}
			schema = mod.TABLES.map((name) => ({ name, columns: byTable.get(name) || [] }));
			status = 'ready';
			run();
		} catch (e) {
			loadError = e?.message || String(e);
			status = 'error';
		}
	}

	async function run() {
		if (status !== 'ready' || running || !sql.trim()) return;
		running = true;
		queryError = '';
		const t0 = performance.now();
		try {
			const table = await conn.query(sql);
			const ms = Math.round(performance.now() - t0);
			csvSource = table;
			result = { ...tableToRows(table, MAX_ROWS), ms };
		} catch (e) {
			result = null;
			csvSource = null;
			queryError = e?.message || String(e);
		} finally {
			running = false;
		}
	}

	function pick(ex) {
		sql = ex.sql;
		run();
	}

	function onKeydown(e) {
		if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
			e.preventDefault();
			run();
		}
	}

	function downloadCsv() {
		if (!csvSource) return;
		const all = tableToRows(csvSource);
		const blob = new Blob([toCsv(all.columns, all.rows)], { type: 'text/csv;charset=utf-8' });
		const a = document.createElement('a');
		a.href = URL.createObjectURL(blob);
		a.download = 'tortilla.csv';
		a.click();
		URL.revokeObjectURL(a.href);
	}
</script>

<svelte:head>
	<title>{t({ es: 'Consola SQL', en: 'SQL console' })} · {t({ es: 'Precio de la Tortilla', en: 'Tortilla Price Tracker' })}</title>
</svelte:head>

<div class="head">
	<div>
		<h1>{t({ es: 'Consola SQL', en: 'SQL console' })}</h1>
		<p class="lead">
			{t({
				es: 'DuckDB corre dentro de tu navegador. Tus consultas no salen de tu computadora y solo pueden leer las tablas de este proyecto.',
				en: "DuckDB runs inside your browser. Your queries never leave your computer and can only read this project's tables."
			})}
		</p>
	</div>
	{#if status === 'ready'}
		<span class="ready">● {t({ es: 'DuckDB listo', en: 'DuckDB ready' })}</span>
	{/if}
</div>

{#if status === 'idle' || status === 'loading' || status === 'error'}
	<div class="start card">
		<p>
			{t({
				es: 'La consola descarga DuckDB (unos 35 MB) y los datos (unos 7 MB) la primera vez que la abres.',
				en: 'The console downloads DuckDB (about 35 MB) and the data (about 7 MB) the first time you open it.'
			})}
		</p>
		<button class="btn btn-ink" type="button" onclick={start} disabled={status === 'loading'}>
			{status === 'loading'
				? t({ es: 'Cargando…', en: 'Loading…' })
				: t({ es: 'Iniciar la consola', en: 'Start the console' })}
		</button>
		{#if status === 'error'}
			<p class="error" role="alert">{t({ es: 'No se pudo iniciar DuckDB:', en: 'DuckDB failed to start:' })} {loadError}</p>
		{/if}
	</div>
{/if}

<div class="layout">
	<aside class="tables">
		<h2 class="aside-title">{t({ es: 'Tablas', en: 'Tables' })}</h2>
		{#each Object.entries(descriptions) as [name, desc]}
			{@const cols = schema.find((s) => s.name === name)?.columns}
			<details class="table">
				<summary>
					<code>{name}</code>
					<span>{t(desc)}</span>
				</summary>
				{#if cols}
					<ul>
						{#each cols as c}
							<li><code>{c.column}</code> <span>{c.type}</span></li>
						{/each}
					</ul>
				{:else}
					<p class="note">{t({ es: 'Inicia la consola para ver las columnas.', en: 'Start the console to see the columns.' })}</p>
				{/if}
			</details>
		{/each}
	</aside>

	<section class="work">
		<div class="examples">
			<span>{t({ es: 'Prueba:', en: 'Try:' })}</span>
			{#each examples as ex}
				<button
					type="button"
					class:active={sql === ex.sql}
					disabled={status !== 'ready'}
					onclick={() => pick(ex)}>{t(ex.label)}</button
				>
			{/each}
		</div>

		<div class="editor">
			<label for="sql" class="sr-only">SQL</label>
			<textarea id="sql" spellcheck="false" bind:value={sql} onkeydown={onKeydown}></textarea>
			<div class="bar">
				<span>{t({ es: 'Ctrl / ⌘ + Enter para ejecutar', en: 'Ctrl / ⌘ + Enter to run' })}</span>
				<button class="btn btn-corn" type="button" onclick={run} disabled={status !== 'ready' || running}>
					{running ? t({ es: 'Ejecutando…', en: 'Running…' }) : t({ es: 'Ejecutar', en: 'Run' })}
				</button>
			</div>
		</div>

		{#if queryError}
			<p class="error" role="alert">{queryError}</p>
		{/if}

		{#if result}
			<div class="meta">
				<span>
					{result.total.toLocaleString('en-US')}
					{t({ es: result.total === 1 ? 'fila' : 'filas', en: result.total === 1 ? 'row' : 'rows' })}
					· {result.ms} ms
					{#if result.total > MAX_ROWS}
						· {t({ es: `mostrando ${MAX_ROWS}`, en: `showing ${MAX_ROWS}` })}
					{/if}
				</span>
				<button type="button" class="link" onclick={downloadCsv}>{t({ es: 'Descargar CSV', en: 'Download CSV' })}</button>
			</div>
			<div class="results">
				<table>
					<thead>
						<tr>
							{#each result.columns as c}<th>{c}</th>{/each}
						</tr>
					</thead>
					<tbody>
						{#each result.rows as r}
							<tr>
								{#each r as v}<td>{v}</td>{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}

		<p class="note">
			{t({
				es: `Solo lectura · sin acceso a otras URLs · se muestran hasta ${MAX_ROWS.toLocaleString('en-US')} filas. ¿Nuevo en SQL? Elige un ejemplo y cambia el nombre de la ciudad.`,
				en: `Read-only · no access to other URLs · up to ${MAX_ROWS.toLocaleString('en-US')} rows shown. New to SQL? Pick an example and change the city name.`
			})}
		</p>
	</section>
</div>

<style>
	.head {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		align-items: flex-end;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}
	.ready {
		background: #e4eeda;
		color: #2f4a1a;
		font-weight: 600;
		font-size: 0.875rem;
		padding: 0.5rem 0.9rem;
		border-radius: 999px;
	}
	.start {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
		background: var(--masa);
		border: 0;
	}
	.start p {
		flex: 1 1 min(320px, 100%);
	}
	.btn:disabled {
		opacity: 0.55;
		cursor: default;
	}
	.layout {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
		align-items: flex-start;
	}
	.tables {
		flex: 1 1 min(240px, 100%);
		max-width: 300px;
		background: var(--masa);
		border-radius: var(--radius);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.aside-title {
		font-size: 1rem;
		letter-spacing: 0;
	}
	.table {
		background: var(--surface);
		border-radius: var(--radius-sm);
		padding: 0.75rem 0.9rem;
	}
	.table summary {
		cursor: pointer;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}
	.table summary code {
		background: none;
		padding: 0;
		font-weight: 500;
		font-size: 0.82rem;
	}
	.table summary span {
		font-size: 0.82rem;
		color: var(--muted);
		line-height: 1.45;
	}
	.table ul {
		list-style: none;
		padding: 0;
		margin: 0.6rem 0 0;
		font-size: 0.8rem;
	}
	.table li {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		margin: 0.15rem 0;
	}
	.table li code {
		background: none;
		padding: 0;
	}
	.table li span {
		color: var(--muted);
		font-family: var(--font-mono);
	}
	.work {
		flex: 999 1 560px;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.examples {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}
	.examples span {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--muted);
	}
	.examples button {
		min-height: 40px;
		padding: 0 1rem;
		border-radius: 999px;
		font: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		cursor: pointer;
		background: var(--surface);
		color: var(--ink);
		border: 2px solid #e3d5b5;
	}
	.examples button.active {
		background: var(--blue);
		color: #fff;
		border-color: var(--blue);
	}
	.examples button:disabled {
		cursor: default;
		opacity: 0.6;
	}
	.editor {
		background: var(--ink);
		border-radius: var(--radius);
		overflow: hidden;
	}
	textarea {
		display: block;
		width: 100%;
		min-height: 180px;
		border: 0;
		padding: 1.25rem 1.4rem;
		font-family: var(--font-mono);
		font-size: 0.9rem;
		line-height: 1.7;
		color: var(--masa);
		background: transparent;
		resize: vertical;
	}
	textarea:focus-visible {
		outline: 3px solid var(--corn);
		outline-offset: -3px;
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem 1rem;
		background: #3d2b17;
		font-size: 0.82rem;
		color: #e9ddbf;
	}
	.error {
		background: #fde8e4;
		color: #8c2e15;
		border-radius: var(--radius-sm);
		padding: 0.75rem 1rem;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		white-space: pre-wrap;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--muted);
	}
	.link {
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		font-weight: 600;
		color: var(--blue);
		cursor: pointer;
	}
	.results {
		overflow: auto;
		max-height: 520px;
		border: 2px solid var(--masa-line);
		border-radius: 20px;
	}
	.results table {
		font-size: 0.9rem;
	}
	.results th {
		position: sticky;
		top: 0;
		background: var(--masa);
		text-align: left;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		font-weight: 500;
		padding: 0.7rem 1rem;
		white-space: nowrap;
	}
	.results td {
		padding: 0.6rem 1rem;
		border-top: 1px solid var(--masa-line);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
</style>
