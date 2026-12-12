// Sztuczka 1: opcja domyślna (Johnson i Goldstein 2003, zgoda na oddanie narządów). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './pl1.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, Hero, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Bar,
	Bulb, Stone, Padlock, CutShort, keepFrom, keepLen, RW, SC, GREY, LIGHT, FPS, WithCard, type Shot,
	Row, Win, Btn, Cursor, VHead, TrickCard, ShortWithCta,
} from './pkit';

const T = makeT(LINES);
export const P1_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: ustawienia, których nikt nie zmienia ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const win = prog(f, 2, 14);
	const nod = f >= T(1) && f < T(2);
	const str = prog(f, T(1, 'wybrał') - 4, 18);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			<G x={pv(v, 1250, 960)} y={pv(v, 470, 380)} s={win * pv(v, 1, 0.92)}>
				<Win w={680} h={560} title="ustawienia">
					{['powiadomienia', 'zgody', 'abonament', 'prywatność'].map((t, k) => (
						<G key={k} x={-250} y={-150 + k * 110}>
							<Row text={t} p={k === 3 ? 0 : 1} size={52} seed={3200 + k * 4} draw={prog(f, 6 + k * 4, 10)} />
						</G>
					))}
				</Win>
			</G>
			<Hero x={pv(v, 520, 960)} y={pv(v, FL, 1060)} s={pv(v, 1.35, 1.0)} seed={540} mood={nod ? 'smile' : 'flat'} arms={f < T(1) ? 'shrug' : 'down'} look={0.6} strings={[{c: Y, at: 'r', p: str}]} />
			{f >= T(0, 'zmienia') - 4 && f < T(1) + 4 && (
				<G x={pv(v, 520, 1180)} y={pv(v, 300, 330)} s={pk(f, T(0, 'zmienia') - 4)}>
					<Txt text="po co zmieniać?" x={0} y={0} size={pv(v, 68, 58)} color={GREY} seed={3220} />
				</G>
			)}
			<MarkTitle text="opcja domyślna" x={pv(v, 960, 960)} y={pv(v, 150, 700)} f={f} a={T(2, 'domyślna')} size={pv(v, 120, 92)} color={C.red} />
		</g>
	);
};

// ---------- pokój 1: kraje „zapisz się” i „wypisz się” ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(3, 'psycholodzy');
	const forms = prog(f, T(5) - 4, 12);
	const lx = pv(v, 560, 960);
	const rx = pv(v, 1360, 960);
	const ly = pv(v, 470, 420);
	const ry = pv(v, 470, 830);
	const s = pv(v, 1, 0.78);
	const tickR = prog(f, T(6, 'domyślna') - 4, 10);
	const diff = T(7, 'ogromna');
	const base = pv(v, 920, 1040);
	return (
		<g>
			<G x={960} y={pv(v, 220, 260)} s={pv(v, 0.9, 0.8)}>
				<ExpCard year="2003" who="Eric Johnson i Daniel Goldstein" f={f} a={card} out={T(5) - 6} />
			</G>
			{f >= T(4, 'Europy') - 6 && f < T(5) + 4 && (
				<G x={960} y={pv(v, 640, 720)} s={pk(f, T(4, 'Europy') - 6) * pv(v, 1, 0.85)}>
					<Txt text="zgoda na oddanie narządów po śmierci" x={0} y={0} size={pv(v, 74, 58)} draw={prog(f, T(4, 'zgodzie') - 4, 16)} seed={3230} />
				</G>
			)}
			{forms > 0 && f < diff + 6 && (
				<g opacity={forms * (1 - prog(f, diff - 2, 8))}>
					<G x={lx} y={ly} s={s * pk(f, T(5) - 4)}>
						<Win w={600} h={330} title="kraj A">
							<G x={-220} y={30}>
								<Row text="chcę być dawcą" p={0} size={54} seed={3240} />
							</G>
						</Win>
						<Txt text="trzeba się zapisać" x={0} y={230} size={58} color={GREY} seed={3243} />
					</G>
					<G x={rx} y={ry} s={s * pk(f, T(6) - 4)}>
						<Win w={600} h={330} title="kraj B">
							<G x={-220} y={30}>
								<Row text="nie chcę być dawcą" p={0} size={54} seed={3245} />
							</G>
						</Win>
						<Txt text="zgoda jest domyślna" x={0} y={230} size={58} color={C.red} draw={tickR} seed={3248} />
					</G>
				</g>
			)}
			{f >= diff - 4 && (
				<g>
					<Rough shape={{t: 'line', x1: pv(v, 420, 500), y1: base, x2: pv(v, 1500, 1420), y2: base}} o={{strokeWidth: 6}} seed={3250} />
					<Bar x={pv(v, 700, 740)} base={base} v={28} f={f} a={T(8, 'ok. 30%') - 6} hMax={pv(v, 560, 520)} label="4–28%" under="trzeba się zapisać" color={LIGHT} seed={3251} />
					<Bar x={pv(v, 1220, 1180)} base={base} v={98} f={f} a={T(9, 'ponad 80%') - 6} hMax={pv(v, 560, 520)} label="86–100%" under="trzeba się wypisać" color={Y} seed={3254} />
					{f >= diff && f < T(8) + 10 && (
						<G x={960} y={pv(v, 260, 340)} s={pk(f, diff)}>
							<Txt text="różnica?" x={0} y={0} size={100} color={C.blue} seed={3257} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 2: eksperyment w internecie, 82 vs 42 ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = T(10, 'internet');
	const base = pv(v, 930, 1060);
	const xA = pv(v, 640, 720);
	const xB = pv(v, 1280, 1200);
	const tick = prog(f, T(11, 'zaznaczona') - 2, 10);
	const one = T(14, 'okienko');
	const formsUp = prog(f, T(11, '82%') + 6, 14);
	return (
		<g>
			<G x={960} y={pv(v, 170, 330)} s={pk(f, a - 6)}>
				<Txt text="eksperyment online" x={0} y={0} size={pv(v, 80, 64)} color={GREY} seed={3260} />
			</G>
			{[0, 1].map((k) => {
				const x = k ? xB : xA;
				const y = pv(v, 380, 520) + 0 * formsUp;
				const sc = pv(v, 0.95, 0.66);
				return (
					<G key={k} x={x} y={y} s={sc * pk(f, a - 2 + k * 6)}>
						<Win w={560} h={300} title={k ? 'wersja B' : 'wersja A'}>
							<G x={-200} y={30}>
								<Row text="zgoda" p={k === 0 ? tick : 0} size={58} seed={3262 + k * 4} />
							</G>
						</Win>
						{k === 1 && f >= T(12, 'samemu') - 4 && <Cursor x={-160} y={60} s={1.2} o={prog(f, T(12, 'samemu') - 4, 8)} />}
					</G>
				);
			})}
			{f >= T(11, '82%') - 8 && <Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={3270} />}
			<Bar x={xA} base={base} v={82} f={f} a={T(11, '82%') - 6} hMax={pv(v, 400, 300)} color={Y} under="z góry ☑" seed={3271} />
			<Bar x={xB} base={base} v={42} f={f} a={T(12, '42%') - 6} hMax={pv(v, 400, 300)} color={LIGHT} under="samemu ☐" seed={3274} />
			{f >= one - 4 && (
				<G x={xA - pv(v, 166, 125)} y={pv(v, 495, 580)} s={1}>
					<Rough shape={{t: 'circle', cx: 0, cy: 0, d: pv(v, 120, 96)}} o={{stroke: C.red, strokeWidth: 8}} draw={prog(f, one - 4, 12)} seed={3277} />
				</G>
			)}
			{f >= one && (
				<G x={960} y={pv(v, 280, 420)} s={pk(f, one)}>
					<Stamp text="1 okienko" rot={-6} s={pv(v, 1, 0.85)} />
				</G>
			)}
		</g>
	);
};

// Flagi (szkic): Niemcy — poziome czarny/czerwony/złoty, Austria — czerwony/biały/czerwony.
const Flag2: React.FC<{k: 'de' | 'at'; w?: number; seed?: number}> = ({k, w = 220, seed = 3280}) => {
	const h = w * 0.62;
	const cols = k === 'de' ? ['#2A2522', '#D94A3A', '#F2C230'] : ['#D94A3A', '#FBF8F0', '#D94A3A'];
	return (
		<g>
			{cols.map((c, j) => (
				<rect key={j} x={-w / 2} y={-h / 2 + (j * h) / 3} width={w} height={h / 3 + 1} fill={c} />
			))}
			<Rough shape={{t: 'rect', x: -w / 2, y: -h / 2, w, h}} o={{strokeWidth: 6}} seed={seed} />
			<Rough shape={{t: 'line', x1: -w / 2, y1: -h / 2, x2: -w / 2, y2: h * 1.6}} o={{strokeWidth: 8}} seed={seed + 1} />
		</g>
	);
};

// ---------- pokój 3: Niemcy 12%, Austria prawie 100% ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 930, 1060);
	const xd = pv(v, 640, 720);
	const xa = pv(v, 1280, 1200);
	const like = prog(f, T(15, 'podobne') - 4, 12);
	return (
		<g>
			{[0, 1].map((k) => (
				<G key={k} x={(k ? xa : xd) - 40} y={pv(v, 260, 380)} s={pk(f, T(15, k ? 'Austria' : 'Niemcy') - 4) * pv(v, 1, 0.8)} r={swing(f, T(15) + k * 6, 6)}>
					<Flag2 k={k ? 'at' : 'de'} seed={3290 + k * 3} />
				</G>
			))}
			{like > 0 && f < T(16) + 4 && <Txt text="≈" x={960} y={pv(v, 300, 420)} size={160} color={GREY} draw={like} seed={3296} />}
			{f >= T(16) - 6 && <Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={3297} />}
			<Bar x={xd} base={base} v={12} f={f} a={T(16, '12%') - 6} hMax={pv(v, 440, 380)} color={LIGHT} under="Niemcy: zapisz się" seed={3298} />
			<Bar x={xa} base={base} v={99.98} f={f} a={T(17, 'niemal') - 6} hMax={pv(v, 440, 380)} label="≈100%" color={Y} under="Austria: wypisz się" seed={3301} />
		</g>
	);
};

// ---------- pokój 4 [tylko film]: trzy powody ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = live(f, T(18) - 4, T(19) + 6);
	const cx = (k: number) => pv(v, 480 + k * 480, 960);
	const cy = (k: number) => pv(v, 560, 360 + k * 260);
	const a = [T(20, 'wysiłku') - 6, T(21, 'rekomendacja') - 6, T(22, 'bezpieczniejsze') - 6];
	const lab = ['wysiłek', 'rekomendacja', 'bezpieczeństwo'];
	return (
		<g>
			{q > 0 && (
				<G x={960} y={pv(v, 520, 600)} s={q} r={swing(f, T(18), 8)}>
					<Txt text="?" x={0} y={110} size={320} color={C.blue} seed={3310} />
				</G>
			)}
			{f >= T(19, 'trzy') - 4 && <Txt text="3 powody" x={960} y={pv(v, 180, 300)} size={pv(v, 100, 80)} draw={prog(f, T(19, 'trzy') - 4, 12)} seed={3311} />}
			{[0, 1, 2].map((k) => {
				const p = pk(f, a[k]);
				if (f < a[k]) return null;
				return (
					<G key={k} x={cx(k)} y={cy(k)} s={p * pv(v, 1, 0.75)}>
						<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 260}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={3312 + k} />
						{k === 0 && (
							<G x={0} y={50} s={1.3} r={Math.sin(f / 5) * 3}>
								<Stone text="zmiana" />
							</G>
						)}
						{k === 1 && (
							<G x={0} y={30} s={1}>
								<Bulb lit={prog(f, T(21, 'mądrzejszy') - 2, 8)} />
							</G>
						)}
						{k === 2 && (
							<G x={0} y={70} s={1}>
								<Padlock open={0} />
							</G>
						)}
						<Txt text={lab[k]} x={0} y={210} size={60} color={k === 1 ? C.red : C.ink} seed={3316 + k} />
					</G>
				);
			})}
		</g>
	);
};

// ---------- pokój 5: koszyk w sklepie internetowym ----------
const ITEMS = ['ubezpieczenie +19 zł', 'newsletter', 'dostawa ekspresowa +15 zł'];
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const it = [T(24, 'Ubezpieczenie'), T(25, 'Subskrypcja'), T(26, 'Ekspresowa')];
	const walk = f >= T(27) && f < T(27, 'dalej') + 20;
	const hx = pv(v, 460, 700) + (walk ? Math.min(1, (f - T(27)) / 70) * pv(v, 260, 120) : 0);
	const str = prog(f, T(27, 'wybrał') - 4, 14);
	return (
		<g>
			<G x={pv(v, 1200, 960)} y={pv(v, 450, 360)} s={pk(f, T(23) - 4) * pv(v, 1, 0.85)}>
				<Win w={820} h={560} title="koszyk">
					{ITEMS.map((t, k) => (
						<G key={k} x={-350} y={-140 + k * 120}>
							{f >= it[k] - 4 && <Row text={t} p={prog(f, it[k], 8)} size={50} seed={3330 + k * 4} draw={prog(f, it[k] - 4, 10)} color={k === 1 ? C.ink : C.red} />}
						</G>
					))}
					<G x={180} y={210}>
						<Btn text="zapłać" size={56} press={f >= T(27, 'dalej') && f < T(27, 'dalej') + 6 ? 1 : 0} />
					</G>
				</Win>
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			<Hero x={hx} y={pv(v, FL, 1060)} s={pv(v, 1.3, 0.95)} seed={540} walk={walk ? f : undefined} mood="flat" arms={walk ? 'down' : 'point'} strings={[{c: Y, at: 'r', p: str}, {c: Y, at: 'l', p: str}]} />
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(28, 'rozpoznać');
	const b = T(29, 'Przed');
	const ahaEnd = T(29, 'okienka') + 4;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const showHero = f < q - 2 || f > ahaEnd;
	const un = (k: number) => 1 - prog(f, T(30, 'zaznaczone') + k * 10, 8);
	const snap = prog(f, T(30, 'sam') - 2, 16);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{showHero && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(30, 'sam') ? 'smile' : 'flat'} arms={f >= T(29) ? 'point' : 'down'} strings={[{c: Y, at: 'r', p: 1, snap}]} />}
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= T(29, 'przejrzyj') - 6 && (
				<G x={pv(v, 1260, 960)} y={pv(v, 420, 600)} s={pk(f, T(29, 'przejrzyj') - 6) * pv(v, 1, 0.8)}>
					<Win w={760} h={460} title="koszyk">
						{ITEMS.map((t, k) => (
							<G key={k} x={-330} y={-100 + k * 120}>
								<Row text={t} p={un(k)} size={48} seed={3350 + k * 4} dim={1 - un(k)} />
							</G>
						))}
					</Win>
				</G>
			)}
			{f >= T(30, 'pytanie') - 4 && (
				<G x={pv(v, 760, 960)} y={pv(v, 220, 320)} s={pk(f, T(30, 'pytanie') - 4) * pv(v, 1, 0.85)}>
					<Thought w={760} h={190} tail={pv(v, [-0.6, 1], [0, 1])}>
						<Txt text="czy zaznaczyłbym je sam?" x={0} y={20} size={70} color={C.red} draw={prog(f, T(30, 'czy') - 2, 16)} seed={3360} />
					</Thought>
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [60, 0, 1.06], [0, 0, 1.04]],
	[T(2) + 4, 0, [0, -20, 1.0], [0, 0, 1.0], 18],
	[T(3) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(7) + 4, 1, [0, 40, 1.04], [0, 30, 1.0], 18],
	[T(10) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(13) + 4, 2, [0, 20, 1.04], [0, 0, 1.02], 18],
	[T(15) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(18) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(23) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(27) + 4, 5, [80, 20, 1.06], [0, 20, 1.04], 24],
	[T(28) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(30) + 4, 6, [0, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(3), R0],
	[T(3) - 14, T(10), R1],
	[T(10) - 14, T(15), R2],
	[T(15) - 14, T(18), R3],
	[T(18) - 14, T(23), R4],
	[T(23) - 14, T(28), R5],
	[T(28) - 14, 99999, R6],
];
const HITS = [T(2, 'domyślna'), T(7, 'ogromna'), T(11, '82%'), T(14, 'okienko'), T(17, 'niemal'), T(28, 'rozpoznać'), T(30, 'sam')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="pl1_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={0} />}>
		{(f) => (
			<g>
				{ROOMS.map(([a, b, R], i) =>
					on(f, a, b) ? (
						<g key={i} transform={`translate(${i * RW} 0)`}>
							<R f={f} v={v} />
						</g>
					) : null,
				)}
			</g>
		)}
	</Stage>
);

export const Pl1: React.FC = () => (
	<WithCard card={<TrickCard i={0} />}>
		<Scene />
	</WithCard>
);
export const P1_KEEP = keepFrom(LINES, [18, 19, 20, 21, 22], null, P1_FRAMES);
export const P1S_SCENE = keepLen(P1_KEEP);
export const Pl1S: React.FC = () => (
	<ShortWithCta sceneFrames={P1S_SCENE} i={0}>
		<CutShort keep={P1_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
