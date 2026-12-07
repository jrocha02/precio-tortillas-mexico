<script>
	let { label = '', price = '' } = $props();
</script>

<svg viewBox="0 0 420 380" role="img" aria-label={label}>
	<ellipse cx="210" cy="330" rx="170" ry="26" fill="#D9A21E" />
	<path d="M50 250 Q210 380 370 250 L360 300 Q210 400 60 300Z" fill="#B23A2A" />
	<path d="M60 262 Q210 372 360 262" fill="none" stroke="#F6C445" stroke-width="6" />
	<path d="M66 280 Q210 386 354 280" fill="none" stroke="#1E4FA8" stroke-width="6" />
	<ellipse cx="210" cy="246" rx="160" ry="48" fill="#E8C46E" />
	<ellipse cx="210" cy="234" rx="160" ry="48" fill="#EFD188" />
	<ellipse cx="210" cy="222" rx="160" ry="48" fill="#E8C46E" />
	<circle cx="210" cy="190" r="150" fill="#F9E2A2" stroke="#E3BD62" stroke-width="6" />
	<g fill="#C98B3A">
		<ellipse cx="140" cy="120" rx="16" ry="9" opacity="0.7" />
		<ellipse cx="270" cy="150" rx="22" ry="12" opacity="0.6" />
		<ellipse cx="180" cy="260" rx="18" ry="10" opacity="0.65" />
		<ellipse cx="290" cy="250" rx="10" ry="6" opacity="0.7" />
		<ellipse cx="110" cy="200" rx="9" ry="6" opacity="0.6" />
		<ellipse cx="230" cy="90" rx="8" ry="5" opacity="0.6" />
		<ellipse cx="320" cy="200" rx="7" ry="5" opacity="0.6" />
	</g>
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
