<script>
	import { base } from '$app/paths';
	import story from '$lib/data/story.json';
	import { t } from '$lib/i18n.svelte.js';
	import { currency, pct0, pct1, times, longDate } from '$lib/format.js';
	import StorySection from '$lib/components/StorySection.svelte';
	import StoryLine from '$lib/components/StoryLine.svelte';
	import YearBars from '$lib/components/YearBars.svelte';
	import CityBars from '$lib/components/CityBars.svelte';
	import TortillaHero from '$lib/illustrations/TortillaHero.svelte';
	import Maiz from '$lib/illustrations/Maiz.svelte';
	import Masa from '$lib/illustrations/Masa.svelte';
	import ComalCociendo from '$lib/illustrations/ComalCociendo.svelte';
	import ComalInflada from '$lib/illustrations/ComalInflada.svelte';
	import Tortilla from '$lib/illustrations/Tortilla.svelte';

	const s = story;
	const { climb, jump } = s;
	const top = s.cities_top[0];
	const bottom = s.cities_bottom[0];

	const tortByYear = s.yearly.filter((r) => r.canal === 'tortillerias');
	const climbLine = tortByYear.filter((r) => r.anio <= climb.to);
	const jumpBars = s.yoy_tortilleria.filter((r) => r.anio >= climb.to - 3);
	const jumpYears = Object.keys(jump.yoy).map(Number);

	const steps = [
		{ id: 'maiz', name: { es: 'Maíz', en: 'Corn' }, when: { es: `${s.first_year}`, en: `${s.first_year}` }, hint: { es: 'El punto de partida', en: 'The starting point' } },
		{ id: 'masa', name: { es: 'Masa', en: 'Masa' }, when: { es: `${s.first_year}–${String(climb.to).slice(2)}`, en: `${s.first_year}–${String(climb.to).slice(2)}` }, hint: { es: 'Subida constante', en: 'A steady climb' } },
		{ id: 'comal', name: { es: 'Comal', en: 'Comal' }, when: { es: `${jump.from}–${String(jump.to).slice(2)}`, en: `${jump.from}–${String(jump.to).slice(2)}` }, hint: { es: 'El gran salto', en: 'The big jump' } },
		{ id: 'se-infla', name: { es: 'Se infla', en: 'It puffs up' }, when: { es: 'Ciudades', en: 'Cities' }, hint: { es: 'Precio por ciudad', en: 'Price by city' } },
		{ id: 'tortilla', name: { es: 'Tortilla', en: 'Tortilla' }, when: { es: 'Hoy', en: 'Today' }, hint: { es: 'Hoy y en tu ciudad', en: 'Today and in your city' } }
	];

	let city = $state(s.city_then_now.some((c) => c.ciudad === 'Culiacán') ? 'Culiacán' : s.city_then_now[0].ciudad);
	const picked = $derived(s.city_then_now.find((c) => c.ciudad === city));
	const diff = $derived(picked.ahora - s.tort_last);
</script>

<svelte:head>
	<title>{t({ es: 'Precio de la tortilla en México', en: 'Tortilla prices in Mexico' })}</title>
</svelte:head>

<section class="hero">
	<div class="hero-inner">
		<div class="hero-text">
			<span class="chip">{t({ es: 'Datos hasta el', en: 'Data through' })} {longDate(s.latest_date)}</span>
			<h1>{t({ es: '¿Cuánto cuesta un kilo de tortilla?', en: 'How much does a kilo of tortillas cost?' })}</h1>
			<p class="deck">
				{t({
					es: `Seguimos el precio de la tortilla en ${s.n_cities} ciudades de México desde ${s.first_year}, con datos públicos del SNIIM.`,
					en: `We track tortilla prices in ${s.n_cities} Mexican cities since ${s.first_year}, using public data from SNIIM.`
				})}
			</p>
			<div class="kpis">
				<div class="kpi">
					<p class="kpi-label">{t({ es: 'En tortillería', en: 'At a tortillería' })} · {s.last_year}</p>
					<p class="kpi-value">{currency(s.tort_last)}</p>
					<p class="kpi-note">
						MXN / kg ·
						<strong>+{pct0(s.change_since_first)} {t({ es: 'desde', en: 'since' })} {s.first_year}</strong>
					</p>
				</div>
				<div class="kpi soft">
					<p class="kpi-label">{t({ es: 'En supermercado', en: 'At the supermarket' })} · {s.last_year}</p>
					<p class="kpi-value">{currency(s.super_last)}</p>
					<p class="kpi-note">MXN / kg · {t({ es: 'promedio del año', en: 'yearly average' })}</p>
				</div>
			</div>
		</div>
		<div class="hero-art">
			<TortillaHero
				price={currency(s.tort_last)}
				label={t({ es: 'Una tortilla recién hecha sobre una servilleta', en: 'A freshly made tortilla on a cloth napkin' })}
			/>
		</div>
	</div>
</section>

<div class="wrap">
	<section class="process">
		<h2>{t({ es: 'Del maíz a la tortilla', en: 'From corn to tortilla' })}</h2>
		<p class="lead center">
			{t({
				es: `${s.last_year - s.first_year} años de precios, contados en los pasos para hacer una tortilla.`,
				en: `${s.last_year - s.first_year} years of prices, told through the steps of making a tortilla.`
			})}
		</p>
		<ol class="strip">
			{#each steps as st, i}
				<li>
					<a href="#{st.id}">
						<span class="tag">0{i + 1} · {t(st.when)}</span>
						<span class="strip-name">{t(st.name)}</span>
						<span class="strip-hint">{t(st.hint)}</span>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<StorySection
		id="maiz"
		n="01"
		tag={t({ es: `Maíz · ${s.first_year}`, en: `Corn · ${s.first_year}` })}
		title={t({
			es: `En ${s.first_year}, un kilo de tortilla costaba ${currency(s.tort_first)}.`,
			en: `In ${s.first_year}, a kilo of tortillas cost ${currency(s.tort_first)}.`
		})}
		captionName={t({ es: 'Maíz.', en: 'Corn.' })}
		caption={t({ es: 'Todo empieza con granos de maíz.', en: 'It all starts with corn kernels.' })}
	>
		{#snippet art()}<Maiz label={t({ es: 'Mazorca de maíz', en: 'Ear of corn' })} />{/snippet}
		<p>
			{t({
				es: `Es el primer año de nuestros datos y el punto de partida. Ese mismo año, en el supermercado el kilo costaba ${currency(s.super_first)}.`,
				en: `It is the first year in our data and the starting point. That same year, a kilo cost ${currency(s.super_first)} at the supermarket.`
			})}
		</p>
		<div class="pair">
			<div class="pill strong">
				<span>{t({ es: 'Tortillería', en: 'Tortillería' })} {s.first_year}</span>
				<strong>{currency(s.tort_first)}</strong>
			</div>
			<div class="pill">
				<span>{t({ es: 'Supermercado', en: 'Supermarket' })} {s.first_year}</span>
				<strong>{currency(s.super_first)}</strong>
			</div>
		</div>
	</StorySection>

	<StorySection
		id="masa"
		n="02"
		flip
		tag={t({ es: `Masa · ${s.first_year}–${climb.to}`, en: `Masa · ${s.first_year}–${climb.to}` })}
		title={t({
			es: `De ${s.first_year} a ${climb.to} el precio subió ${pct0(climb.change)}: de ${currency(s.tort_first)} a ${currency(climb.price_to)}.`,
			en: `From ${s.first_year} to ${climb.to} the price rose ${pct0(climb.change)}: from ${currency(s.tort_first)} to ${currency(climb.price_to)}.`
		})}
		captionName={t({ es: 'Masa.', en: 'Masa.' })}
		caption={t({ es: 'El maíz se convierte en masa.', en: 'The corn becomes dough.' })}
	>
		{#snippet art()}<Masa label={t({ es: 'Bola de masa sobre una tabla', en: 'Ball of masa on a board' })} />{/snippet}
		<p>
			{t({
				es: `Fue una subida constante. El año con el mayor aumento fue ${climb.max_year}, con ${pct1(climb.max_change)}, y entre ${climb.flat_from} y ${climb.flat_to} el precio casi no se movió: ${pct1(climb.flat_change)} en tres años.`,
				en: `It was a steady climb. The biggest increase came in ${climb.max_year}, at ${pct1(climb.max_change)}, and between ${climb.flat_from} and ${climb.flat_to} the price barely moved: ${pct1(climb.flat_change)} in three years.`
			})}
		</p>
		<StoryLine
			points={climbLine}
			label={t({ es: 'Precio promedio en tortillería, MXN por kilo', en: 'Average tortillería price, MXN per kilo' })}
			endNote={`+${pct0(climb.change)}`}
		/>
	</StorySection>

	<StorySection
		id="comal"
		n="03"
		tag={t({ es: `Comal · ${jump.from}–${jump.to}`, en: `Comal · ${jump.from}–${jump.to}` })}
		title={t({
			es: `Entre ${jump.from} y ${jump.to} el precio subió ${pct0(jump.change)}.`,
			en: `Between ${jump.from} and ${jump.to} the price rose ${pct0(jump.change)}.`
		})}
		captionName={t({ es: 'Comal.', en: 'Comal.' })}
		caption={t({ es: 'La tortilla se pone en el comal caliente.', en: 'The tortilla goes on the hot griddle.' })}
	>
		{#snippet art()}<ComalCociendo label={t({ es: 'Tortilla cociéndose en el comal', en: 'Tortilla cooking on a comal' })} />{/snippet}
		<p>
			{t({
				es: `En ${jumpYears[0]} el precio subió ${pct0(jump.yoy[jumpYears[0]])} y en ${jumpYears[1]} otro ${pct0(jump.yoy[jumpYears[1]])}. En dos años el kilo subió ${currency(jump.pesos)}, casi lo mismo que en los diez años anteriores juntos (${currency(jump.prev_pesos)}).`,
				en: `Prices rose ${pct0(jump.yoy[jumpYears[0]])} in ${jumpYears[0]} and another ${pct0(jump.yoy[jumpYears[1]])} in ${jumpYears[1]}. In two years a kilo went up ${currency(jump.pesos)}, almost as much as in the previous ten years combined (${currency(jump.prev_pesos)}).`
			})}
		</p>
		<YearBars
			data={jumpBars}
			highlight={jumpYears}
			label={t({ es: 'Cambio anual del precio en tortillería', en: 'Yearly change in the tortillería price' })}
		/>
	</StorySection>

	<StorySection
		id="se-infla"
		n="04"
		flip
		tag={t({ es: `Se infla · ciudades ${s.last_year}`, en: `It puffs up · cities ${s.last_year}` })}
		title={t({
			es: `En ${top.ciudad} el kilo cuesta ${times(top.precio / bottom.precio)} veces lo que cuesta en ${bottom.ciudad}.`,
			en: `A kilo in ${top.ciudad} costs ${times(top.precio / bottom.precio)} times what it does in ${bottom.ciudad}.`
		})}
		captionName={t({ es: 'Se infla.', en: 'It puffs up.' })}
		caption={t({ es: 'Se voltea y se infla.', en: 'It gets flipped and puffs up.' })}
	>
		{#snippet art()}<ComalInflada label={t({ es: 'Tortilla inflándose en el comal', en: 'Tortilla puffing up on a comal' })} />{/snippet}
		<p>
			{t({
				es: `${top.ciudad} es la ciudad más cara de ${s.last_year}, con ${currency(top.precio)} por kilo, y ${bottom.ciudad} la más barata, con ${currency(bottom.precio)}. La diferencia es de ${currency(top.precio - bottom.precio)} por kilo.`,
				en: `${top.ciudad} is the most expensive city in ${s.last_year}, at ${currency(top.precio)} a kilo, and ${bottom.ciudad} the cheapest, at ${currency(bottom.precio)}. That is a ${currency(top.precio - bottom.precio)} difference per kilo.`
			})}
		</p>
		<CityBars
			top={s.cities_top}
			bottom={s.cities_bottom}
			label={t({ es: `Tortillería, promedio ${s.last_year}, MXN por kilo`, en: `Tortillería, ${s.last_year} average, MXN per kilo` })}
			topLabel={t({ es: 'Las 5 más caras', en: '5 most expensive' })}
			bottomLabel={t({ es: 'Las 5 más baratas', en: '5 cheapest' })}
		/>
	</StorySection>

	<section id="tortilla" class="finale">
		<figure class="finale-art">
			<Tortilla label={t({ es: 'Tortillas calientes envueltas en una servilleta', en: 'Warm tortillas wrapped in a cloth' })} />
			<figcaption>
				<strong>{t({ es: 'Tortilla.', en: 'Tortilla.' })}</strong>
				{t({ es: 'Lista para la mesa.', en: 'Ready for the table.' })}
			</figcaption>
		</figure>
		<div class="finale-text">
			<span class="tag ink">05 · {t({ es: 'Tortilla · hoy', en: 'Tortilla · today' })}</span>
			<h2>
				{t({
					es: `En ${s.last_year} el kilo cuesta ${currency(s.tort_last)}: ${times(s.multiplier)} veces lo que costaba en ${s.first_year}.`,
					en: `In ${s.last_year} a kilo costs ${currency(s.tort_last)}: ${times(s.multiplier)} times what it cost in ${s.first_year}.`
				})}
			</h2>
			<p class="finale-p">
				{t({
					es: `En el supermercado cuesta ${currency(s.super_last)}, ${pct0(s.super_discount)} menos. Ojo: el supermercado vende sobre todo tortilla empacada, así que no es exactamente el mismo producto.`,
					en: `At the supermarket it costs ${currency(s.super_last)}, ${pct0(s.super_discount)} less. Note: supermarkets mostly sell packaged tortillas, so it is not quite the same product.`
				})}
			</p>
			<label class="city-pick">
				<span>{t({ es: 'Tu ciudad', en: 'Your city' })}</span>
				<select bind:value={city}>
					{#each s.city_then_now as c}
						<option value={c.ciudad}>{c.ciudad}, {c.estado}</option>
					{/each}
				</select>
			</label>
			<div class="city-card" aria-live="polite">
				<div>
					<p class="kpi-label">{picked.ciudad} · {s.last_year}</p>
					<p class="city-price">{currency(picked.ahora)}</p>
				</div>
				<p class="city-sentence">
					{t({
						es: `por kilo en promedio: ${times(picked.ahora / picked.antes)} veces lo que costaba en ${s.first_year} (${currency(picked.antes)}) y ${currency(Math.abs(diff))} ${diff >= 0 ? 'más' : 'menos'} que el promedio nacional.`,
						en: `per kilo on average: ${times(picked.ahora / picked.antes)} times what it cost in ${s.first_year} (${currency(picked.antes)}) and ${currency(Math.abs(diff))} ${diff >= 0 ? 'above' : 'below'} the national average.`
					})}
				</p>
			</div>
		</div>
	</section>

	<section class="sql">
		<div class="sql-text">
			<h2>{t({ es: '¿Sabes SQL? Pregúntale a los datos.', en: 'Know SQL? Ask the data.' })}</h2>
			<p>
				{t({
					es: 'Los precios diarios se cargan en tu navegador con DuckDB. Consulta lo que quieras sin instalar nada; tus consultas no salen de tu computadora.',
					en: 'Daily prices load in your browser with DuckDB. Query anything without installing a thing; your queries never leave your computer.'
				})}
			</p>
			<a class="btn btn-corn" href="{base}/sql/">{t({ es: 'Abrir la consola SQL', en: 'Open the SQL console' })}</a>
		</div>
		<pre>SELECT ciudad_canonical, precio_mensual
FROM mart_price_inflation
WHERE canal = 'tortillerias'
ORDER BY precio_mensual DESC
LIMIT 5;</pre>
	</section>
</div>

<style>
	.hero {
		background: var(--corn);
		border-radius: 0 0 48px 48px;
	}
	.hero-inner {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 2.5rem 1.5rem 4.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 2.5rem;
		align-items: center;
	}
	.hero-text {
		flex: 1 1 min(460px, 100%);
		display: flex;
		flex-direction: column;
		gap: 1.4rem;
	}
	.chip {
		align-self: flex-start;
		background: var(--ink);
		color: var(--corn);
		font-weight: 600;
		font-size: 0.875rem;
		padding: 0.5rem 0.9rem;
		border-radius: 999px;
	}
	.deck {
		font-size: 1.2rem;
		line-height: 1.55;
		max-width: 33rem;
	}
	.kpis {
		display: flex;
		flex-wrap: wrap;
		gap: 0.9rem;
	}
	.kpi {
		background: var(--surface);
		border-radius: var(--radius);
		padding: 1.25rem 1.5rem;
		min-width: min(14rem, 100%);
	}
	.kpi.soft {
		background: var(--masa);
	}
	.kpi-label {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--muted);
	}
	.kpi-value {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 3rem;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}
	.kpi-note {
		font-size: 0.875rem;
		color: var(--muted);
	}
	.kpi-note strong {
		color: var(--blue);
	}
	.hero-art {
		flex: 1 1 min(360px, 100%);
		display: flex;
		justify-content: center;
	}
	.hero-art :global(svg) {
		width: 100%;
		max-width: 460px;
		height: auto;
	}

	.wrap {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 0 1.5rem;
	}
	.process {
		padding: 4rem 0 1.5rem;
		text-align: center;
	}
	.center {
		margin: 0.75rem auto 2rem;
	}
	.strip {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.75rem;
		text-align: left;
	}
	.strip li {
		margin: 0;
	}
	.strip a {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		height: 100%;
		padding: 1.1rem 1.2rem;
		border-radius: 20px;
		background: var(--masa);
		color: var(--ink);
	}
	.strip a:hover {
		text-decoration: none;
		background: #e9d6ac;
	}
	.strip .tag {
		color: var(--muted);
		font-size: 0.8rem;
	}
	.strip-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.4rem;
	}
	.strip-hint {
		font-size: 0.875rem;
		color: var(--muted);
	}

	.pair {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.pill {
		border: 2px solid #d8cbb4;
		border-radius: 20px;
		padding: 0.85rem 1.25rem;
		display: flex;
		flex-direction: column;
	}
	.pill.strong {
		border-color: var(--ink);
	}
	.pill span {
		font-size: 0.875rem;
		color: var(--muted);
	}
	.pill strong {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 2rem;
	}

	.finale {
		scroll-margin-top: 1rem;
		margin: 3rem 0 4.5rem;
		background: var(--corn);
		border-radius: 40px;
		padding: 3rem;
		display: flex;
		flex-wrap: wrap;
		gap: 2.5rem;
		align-items: center;
	}
	.finale-art {
		flex: 1 1 min(280px, 100%);
		margin: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}
	.finale-art :global(svg) {
		width: 100%;
		max-width: 300px;
		height: auto;
	}
	.finale-art figcaption {
		text-align: center;
	}
	.finale-text {
		flex: 2 1 min(480px, 100%);
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.tag.ink {
		color: var(--ink);
	}
	.finale-p {
		font-size: 1.1rem;
		line-height: 1.6;
	}
	.city-pick {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		font-weight: 600;
	}
	.city-pick select {
		font: inherit;
		font-weight: 600;
		min-height: 48px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		max-width: 100%;
		min-width: 0;
		flex: 1 1 14rem;
	}
	.city-card {
		background: var(--surface);
		border-radius: 28px;
		padding: 1.5rem 1.75rem;
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
		align-items: center;
	}
	.city-price {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 3.5rem;
		letter-spacing: -0.03em;
		line-height: 1.05;
		color: var(--blue);
	}
	.city-sentence {
		flex: 1 1 min(260px, 100%);
		font-size: 1.1rem;
		line-height: 1.55;
	}

	.sql {
		background: var(--ink);
		color: var(--masa);
		border-radius: 40px;
		padding: 3rem;
		margin-bottom: 4rem;
		display: flex;
		flex-wrap: wrap;
		gap: 2rem;
		align-items: center;
	}
	.sql-text {
		flex: 1 1 min(420px, 100%);
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		align-items: flex-start;
	}
	.sql h2 {
		color: var(--corn);
	}
	.sql p {
		font-size: 1.05rem;
		color: #e9ddbf;
	}
	.sql pre {
		flex: 1 1 min(380px, 100%);
		margin: 0;
		background: #3d2b17;
	}

	@media (max-width: 640px) {
		.finale,
		.sql {
			padding: 1.75rem;
			border-radius: 28px;
		}
	}
</style>
