// In-browser DuckDB for the SQL console. Only imported (dynamically) by
// routes/sql, so the ~35 MB WASM never touches the other pages.
import * as duckdb from '@duckdb/duckdb-wasm';
import wasmUrl from '@duckdb/duckdb-wasm/dist/duckdb-eh.wasm?url';
import workerUrl from '@duckdb/duckdb-wasm/dist/duckdb-browser-eh.worker.js?url';

export const TABLES = [
	'mart_price_inflation',
	'fct_tortilla_prices_daily',
	'mart_channel_gap',
	'mart_price_dispersion',
	'dim_city'
];

/**
 * Start DuckDB, load each parquet file (served by this site) into a table,
 * then lock it down: no file or network access, and settings can't be changed
 * back. Queries can only see the tables loaded here.
 * @param {string} dataBase - URL prefix of the parquet files, e.g. `${base}/data`
 */
export async function openDatabase(dataBase) {
	const worker = new Worker(workerUrl);
	const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
	await db.instantiate(wasmUrl);
	const conn = await db.connect();

	for (const name of TABLES) {
		const file = `${name}.parquet`;
		const url = new URL(`${dataBase}/${file}`, window.location.href).href;
		await db.registerFileURL(file, url, duckdb.DuckDBDataProtocol.HTTP, false);
		await conn.query(`CREATE TABLE ${name} AS SELECT * FROM read_parquet('${file}')`);
		await db.dropFile(file);
	}

	await conn.query('SET autoinstall_known_extensions = false');
	await conn.query('SET autoload_known_extensions = false');
	await conn.query('SET enable_external_access = false');
	await conn.query('SET lock_configuration = true');
	return { db, conn };
}

/** Column names + rows as plain strings, ready to render as text. */
export function tableToRows(table, limit = Infinity) {
	const fields = table.schema.fields;
	const fmt = fields.map((f) => formatterFor(String(f.type)));
	const rows = [];
	const n = Math.min(table.numRows, limit);
	for (let i = 0; i < n; i++) {
		const row = table.get(i);
		rows.push(fields.map((f, j) => fmt[j](row[f.name])));
	}
	return { columns: fields.map((f) => f.name), rows, total: table.numRows };
}

function formatterFor(type) {
	const base = (v) => (v == null ? 'NULL' : typeof v === 'bigint' ? v.toString() : String(v));
	if (type.startsWith('Date')) return (v) => (v == null ? 'NULL' : new Date(Number(v)).toISOString().slice(0, 10));
	if (type.startsWith('Timestamp'))
		return (v) => (v == null ? 'NULL' : new Date(Number(v)).toISOString().replace('T', ' ').replace('.000Z', ''));
	if (type.startsWith('Float'))
		return (v) => (v == null ? 'NULL' : Number.isInteger(v) ? String(v) : Number(v).toFixed(4).replace(/0+$/, ''));
	return base;
}

export function toCsv(columns, rows) {
	const esc = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
	return [columns, ...rows].map((r) => r.map(esc).join(',')).join('\n');
}
