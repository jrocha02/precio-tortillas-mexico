<script>
	let { label = '' } = $props();
</script>

<!-- Flipped and puffing up: the tortilla is almost done -->
<svg viewBox="0 0 240 220" role="img" aria-label={label}>
	<path d="M70 200 q10 -40 20 -10 q8 -36 18 0 q10 -44 22 0 q8 -34 18 0 q10 -40 22 10z" fill="#E8671E" />
	<path d="M90 200 q8 -24 14 -4 q8 -26 16 0 q8 -26 16 0 q8 -22 14 4z" fill="#F6C445" />
	<ellipse cx="120" cy="150" rx="104" ry="30" fill="#2B2420" />
	<ellipse cx="120" cy="144" rx="104" ry="30" fill="#3C332D" />
	<path d="M44 140 Q120 92 196 140 Q120 160 44 140Z" fill="#F2D488" />
	<path d="M70 132 Q120 70 170 132" fill="#F9E2A2" />
	<g fill="#C98B3A" opacity="0.7">
		<ellipse cx="100" cy="116" rx="8" ry="4" />
		<ellipse cx="140" cy="108" rx="10" ry="4" />
		<ellipse cx="160" cy="134" rx="6" ry="3" />
	</g>
</svg>
