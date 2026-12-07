<script>
	let { label = '' } = $props();
</script>

<!-- Warm tortillas wrapped in a cloth -->
<svg viewBox="0 0 260 220" role="img" aria-label={label}>
	<path d="M20 120 Q130 230 240 120 L232 170 Q130 250 28 170Z" fill="#B23A2A" />
	<path d="M28 136 Q130 224 232 136" fill="none" stroke="#FFFFFF" stroke-width="5" />
	<ellipse cx="130" cy="122" rx="104" ry="34" fill="#E8C46E" />
	<ellipse cx="130" cy="112" rx="104" ry="34" fill="#EFD188" />
	<ellipse cx="130" cy="100" rx="104" ry="34" fill="#F9E2A2" stroke="#E3BD62" stroke-width="3" />
	<g fill="#C98B3A" opacity="0.7">
		<ellipse cx="96" cy="92" rx="12" ry="5" />
		<ellipse cx="160" cy="104" rx="14" ry="5" />
		<ellipse cx="140" cy="84" rx="6" ry="3" />
	</g>
	<path d="M200 60 Q240 60 236 110 Q210 70 170 80Z" fill="#B23A2A" />
</svg>
