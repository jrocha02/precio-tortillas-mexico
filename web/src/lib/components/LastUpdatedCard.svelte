<script>
	import story from '$lib/data/story.json';
	import { longDate } from '$lib/format.js';
	import { t } from '$lib/i18n.svelte.js';
</script>

<p class="updated">
	<span class="dot" aria-hidden="true"></span>
	{t({ es: 'Datos hasta el', en: 'Data through' })}
	{longDate(story.latest_date)}
</p>

<style>
	.updated {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink);
		background: var(--masa);
		border-radius: 999px;
		padding: 0.4rem 0.9rem;
		margin-bottom: 1.5rem;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #4d7a2a;
		flex: none;
	}
</style>
