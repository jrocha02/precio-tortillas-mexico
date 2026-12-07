<script>
	let { label = '', price = '' } = $props();
</script>

<!-- A fresh tortilla on its stack, wrapped in white tortillería paper -->
<svg viewBox="0 0 420 380" role="img" aria-label={label}>
	<ellipse cx="210" cy="344" rx="172" ry="22" fill="#D8AE45" />
	<!-- back of the paper, peeking out behind the stack -->
	<path
		d="M34 250 L58 108 L176 40 L396 150 L392 250 Z"
		fill="#FBF8F1"
		stroke="#D9CFBC"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<path d="M58 108 L118 250" stroke="#E7DFCF" stroke-width="3" />
	<path d="M396 150 L300 250" stroke="#E7DFCF" stroke-width="3" />
	<!-- the stack -->
	<ellipse cx="210" cy="246" rx="160" ry="48" fill="#E8C46E" />
	<ellipse cx="210" cy="234" rx="160" ry="48" fill="#EFD188" />
	<ellipse cx="210" cy="222" rx="160" ry="48" fill="#E8C46E" />
	<circle cx="210" cy="190" r="150" fill="#F9E2A2" stroke="#E3BD62" stroke-width="6" />
	<g fill="#C98B3A">
		<ellipse cx="140" cy="120" rx="16" ry="9" opacity="0.7" />
		<ellipse cx="270" cy="150" rx="22" ry="12" opacity="0.6" />
		<ellipse cx="180" cy="250" rx="18" ry="10" opacity="0.65" />
		<ellipse cx="290" cy="236" rx="10" ry="6" opacity="0.7" />
		<ellipse cx="110" cy="200" rx="9" ry="6" opacity="0.6" />
		<ellipse cx="230" cy="90" rx="8" ry="5" opacity="0.6" />
		<ellipse cx="320" cy="196" rx="7" ry="5" opacity="0.6" />
	</g>
	<!-- front flap of the paper, folded up over the bottom of the stack -->
	<path
		d="M26 262 Q210 312 394 262 L374 336 Q210 400 46 336 Z"
		fill="#FBF8F1"
		stroke="#D9CFBC"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<path d="M40 286 Q210 334 380 286" fill="none" stroke="#E7DFCF" stroke-width="4" />
	<path d="M128 306 L116 362" stroke="#E7DFCF" stroke-width="3" />
	<path d="M296 306 L310 360" stroke="#E7DFCF" stroke-width="3" />
	<path d="M394 262 L352 246 L374 290 Z" fill="#EFE9DC" stroke="#D9CFBC" stroke-width="2" stroke-linejoin="round" />
	{#if price}
		<g transform="rotate(-8 300 90)">
			<rect x="236" y="58" width="148" height="62" rx="31" fill="#1E4FA8" />
			<text
				x="310"
				y="98"
				text-anchor="middle"
				font-family="Bricolage Grotesque Variable, sans-serif"
				font-weight="800"
				font-size="26"
				fill="#FFFFFF">{price}</text
			>
		</g>
	{/if}
</svg>
