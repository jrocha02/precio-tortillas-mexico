import { i18n } from '$lib/i18n.svelte.js';

const MONTHS = {
	es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};
const MONTHS_LONG = {
	es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
	en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};

/** 26.16 -> "$26.16" */
export function currency(v) {
	if (v == null || Number.isNaN(v)) return '—';
	return '$' + Number(v).toLocaleString('en-US', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
}

/** ratio -> percent string: 0.031 -> "3.1%" */
export function pct1(v) {
	if (v == null || Number.isNaN(v)) return '—';
	return (Number(v) * 100).toFixed(1) + '%';
}

/** ratio -> whole percent: 0.316 -> "32%" */
export function pct0(v) {
	if (v == null || Number.isNaN(v)) return '—';
	return Math.round(Number(v) * 100) + '%';
}

/** 2.89 -> "2.9" */
export function times(v) {
	return Number(v).toFixed(1);
}

/** "abr 2011" / "Apr 2011". Accepts an ISO date string or Date. */
export function monthYear(v) {
	const d = v instanceof Date ? v : new Date(v);
	if (Number.isNaN(d.getTime())) return String(v);
	return `${MONTHS[i18n.lang][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "2 de diciembre de 2026" / "December 2, 2026" from "2026-12-02". */
export function longDate(v) {
	const d = v instanceof Date ? v : new Date(v);
	if (Number.isNaN(d.getTime())) return String(v);
	const day = d.getUTCDate();
	const month = MONTHS_LONG[i18n.lang][d.getUTCMonth()];
	const year = d.getUTCFullYear();
	return i18n.lang === 'es' ? `${day} de ${month} de ${year}` : `${month} ${day}, ${year}`;
}

/** Categorical series colors (fixed order — assign by entity, never cycle). */
export const PALETTE = ['#1E4FA8', '#E8671E', '#4D7A2A', '#7A3E9D', '#8A5A2B', '#0F7C8A'];

export function getPalette() {
	return PALETTE;
}

/** Fixed color per sales channel, consistent across every chart. */
const CANAL = { tortillerias: '#1E4FA8', autoservicios: '#8A7A62' };
export function canalColor(canal) {
	return CANAL[canal] || CANAL.tortillerias;
}

/**
 * Sequential ramp (pale masa -> corn -> comal orange -> deep red), used by the
 * colorscale table cells and the map markers. t in [0, 1].
 */
const RAMP = [
	[0.0, [240, 226, 195]], // #F0E2C3
	[0.4, [242, 190, 69]], // #F2BE45
	[0.72, [232, 103, 30]], // #E8671E
	[1.0, [140, 46, 21]] // #8C2E15
];
export function colorScale(t) {
	const c = Math.max(0, Math.min(1, t));
	for (let i = 1; i < RAMP.length; i++) {
		const [t0, a] = RAMP[i - 1];
		const [t1, b] = RAMP[i];
		if (c <= t1) {
			const k = (c - t0) / (t1 - t0);
			const rgb = a.map((v, j) => Math.round(v + (b[j] - v) * k));
			return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
		}
	}
	return 'rgb(140, 46, 21)';
}

/** Light text on the darker cells, brown ink on the lighter ones. */
export function contrastText(t) {
	return t > 0.6 ? '#FFF8E8' : '#2B1D0E';
}
