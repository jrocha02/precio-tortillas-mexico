<script>
	let { label = '' } = $props();
</script>

<svg viewBox="0 0 240 220" role="img" aria-label={label}>
	<defs>
		<pattern id="maiz-kernels" width="13" height="12" patternUnits="userSpaceOnUse">
			<rect x="1" y="1" width="11" height="10" rx="4" fill="#F7CB55" />
		</pattern>
	</defs>
	<path d="M120 210 C64 170 52 100 78 40 C94 100 110 160 120 210Z" fill="#7A9A3A" />
	<path d="M120 210 C176 170 188 100 162 40 C146 100 130 160 120 210Z" fill="#5E7F2A" />
	<ellipse cx="120" cy="108" rx="36" ry="90" fill="#E0A21A" />
	<ellipse cx="120" cy="108" rx="36" ry="90" fill="url(#maiz-kernels)" />
	<path d="M120 210 C96 180 90 150 94 120 C104 160 114 186 120 210Z" fill="#8FB04A" />
</svg>
