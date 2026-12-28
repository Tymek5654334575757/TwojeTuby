// Zdanie 2: „ale nie musisz” (Guéguen i Pascual 2000; Carpenter 2013; Fillon i in. 2021). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nz2.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Bar, Say,
	CutShort, keepFrom, keepLen, RW, GREY, LIGHT, SC, FPS, WithCard, type Shot, Padlock, Slider, Sign, Heart, Row, Dots,
	VHead, TrickCard, ShortWithCta, Coin, Asker, RecTitle, StudyCards,
} from './zkit';

const T = makeT(LINES);
export const Z2_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: zachęta do odmowy ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = T(0, 'ale');
	return (
		<g>
			<G x={960} y={pv(v, 520, 560)} s={pk(f, 2) * pv(v, 1.6, 1.4)} r={swing(f, a, 6)}>
				<Padlock open={prog(f, a, 14)} />
			</G>
			<Txt text="zachęta do odmowy?" x={960} y={pv(v, 200, 220)} size={pv(v, 80, 72)} color={C.blue} draw={prog(f, T(0, 'zachęta') - 4, 14)} seed={5300} />
			<MarkTitle text="„ale nie musisz”" x={960} y={pv(v, 860, 900)} f={f} a={a} size={pv(v, 120, 100)} color={C.red} seed={5301} />
		</g>
	);
};

// ---------- pokój 1: centrum handlowe, prośba o monety ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(1, 'Francuscy');
	const ask = T(2, 'prosili');
	const free = T(4, 'ale');
	return (
		<g>
			<G x={pv(v, 1220, 960)} y={pv(v, 230, 160)} s={pv(v, 0.9, 0.75)}>
				<ExpCard year="2000" who="Nicolas Guéguen, Alexandre Pascual" f={f} a={card} out={ask - 4} w={720} />
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			{f >= T(1, 'centrum') - 6 && (
				<G x={pv(v, 520, 960)} y={pv(v, 200, 330)} s={pk(f, T(1, 'centrum') - 6) * pv(v, 1, 0.8)}>
					<Sign text="centrum handlowe" size={60} fill={SC[1]} />
				</G>
			)}
			{f < ask - 8 &&
				[0, 1, 2].map((k) => (
					<Other key={k} x={960 + ((((k * 520 + f * 5) % 1500) - 750) * pv(v, 1, 0.66))} y={pv(v, FL, 1060)} s={pv(v, 1.1, 0.85)} seed={5330 + k * 9} walk={f + k * 6} arms="down" hair={k === 1 ? 'long' : k === 2 ? 'bun' : undefined} coat={k === 0} mood="smile" />
				))}
			{f >= ask - 8 && (
				<g>
					<Other x={pv(v, 720, 720)} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={5310} arms="reach" mood="smile" hair="bun" />
					<Hero x={pv(v, 1220, 1200)} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={540} mood={f >= free ? 'smile' : 'flat'} arms="down" look={-0.6} />
					<G x={pv(v, 880, 850)} y={pv(v, 660, 880)} s={pk(f, ask + 10)}>
						<Coin d={70} text="?" seed={5311} />
					</G>
					<Say x={pv(v, 600, 760)} y={pv(v, 330, 480)} text="ma pan kilka monet na autobus?" size={pv(v, 56, 46)} tx={60} ty={110} draw={prog(f, ask - 4, 12)} seed={5312} />
				</g>
			)}
			{f >= T(3) - 2 && f < T(5) && (
				<Txt text={f >= T(4) ? 'połowa B' : 'połowa A'} x={pv(v, 1600, 1300)} y={pv(v, 140, 300)} size={64} color={GREY} seed={5316} />
			)}
			{f >= free - 4 && (
				<G x={pv(v, 1280, 960)} y={pv(v, 370, 650)} s={pk(f, free - 4) * pv(v, 1, 0.85)} r={-3}>
					<Say x={0} y={0} text="…ale może pan odmówić" size={pv(v, 62, 54)} tx={-80} ty={110} color={C.red} seed={5317} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: 10% kontra prawie 48% ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 920, 1000);
	const xa = pv(v, 640, 720);
	const xb = pv(v, 1280, 1200);
	const more = T(7, 'więcej');
	const pile = (n: number, x: number, a: number) =>
		Array.from({length: n}, (_, k) =>
			f >= a + k * 3 ? (
				<G key={k} x={x + (k % 3) * 30 - 30} y={pv(v, 240, 300) - Math.floor(k / 3) * 22} s={pk(f, a + k * 3) * 0.7}>
					<Coin d={80} text="" seed={5330 + k} />
				</G>
			) : null,
		);
	return (
		<g>
			<Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={5320} />
			<Asker f={f} from={T(5) - 14} to={T(5, '10%') - 8} x={xa} y={base} s={pv(v, 1.4, 1)} seed={5970} hair="bun">
				<G x={95} y={-170}>
					<Coin d={56} text="?" seed={5978} />
				</G>
			</Asker>
			<Asker f={f} from={T(5) + 2} to={T(6, 'prawie') - 8} x={xb} y={base} s={pv(v, 1.4, 1)} seed={5980} hair="bun">
				<G x={95} y={-170}>
					<Coin d={56} text="?" seed={5988} />
				</G>
			</Asker>
			{f >= T(6) - 6 && f < more - 6 && (
				<G x={xb} y={pv(v, 250, 330)} s={pk(f, T(6) - 6) * pv(v, 1, 0.8)}>
					<Say x={0} y={0} text="…ale nie musisz" size={62} tx={0} ty={110} color={C.red} seed={5990} />
				</G>
			)}
			<Bar x={xa} base={base} v={10} f={f} a={T(5, '10%') - 6} hMax={pv(v, 520, 420)} color={LIGHT} under="sama prośba" seed={5321} />
			<Bar x={xb} base={base} v={47.5} label="prawie 48%" f={f} a={T(6, 'prawie') - 6} hMax={pv(v, 520, 420)} color={Y} under="+ ale nie musisz" seed={5324} />
			{f >= more - 6 && pile(3, xa, more - 6)}
			{f >= more - 6 && pile(7, xb, more)}
			{f >= T(7, 'dwa') - 2 && (
				<G x={960} y={pv(v, 300, 420)} s={pk(f, T(7, 'dwa') - 2)}>
					<Stamp text="×2 więcej" rot={-8} s={pv(v, 1, 0.85)} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: dlaczego? wolność wyboru ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(8);
	const lock = T(9, 'ogranicza');
	const free = T(10, 'wolni');
	const open = prog(f, free, 14);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			{f < T(9) - 4 && <Hero x={pv(v, 760, 800)} y={pv(v, FL, 1060)} s={pv(v, 1.3, 0.95)} seed={540} mood="wow" arms="shrug" />}
			{f < T(9) + 4 && (
				<G x={pv(v, 1200, 1160)} y={pv(v, 520, 600)} s={pk(f, q - 2)} r={swing(f, q, 8)}>
					<Txt text="?" x={0} y={110} size={320} color={C.blue} seed={5340} />
				</G>
			)}
			{f >= T(9) - 4 && (
				<g>
					<Hero x={pv(v, 760, 800)} y={pv(v, FL, 1060)} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= free ? 'smile' : f >= lock ? 'worry' : 'flat'} arms={f >= T(10, 'przestajemy') ? 'down' : 'hips'} />
					{[0, 1].map((k) => (
						<G key={k} x={pv(v, 520, 600) + k * pv(v, 480, 400) + (k ? 1 : -1) * open * 120} y={pv(v, FL, 1060)}>
							<Rough shape={{t: 'rect', x: -20, y: -560, w: 40, h: 560}} o={{fill: GREY, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 6}} draw={prog(f, lock - 4 + k * 4, 10)} seed={5341 + k} />
						</G>
					))}
					{f >= lock - 4 && (
						<G x={pv(v, 1380, 1200)} y={pv(v, 420, 330)} s={pk(f, lock - 4) * pv(v, 1, 0.75)}>
							<Padlock open={open} s={1.2} />
						</G>
					)}
					{f >= T(10, 'przestajemy') - 4 && (
						<Txt text="obrona w dół" x={pv(v, 1380, 960)} y={pv(v, 700, 200)} size={66} color={C.red} draw={prog(f, T(10, 'przestajemy') - 4, 12)} seed={5345} />
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: przegląd badań i ostrożność ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const rev = T(12, '2013');
	const dbl = T(13, 'podwaja');
	const care = T(14, 'Uczciwie');
	const weak = T(15, 'słaby');
	return (
		<g>
			<Txt text="kolejne badania" x={960} y={pv(v, 130, 120)} size={70} color={GREY} draw={prog(f, T(11) + 4, 14)} seed={5350} />
			{f < T(12) + 2 && (
				<G x={960} y={pv(v, 540, 560)} s={pv(v, 1, 0.75)}>
					<StudyCards f={f} a={T(11) - 8} />
				</G>
			)}
			{f >= T(12) && f < care + 6 && (
				<G x={pv(v, 520, 960)} y={pv(v, 500, 400)} s={pv(v, 1.05, 0.72) * pk(f, T(12))}>
					<G x={-180} y={-180}>
						<Dots n={42} cols={7} gap={60} r={20} col={(i) => (i < 42 ? SC[1] : LIGHT)} draw={prog(f, T(12) + 4, Math.max(20, T(12, '42') - T(12)))} />
					</G>
					<Txt text="przegląd z 2013 roku" x={0} y={-230} size={58} seed={5351} />
					{f >= T(12, '42') - 4 && <Txt text="42 badania" x={0} y={250} size={66} color={C.red} seed={5352} />}
					{f >= T(12, 'ponad') - 4 && <Txt text="ponad 22 000 osób" x={0} y={330} size={58} color={GREY} draw={prog(f, T(12, 'ponad') - 4, 12)} seed={5353} />}
				</G>
			)}
			{f >= dbl - 4 && f < care + 6 && (
				<G x={pv(v, 1340, 960)} y={pv(v, 420, 820)} s={pk(f, dbl - 4) * pv(v, 1, 0.8)}>
					<Stamp text="zgoda ×2" rot={-6} />
				</G>
			)}
			{f >= care - 4 && (
				<G x={960} y={pv(v, 420, 420)} s={pk(f, care - 4) * pv(v, 1, 0.8)}>
					<Rough shape={{t: 'rect', x: -520, y: -150, w: 1040, h: 300}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={5355} />
					<Txt text="nowsza analiza, 2021" x={0} y={-50} size={72} seed={5356} />
					<Txt text="najlepsze badania: efekt słaby albo żaden" x={0} y={60} size={54} color={C.red} draw={prog(f, weak - 6, 16)} seed={5357} />
				</G>
			)}
			{f >= care && f < weak && (
				<Hero x={960} y={pv(v, 990, 1060)} s={pv(v, 1.05, 0.9)} seed={540} mood="flat" arms="shrug" look={Math.sin(f / 10)} />
			)}
			{f >= weak && (
				<G x={960} y={pv(v, 800, 820)} s={pk(f, weak)}>
					<Txt text="?" x={0} y={40} size={180} color={C.blue} seed={5358} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5 [tylko film]: wersje na co dzień ----------
const VER = ['decyzja należy do ciebie', 'nic nie musisz, tylko zobacz', 'zrezygnujesz w każdej chwili'];
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = [T(17), T(18), T(19)];
	const resp = T(20, 'szacunek');
	const lower = T(22, 'obniżyć');
	const vig = 90 - 70 * prog(f, lower - 4, 24);
	return (
		<g>
			<Txt text="wiele wersji" x={960} y={pv(v, 130, 120)} size={70} color={GREY} draw={prog(f, T(16) + 2, 14)} seed={5360} />
			{VER.map((t, k) =>
				f >= T(16) - 4 + k * 5 ? (
					<G key={k} x={pv(v, 760, 960)} y={pv(v, 280 + k * 150, 280 + k * 140)} s={pk(f, f >= a[k] - 4 ? a[k] - 4 : T(16) - 4 + k * 5) * pv(v, 1, 0.75)}>
						<Say x={0} y={0} w={f >= a[k] - 4 ? undefined : 260} text={f >= a[k] - 4 ? t : '…'} size={f >= a[k] - 4 ? 58 : 90} tx={-120} ty={110} seed={5361 + k * 3} />
					</G>
				) : null,
			)}
			{f >= T(16) - 6 && f < resp - 6 && (
				<Hero x={pv(v, 1480, 1230)} y={pv(v, 940, 1080)} s={pv(v, 1.4, 0.9)} seed={540} mood={f >= T(18) ? 'smile' : 'flat'} arms={f >= T(17) ? 'shrug' : 'down'} look={-0.8} />
			)}
			{f >= resp - 4 && (
				<G x={pv(v, 1500, 1260)} y={pv(v, 360, 820)} s={pk(f, resp - 4) * pv(v, 1, 0.7)}>
					<Heart s={1.2} fill={T(22) <= f ? LIGHT : C.red} />
					<Txt text="szacunek" x={0} y={140} size={60} seed={5370} />
				</G>
			)}
			{f >= T(22) - 4 && (
				<G x={pv(v, 1380, 960)} y={pv(v, 820, 900)} s={pk(f, T(22) - 4) * pv(v, 1, 0.85)}>
					<Slider w={500} v={vig} label="czujność" color={C.red} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(23, 'rozpoznać');
	const b = T(24, 'Gdy');
	const ahaEnd = T(24, 'zapytaj') + 4;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const ask = T(24, 'czego');
	const choice = T(25, 'prawdziwy');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > ahaEnd) && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= choice ? 'smile' : 'flat'} arms={f >= ask ? 'hips' : 'down'} />}
			<RecTitle f={f} a={T(23) - 6} b={b - 1} v={v} />
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= ask - 6 && (
				<G x={pv(v, 1180, 960)} y={pv(v, 300, 300)} s={pk(f, ask - 6) * pv(v, 1, 0.8)}>
					<Thought w={780} h={210} tail={pv(v, [-0.7, 1], [0, 1])}>
						<Txt text="a czego by chciał?" x={0} y={24} size={84} color={C.red} draw={prog(f, ask - 4, 16)} seed={5380} />
					</Thought>
				</G>
			)}
			{f >= choice - 6 && (
				<G x={pv(v, 1180, 960)} y={pv(v, 620, 620)} s={pk(f, choice - 6) * pv(v, 1, 0.85)}>
					<G x={-260} y={0}>
						<Row text="tak" p={0} size={70} seed={5381} />
					</G>
					<G x={80} y={0}>
						<Row text="nie" p={0} size={70} seed={5384} />
					</G>
					<Txt text="prawdziwy wybór" x={0} y={130} size={60} color={SC[3]} draw={prog(f, choice, 12)} seed={5387} />
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.05], [0, 0, 1.04]],
	[T(0, 'ale') + 20, 0, [0, 20, 1.0], [0, 0, 1.0], 20],
	[T(1) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(4, 'ale') + 4, 1, [80, 40, 1.06], [0, 40, 1.03], 24],
	[T(5) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(8) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(10) + 4, 3, [100, 20, 1.05], [0, 20, 1.03], 24],
	[T(11) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(23) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(25) + 4, 6, [120, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(1), R0],
	[T(1) - 14, T(5), R1],
	[T(5) - 14, T(8), R2],
	[T(8) - 14, T(11), R3],
	[T(11) - 14, T(16), R4],
	[T(16) - 14, T(23), R5],
	[T(23) - 14, 99999, R6],
];
const HITS = [T(0, 'ale'), T(4, 'ale'), T(6, 'prawie'), T(7, 'dwa'), T(10, 'wolni'), T(13, 'podwaja'), T(23, 'rozpoznać')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage beat v={v} lines={LINES} vo="nz2_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={1} />}>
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

export const Z2: React.FC = () => (
	<WithCard card={<TrickCard i={1} />}>
		<Scene />
	</WithCard>
);
export const Z2_KEEP = keepFrom(LINES, [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22], null, Z2_FRAMES);
export const Z2S_SCENE = keepLen(Z2_KEEP);
export const Z2S: React.FC = () => (
	<ShortWithCta sceneFrames={Z2S_SCENE} i={1}>
		<CutShort keep={Z2_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
export const Z2V: React.FC = () => <Scene v />;
