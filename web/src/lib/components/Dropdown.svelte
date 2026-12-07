<script>
	/**
	 * @property {{value:string,label:string}[]} options
	 * @property {string} value  - bindable
	 * @property {string} title
	 */
	let { options = [], value = $bindable(), title = '' } = $props();
</script>

<label class="dd">
	{#if title}<span class="dd-title">{title}</span>{/if}
	<select bind:value>
		{#each options as opt}
			<option value={opt.value}>{opt.label}</option>
		{/each}
	</select>
</label>

<style>
	.dd {
		display: inline-flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.875rem;
	}
	.dd-title {
		font-weight: 700;
	}
	select {
		min-height: 44px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		min-width: 180px;
	}
	select:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
</style>
