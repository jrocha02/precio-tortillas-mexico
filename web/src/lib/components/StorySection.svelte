<script>
	/**
	 * One step of the "del maíz a la tortilla" story: an illustration with a
	 * caption about the cooking step, next to one plainly stated data finding.
	 */
	let { id, n, tag, title, captionName, caption, flip = false, art, children } = $props();
</script>

<section {id} class="step" class:flip>
	<figure class="art">
		{@render art()}
		<figcaption><strong>{captionName}</strong> {caption}</figcaption>
	</figure>
	<div class="text">
		<span class="tag">{n} · {tag}</span>
		<h2>{title}</h2>
		{@render children()}
	</div>
</section>

<style>
	.step {
		display: flex;
		flex-wrap: wrap;
		gap: 2.5rem;
		align-items: center;
		padding: 3rem 0;
		scroll-margin-top: 1rem;
	}
	.step.flip {
		flex-direction: row-reverse;
	}
	.art {
		flex: 1 1 min(340px, 100%);
		margin: 0;
		background: var(--masa);
		border-radius: 32px;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}
	.art :global(svg) {
		width: 100%;
		max-width: 300px;
		height: auto;
	}
	figcaption {
		font-size: 1rem;
		text-align: center;
		max-width: 20rem;
	}
	.text {
		flex: 1 1 min(480px, 100%);
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.text :global(p) {
		font-size: 1.125rem;
		line-height: 1.6;
		color: var(--ink-2);
	}
</style>
