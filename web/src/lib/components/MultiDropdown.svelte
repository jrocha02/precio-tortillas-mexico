<script>
	/**
	 * @property {string[]} options
	 * @property {string[]} selected - bindable
	 * @property {string} title
	 */
	import { t } from '$lib/i18n.svelte.js';
	let { options = [], selected = $bindable([]), title = '' } = $props();
	let open = $state(false);

	function toggle(opt) {
		if (selected.includes(opt)) selected = selected.filter((s) => s !== opt);
		else selected = [...selected, opt];
	}
</script>

<div class="md">
	{#if title}<span class="md-title">{title}</span>{/if}
	<button type="button" class="md-toggle" aria-expanded={open} onclick={() => (open = !open)}>
		{selected.length
			? t({ es: `${selected.length} seleccionadas`, en: `${selected.length} selected` })
			: t({ es: 'Seleccionar…', en: 'Select…' })}
		<span class="caret">{open ? '▲' : '▼'}</span>
	</button>
	{#if open}
		<div class="md-panel">
			{#each options as opt}
				<label class="md-opt">
					<input type="checkbox" checked={selected.includes(opt)} onchange={() => toggle(opt)} />
					{opt}
				</label>
			{/each}
		</div>
	{/if}
	{#if selected.length}
		<div class="chips">
			{#each selected as s}
				<button
					type="button"
					class="chip"
					aria-label={t({ es: `Quitar ${s}`, en: `Remove ${s}` })}
					onclick={() => toggle(s)}>{s} ✕</button
				>
			{/each}
		</div>
	{/if}
</div>

<style>
	.md {
		display: inline-flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.875rem;
		position: relative;
	}
	.md-title {
		font-weight: 700;
	}
	.md-toggle {
		min-height: 44px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		min-width: 220px;
		text-align: left;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		cursor: pointer;
	}
	.md-panel {
		position: absolute;
		top: 4.4rem;
		z-index: 5;
		max-height: 280px;
		overflow-y: auto;
		background: var(--surface);
		border: 2px solid var(--masa-line);
		border-radius: 16px;
		padding: 0.5rem;
		min-width: 240px;
		box-shadow: 0 12px 32px rgba(43, 29, 14, 0.14);
	}
	.md-opt {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.35rem 0.5rem;
		border-radius: 8px;
		cursor: pointer;
	}
	.md-opt:hover {
		background: var(--masa);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.25rem;
	}
	.chip {
		border: 0;
		background: var(--masa);
		color: var(--ink);
		border-radius: 999px;
		padding: 0.35rem 0.8rem;
		font: inherit;
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}
	.chip:hover {
		background: #e9d6ac;
	}
</style>
