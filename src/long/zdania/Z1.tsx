// Zdanie 1: „bo” (Langer, Blank i Chanowitz 1978, kserokopiarka). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nz1.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, Stamp, Floor, Thought, Bar, Say,
	CutShort, keepFrom, keepLen, RW, GREY, LIGHT, SC, FPS, WithCard, type Shot,
	VHead, TrickCard, ShortWithCta, Copier, Sheet, Asker, RecTitle,
} from './zkit';

const T = makeT(LINES);
export const Z1_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: jedno słowo ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const bo = T(0, 'bo');
	const p = pk(f, bo - 4);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			<Other x={pv(v, 400, 590)} y={pv(v, FL, 1060)} s={pv(v, 1.35, 0.9)} seed={5104} arms="reach" mood="smile" hair="long" />
			<Hero x={pv(v, 1540, 1330)} y={pv(v, FL, 1060)} s={pv(v, 1.35, 0.9)} seed={540} mood={f >= bo ? 'wow' : 'flat'} arms="down" look={-0.6} />
			<Txt text="pierwsze słowo" x={960} y={pv(v, 200, 220)} size={pv(v, 90, 80)} color={GREY} draw={prog(f, -8, 12)} seed={5100} />
			{f >= bo - 4 && (
				<G x={960} y={pv(v, 560, 600)} s={p * pv(v, 1.5, 1.3)} r={swing(f, bo, 6)}>
					<Rough shape={{t: 'path', d: 'M -200 -150 L 200 -150 L 200 90 L 20 90 L -70 170 L -60 90 L -200 90 Z'}} o={{fill: Y, fillStyle: 'hachure', hachureGap: 12, strokeWidth: 9}} seed={5101} />
					<Txt text="bo" x={0} y={34} size={210} color={C.red} seed={5102} />
				</G>
			)}
			{f >= T(0, 'niewinnie') - 4 && f < bo && <Txt text="niewinne?" x={960} y={pv(v, 560, 600)} size={110} color={C.blue} draw={prog(f, T(0, 'niewinnie') - 4, 10)} seed={5103} />}
		</g>
	);
};

// ---------- pokój 1: biblioteka, kolejka do ksero ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(1, '1978');
	const lib = T(1) + 6;
	const place = T(1, 'bibliotece');
	const first = T(1, 'zrobiła');
	const come = T(2, 'Ktoś');
	const ask = T(2, 'prosił');
	const walk = f >= come && f < come + 70;
	const ox = pv(v, 1620, 1380) - Math.min(1, Math.max(0, f - come) / 70) * pv(v, 360, 200);
	return (
		<g>
			<G x={pv(v, 1200, 960)} y={pv(v, 250, 180)} s={pv(v, 0.9, 0.75)}>
				<ExpCard year="1978" who="Ellen Langer, Arthur Blank, Benzion Chanowitz" f={f} a={card} out={come - 4} w={960} />
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			{f >= lib - 8 && (
				<G x={pv(v, 560, 640)} y={pv(v, FL, 1060)} s={pk(f, lib - 8) * pv(v, 1, 0.8)}>
					<Copier flash={Math.max(0, Math.sin(f / 4)) * prog(f, lib, 6)} />
					{f >= place - 4 && <Txt text="biblioteka, Nowy Jork" x={0} y={70} size={56} color={GREY} draw={prog(f, place - 4, 10)} seed={5110} />}
				</G>
			)}
			{f >= first && <Hero walk={f < first + 24 ? f : undefined} x={pv(v, 880, 860) + (1 - prog(f, first, 24)) * pv(v, 700, 500)} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={540} mood="flat" arms="hold" look={-0.6} />}
			{f >= come - 10 && (
				<Other x={ox} y={pv(v, FL, 1060)} s={pv(v, 1.15, 0.85)} seed={5115} walk={walk ? f : undefined} flip arms={f >= ask ? 'reach' : 'hold'} hair="long" mood="smile">
					<G x={-90} y={-170}>
						<Sheet w={70} seed={5116} />
					</G>
				</Other>
			)}
			{f >= ask - 4 && <Say x={pv(v, 1260, 1160)} y={pv(v, 400, 520)} text="mogę pierwszy?" size={pv(v, 64, 56)} tx={100} ty={110} draw={prog(f, ask - 4, 10)} seed={5117} />}
		</g>
	);
};

// ---------- pokój 2: trzy wersje prośby ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 940, 1000);
	const xs = pv(v, [480, 960, 1440], [600, 960, 1320]);
	const a = [T(3, '60%'), T(4, '94%'), T(9, '93%')];
	const said = ['mogę pierwszy?', '…bo się spieszę', '…bo muszę zrobić kopie'];
	const sayA = [T(3) - 4, T(4, 'prawdziwy') - 4, T(6, 'bo') - 4];
	const none = T(7, 'żaden');
	const same = T(10, 'Prawie');
	return (
		<g>
			<Rough shape={{t: 'line', x1: pv(v, 260, 440), y1: base, x2: pv(v, 1660, 1480), y2: base}} o={{strokeWidth: 6}} seed={5120} />
			{[0, 1, 2].map((k) =>
				f >= sayA[k] && f < (k === 2 ? T(9, '93%') - 8 : T(9)) ? (
					<G key={k} x={pv(v, xs[k], [700, 960, 1180][k])} y={pv(v, [180, 180, 330][k], 140 + k * 110)} s={pk(f, sayA[k]) * pv(v, 1, 0.82)}>
						<Say x={0} y={0} text={said[k]} size={pv(v, 52, 50)} tx={0} ty={100} color={k === 2 ? C.red : C.ink} seed={5121 + k * 3} />
					</G>
				) : null,
			)}
			{[0, 1, 2].map((k) => (
				<Asker key={k} f={f} from={sayA[k]} to={a[k] - 8} x={xs[k]} y={base} s={pv(v, 1.25, 0.95)} seed={5900 + k * 9} hair={k === 1 ? 'long' : k === 2 ? 'bun' : undefined}>
					<G x={95} y={-170}>
						<Sheet w={66} seed={5907 + k * 9} />
					</G>
				</Asker>
			))}
			{[60, 94, 93].map((val, k) => (
				<Bar key={k} x={xs[k]} base={base} v={val} f={f} a={a[k] - 6} hMax={pv(v, 500, 420)} color={k === 0 ? LIGHT : k === 1 ? SC[1] : Y} under={['bez powodu', 'prawdziwy powód', 'pusty powód'][k]} seed={5130 + k * 3} />
			))}
			{f >= none - 2 && f < T(9) + 4 && (
				<G x={pv(v, xs[2] + 20, xs[2] - 70)} y={pv(v, base - 90, base - 70)} s={pk(f, none - 2)}>
					<Stamp text="żaden powód" rot={-8} s={pv(v, 0.9, 0.66)} />
				</G>
			)}
			{f >= same - 4 && (
				<G x={(xs[1] + xs[2]) / 2} y={pv(v, 330, 480)} s={pk(f, same - 4)}>
					<Txt text="≈" x={0} y={0} size={170} color={C.red} seed={5140} />
				</G>
			)}
			{f >= T(11, 'bo') - 4 && (
				<G x={xs[2]} y={pv(v, 250, 420)} s={pk(f, T(11, 'bo') - 4)} r={swing(f, T(11, 'bo'), 8)}>
					<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 170}} o={{fill: Y, fillStyle: 'solid', strokeWidth: 7}} seed={5141} />
					<Txt text="bo" x={0} y={30} size={110} color={C.red} seed={5142} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: duża prośba (20 stron) ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const big = T(13, '20');
	const stop = T(13, 'przestał');
	const base = pv(v, 940, 1000);
	const xa = pv(v, 660, 720);
	const xb = pv(v, 1260, 1200);
	const n = Math.min(20, 1 + Math.floor(19 * prog(f, T(13, 'duża'), Math.max(20, big - T(13, 'duża')))));
	const ear = T(15, 'Przy');
	return (
		<g>
			<Txt text="drugi wynik" x={960} y={pv(v, 150, 120)} size={pv(v, 80, 70)} color={GREY} draw={prog(f, T(12) + 4, 14)} seed={5150} />
			{f < ear && (
				<G x={960 - prog(f, stop - 6, 12) * 60} y={pv(v, 620, 580) + prog(f, stop - 6, 12) * -200} s={pv(v, 1.35, 1) * (1 - 0.35 * prog(f, stop - 6, 12))}>
					{Array.from({length: n}, (_, k) => (
						<G key={k} x={(k % 2 ? 6 : -6) + Math.sin(k) * 10} y={-k * 9}>
							<Sheet w={150} seed={5151 + k} lines={2} />
						</G>
					))}
					{f < T(13, 'duża') && <Txt text="mała prośba: 93%" x={0} y={-170} size={90} color={SC[3]} draw={prog(f, T(12) - 4, 12)} seed={5174} />}
					{f >= T(13, 'duża') && n > 1 && <Txt text={`${n} ${n < 5 ? 'strony' : 'stron'}`} x={150} y={-40} size={96} color={C.red} anchor="start" seed={5175} />}
				</G>
			)}
			{f >= stop - 6 && f < ear && (
				<g>
					<Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={5176} />
					<Asker f={f} from={stop - 6} to={T(14, '24%') - 8} x={xa} y={base} s={pv(v, 1.2, 0.95)} seed={5930} />
					<Asker f={f} from={stop} to={T(14, 'dokładnie') - 8} x={xb} y={base} s={pv(v, 1.2, 0.95)} seed={5940} hair="bun" />
					<Bar x={xa} base={base} v={24} f={f} a={T(14, '24%') - 6} hMax={pv(v, 500, 420)} color={LIGHT} under="bez powodu" seed={5177} />
					<Bar x={xb} base={base} v={24} f={f} a={T(14, 'dokładnie') - 6} hMax={pv(v, 500, 420)} color={Y} under="pusty powód" seed={5180} />
				</g>
			)}
			{f >= ear - 1 && (
				<g>
					<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
					<Hero x={pv(v, 620, 960)} y={pv(v, FL, 1060)} s={pv(v, 1.35, 1)} seed={540} mood="flat" arms="down" look={0.4} />
					<G x={pv(v, 1200, 960)} y={pv(v, 400, 330)} s={pk(f, ear) * pv(v, 1, 0.85)}>
						<Thought w={720} h={220} tail={pv(v, [-0.7, 1], [0, 1])}>
							<Txt text="powód? jest" x={-40} y={24} size={80} draw={prog(f, ear + 6, 14)} seed={5185} />
							{f >= T(16, 'jest') && <Rough shape={{t: 'lpath', pts: [[170, 0], [200, 34], [256, -34]]}} o={{stroke: SC[3], strokeWidth: 10}} draw={prog(f, T(16, 'jest'), 8)} seed={5186} />}
						</Thought>
					</G>
				</g>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: „bo” na co dzień ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = [T(18), T(19)];
	const real = T(20, 'prawdziwy');
	const sound = T(21, 'dźwięk');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			<Other x={pv(v, 1460, 1260)} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={5190} flip coat arms={f >= q[1] ? 'point' : 'hold'} mood="smile" />
			<Hero x={pv(v, 460, 700)} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={540} mood={f >= sound ? 'wow' : 'flat'} arms="down" look={0.6} />
			{f >= q[0] - 4 && (
				<G x={pv(v, 1060, 960)} y={pv(v, 260, 260)} s={pk(f, q[0] - 4) * pv(v, 1, 0.78)}>
					<Say x={0} y={0} text="proszę podpisać, bo taka jest procedura" size={56} tx={180} ty={110} seed={5191} />
				</G>
			)}
			{f >= q[1] - 4 && (
				<G x={pv(v, 1060, 960)} y={pv(v, 460, 470)} s={pk(f, q[1] - 4) * pv(v, 1, 0.78)}>
					<Say x={0} y={0} text="załatwmy to dziś, bo tak będzie lepiej" size={56} tx={180} ty={110} seed={5195} />
				</G>
			)}
			{f >= T(17) - 4 && <Txt text="na co dzień" x={960} y={pv(v, 110, 120)} size={70} color={GREY} draw={prog(f, T(17) - 2, 10)} seed={5199} />}
			{f >= real - 4 && (
				<G x={pv(v, 1060, 960)} y={pv(v, 680, 700)} s={pk(f, real - 4) * pv(v, 1, 0.8)}>
					<Txt text="po „bo”: powód" x={0} y={0} size={72} color={SC[3]} seed={5200} />
					{f >= sound - 4 && <Txt text="…albo tylko dźwięk" x={0} y={90} size={72} color={C.red} draw={prog(f, sound - 4, 12)} seed={5201} />}
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5: jak to rozpoznać ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(22, 'rozpoznać');
	const b = T(23, 'Gdy');
	const ahaEnd = T(23, 'zatrzymaj') + 4;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const stop = T(23, 'zatrzymaj');
	const look = prog(f, T(23, 'po') - 4, 14);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > ahaEnd) && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(24) ? 'smile' : 'flat'} arms={f >= stop ? 'point' : 'down'} />}
			<RecTitle f={f} a={T(22) - 6} b={b - 1} v={v} />
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= b && (
				<G x={pv(v, 1220, 960)} y={pv(v, 330, 300)} s={pk(f, b) * pv(v, 1, 0.8)}>
					<Rough shape={{t: 'rect', x: -380, y: -90, w: 760, h: 180}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 7}} seed={5210} />
					<Txt text="bo" x={-250} y={36} size={110} color={C.red} seed={5211} />
					<Txt text="…" x={60} y={36} size={110} seed={5212} />
					{look > 0 && (
						<G x={60 + 40 * Math.sin(f / 10)} y={0}>
							<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 150}} o={{stroke: C.blue, strokeWidth: 9}} draw={look} seed={5213} />
							<Rough shape={{t: 'line', x1: 52, y1: 52, x2: 120, y2: 120}} o={{stroke: C.blue, strokeWidth: 14}} draw={look} seed={5214} />
						</G>
					)}
				</G>
			)}
			{f >= T(24) - 4 && (
				<G x={pv(v, 1220, 960)} y={pv(v, 640, 600)} s={pk(f, T(24) - 4) * pv(v, 1, 0.8)}>
					<Txt text="powód" x={-160} y={0} size={86} color={SC[3]} seed={5215} />
					<Txt text="czy" x={60} y={0} size={70} color={GREY} seed={5216} />
					{f >= T(24, 'dźwięk') - 4 && <Txt text="dźwięk?" x={250} y={0} size={86} color={C.red} draw={prog(f, T(24, 'dźwięk') - 4, 10)} seed={5217} />}
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.05], [0, 0, 1.04]],
	[T(0, 'bo') + 20, 0, [0, 20, 1.0], [0, 0, 1.0], 20],
	[T(1) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(2, 'prosił') + 4, 1, [140, 40, 1.08], [60, 60, 1.04], 24],
	[T(3) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(6) + 4, 2, [100, 20, 1.04], [0, 0, 1.0], 24],
	[T(10) + 4, 2, [0, 0, 1.0], [0, 0, 1.0], 20],
	[T(12) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(15) + 2, 3, [0, 20, 1.04], [0, 0, 1.02], 18],
	[T(17) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(22) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(24) + 4, 5, [120, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(1), R0],
	[T(1) - 14, T(3), R1],
	[T(3) - 14, T(12), R2],
	[T(12) - 14, T(17), R3],
	[T(17) - 14, T(22), R4],
	[T(22) - 14, 99999, R5],
];
const HITS = [T(0, 'bo'), T(4, '94%'), T(7, 'żaden'), T(9, '93%'), T(13, 'przestał'), T(22, 'rozpoznać')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage beat v={v} lines={LINES} vo="nz1_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={0} />}>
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

export const Z1: React.FC = () => (
	<WithCard card={<TrickCard i={0} />}>
		<Scene />
	</WithCard>
);
export const Z1_KEEP = keepFrom(LINES, [1, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], null, Z1_FRAMES);
export const Z1S_SCENE = keepLen(Z1_KEEP);
export const Z1S: React.FC = () => (
	<ShortWithCta sceneFrames={Z1S_SCENE} i={0}>
		<CutShort keep={Z1_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
export const Z1V: React.FC = () => <Scene v />;
