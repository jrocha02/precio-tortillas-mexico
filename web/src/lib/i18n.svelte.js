// Spanish / English switch. The prerendered HTML is Spanish; on load the
// browser restores the visitor's choice (or their browser language).

const KEY = 'lang';

export const i18n = $state({ lang: 'es' });

export function setLang(lang) {
	i18n.lang = lang === 'en' ? 'en' : 'es';
	document.documentElement.lang = i18n.lang;
	try {
		localStorage.setItem(KEY, i18n.lang);
	} catch {
		// private mode: the choice just won't persist
	}
}

export function initLang() {
	let saved = null;
	try {
		saved = localStorage.getItem(KEY);
	} catch {
		// ignore
	}
	const preferred = saved || (navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en');
	if (preferred !== i18n.lang) setLang(preferred);
}

/** Pick the string for the current language: t({ es: 'Hola', en: 'Hello' }). */
export function t(pair) {
	return pair[i18n.lang] ?? pair.es;
}
