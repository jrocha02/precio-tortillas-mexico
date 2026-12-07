<script>
	let { label = '' } = $props();
</script>

<svg viewBox="0 0 240 220" role="img" aria-label={label}>
	<rect x="20" y="150" width="200" height="40" rx="14" fill="#C8915A" />
	<rect x="20" y="150" width="200" height="12" rx="6" fill="#D9A673" />
	<ellipse cx="120" cy="140" rx="76" ry="22" fill="#D7BF86" />
	<path d="M50 138 Q52 60 120 56 Q188 60 190 138Z" fill="#EFD9A0" />
	<ellipse cx="96" cy="86" rx="20" ry="12" fill="#FBEFCB" />
	<g fill="#D9C38C">
		<circle cx="140" cy="100" r="3" />
		<circle cx="110" cy="116" r="2.5" />
		<circle cx="160" cy="124" r="2.5" />
	</g>
	<g fill="#EFD9A0">
		<circle cx="196" cy="128" r="12" />
		<circle cx="210" cy="140" r="9" />
	</g>
</svg>
