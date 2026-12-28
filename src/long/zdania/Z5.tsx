// Zdanie 5: „ale to nie wszystko” (Burger 1986, stoisko z ciastkami). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nz5.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Floor, Thought, Bar, Say,
	CutShort, keepFrom, keepLen, RW, GREY, LIGHT, SC, FPS, WithCard, type Shot, PriceTag, Gift, Win, Clock, Sign,
	VHead, TrickCard, ShortWithCta, Cupcake, Biscuit, Coin, Asker, RecTitle,
} from './zkit';

const T = makeT(LINES);
export const Z5_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: telezakupy ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = T(0, 'ale');
	return (
		<g>
			{[0, 1, 2].map((k) =>
				f >= k * 9 - 10 ? (
					<G key={k} x={960 + (k - 1) * pv(v, 360, 260)} y={pv(v, 680, 690) - (k === 1 ? 40 : 0) - Math.abs(Math.sin(f / 9 + k)) * 24} s={pk(f, k * 9 - 10) * pv(v, 1.6, 1.15)} r={swing(f, k * 9 - 10, 8)}>
						<Gift w={200} color={SC[k]} />
					</G>
				) : null,
			)}
			{f >= T(0, 'telezakupów') - 4 && <Txt text="z telezakupów" x={960} y={pv(v, 200, 220)} size={80} color={GREY} draw={prog(f, T(0, 'telezakupów') - 4, 12)} seed={5600} />}
			<MarkTitle text="„ale to nie wszystko”" x={960} y={pv(v, 880, 920)} f={f} a={a} size={pv(v, 110, 86)} color={C.red} seed={5601} />
		</g>
	);
};

// Stół ze stoiskiem; (0,0) = środek blatu.
const Table: React.FC<{w?: number; seed?: number}> = ({w = 700, seed = 5610}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: 0, w, h: 40}} o={{fill: '#C99A6B', fillStyle: 'hachure', hachureGap: 9, strokeWidth: 6}} seed={seed} />
		<Rough shape={{t: 'line', x1: -w / 2 + 40, y1: 40, x2: -w / 2 + 40, y2: 260}} o={{strokeWidth: 7}} seed={seed + 1} />
		<Rough shape={{t: 'line', x1: w / 2 - 40, y1: 40, x2: w / 2 - 40, y2: 260}} o={{strokeWidth: 7}} seed={seed + 2} />
	</g>
);

// ---------- pokój 1: stoisko na uczelni ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(1, '1986');
	const stall = T(1, 'stoisko');
	const noP = T(2, 'bez');
	return (
		<g>
			<G x={pv(v, 1220, 960)} y={pv(v, 230, 160)} s={pv(v, 0.9, 0.75)}>
				<ExpCard year="1986" who="Jerry Burger" f={f} a={card} out={T(2) - 4} w={600} />
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL + 260 - 260, 1060)} />
			{f >= T(1) - 2 && (
				<g>
					<Other x={pv(v, 1260, 1240)} y={pv(v, FL, 1060)} s={pv(v, 1.15, 0.9)} seed={5615} arms="hold" mood="smile" hair="long" />
					<G x={pv(v, 820, 820)} y={pv(v, FL - 260, 1060 - 220)} s={pk(f, T(1) - 2) * pv(v, 1, 0.85)}>
						<Table />
						{[-220, 0, 220].map((x, k) => (
							<G key={k} x={x} y={0} s={0.7 * pk(f, T(1) + 14 + k * 12)}>
								<Cupcake seed={5620 + k * 3} />
							</G>
						))}
					</G>
					<G x={pv(v, 540, 640)} y={pv(v, 300, 380)} s={pk(f, stall) * pv(v, 1, 0.8)} r={-4}>
						<Sign text="ciastka" size={64} fill={SC[0]} color={C.ink} />
					</G>
				</g>
			)}
			{f >= noP - 4 && (
				<G x={pv(v, 1400, 1250)} y={pv(v, 400, 460)} s={pk(f, noP - 4) * pv(v, 1, 0.8)} r={8}>
					<PriceTag text="? $" w={200} size={80} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: dwie wersje oferty ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const xa = pv(v, 560, 960);
	const xb = pv(v, 1360, 960);
	const ya = pv(v, 520, 330);
	const yb = pv(v, 520, 880);
	const s = pv(v, 1, 0.72);
	const aA = T(3);
	const aB = T(4);
	const more = T(5, 'ale');
	const drop = prog(f, T(5, 'dwa') - 4, 14);
	const same = T(6, 'dokładnie');
	return (
		<g>
			{f >= aA - 6 && (
				<G x={xa} y={ya} s={s * pk(f, aA - 6)}>
					<Txt text="wersja A" x={0} y={-300} size={64} color={GREY} seed={5630} />
					<G x={-80} y={80}>
						<Cupcake s={0.9} seed={5631} />
					</G>
					<G x={70} y={50}>
						<Biscuit seed={5634} />
					</G>
					<G x={150} y={60}>
						<Biscuit seed={5636} />
					</G>
					<G x={0} y={190} r={-4}>
						<PriceTag text="75 centów" w={300} size={64} />
					</G>
				</G>
			)}
			{f >= aB - 6 && (
				<G x={xb} y={yb} s={s * pk(f, aB - 6)}>
					<Txt text="wersja B" x={0} y={-300} size={64} color={GREY} seed={5640} />
					<G x={-80} y={80}>
						<Cupcake s={0.9} seed={5641} />
					</G>
					{drop > 0 && (
						<g>
							<G x={70} y={50 - (1 - drop) * 300} o={drop}>
								<Biscuit seed={5644} />
							</G>
							<G x={150} y={60 - (1 - drop) * 360} o={drop}>
								<Biscuit seed={5646} />
							</G>
						</g>
					)}
					<G x={0} y={190} r={4}>
						<PriceTag text="75 centów" w={300} size={64} />
					</G>
					{f >= more - 4 && (
						<G x={40} y={-170} s={pk(f, more - 4)} r={-4}>
							<Say x={0} y={0} text="ale to nie wszystko!" size={58} tx={-80} ty={110} color={C.red} seed={5648} />
						</G>
					)}
				</G>
			)}
			{f >= same - 4 && (
				<G x={960} y={pv(v, 520, 600)} s={pk(f, same - 4)}>
					<Txt text="=" x={0} y={40} size={180} color={C.red} seed={5650} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: 40% kontra 73% ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 920, 1000);
	const xa = pv(v, 640, 720);
	const xb = pv(v, 1280, 1200);
	return (
		<g>
			<Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={5660} />
			{[0, 1].map((k) => (
				<Asker key={k} f={f} from={T(7) - 24 + k * 6} to={(k ? T(8, '73%') : T(7, '40%')) - 8} x={k ? xb : xa} y={base} s={pv(v, 1.4, 1)} seed={6200 + k * 12} hair={k ? 'long' : undefined}>
					<G x={100} y={-130} s={0.42}>
						<Cupcake seed={6230 + k * 4} />
					</G>
				</Asker>
			))}
			<Bar x={xa} base={base} v={40} f={f} a={T(7, '40%') - 6} hMax={pv(v, 600, 520)} color={LIGHT} under="wszystko od razu" seed={5661} />
			<Bar x={xb} base={base} v={73} f={f} a={T(8, '73%') - 6} hMax={pv(v, 600, 520)} color={Y} under="„ale to nie wszystko”" seed={5664} />
		</g>
	);
};

// ---------- pokój 4: ustępstwo za ustępstwo ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(9);
	const give = T(10, 'ustępstwo');
	const back = T(11, 'tym');
	const g1 = prog(f, give - 10, 20);
	const g2 = prog(f, back - 6, 20);
	const sx = pv(v, 1420, 1260);
	const hx = pv(v, 500, 660);
	return (
		<g>
			{f < T(10) - 2 && (
				<G x={960} y={pv(v, 420, 520)} s={pk(f, q - 2)} r={swing(f, q, 8)}>
					<Txt text="?" x={0} y={110} size={320} color={C.blue} seed={5670} />
				</G>
			)}
			{f >= T(9) - 16 && (
				<g>
					<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
					<Other x={sx} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={5671} arms="reach" mood="smile" hair="long" flip />
					<Hero x={hx} y={pv(v, FL, 1060)} s={pv(v, 1.2, 0.9)} seed={540} arms={f >= back ? 'reach' : 'down'} mood={f >= give ? 'smile' : 'flat'} />
					<G x={sx - 150 - g1 * (sx - hx - 310)} y={pv(v, 590, 790) - Math.sin(g1 * Math.PI) * 120} s={0.6}>
						<Gift w={160} color={SC[0]} />
					</G>
					{f >= back - 6 && (
						<G x={hx + 120 + g2 * (sx - hx - 280)} y={pv(v, 580, 780) - Math.sin(g2 * Math.PI) * 120} s={0.8}>
							<Coin d={90} text="$" seed={5672} />
						</G>
					)}
					{f >= give - 4 && <Txt text="ustępstwo" x={sx - 120} y={pv(v, 260, 420)} size={72} color={C.red} draw={prog(f, give - 4, 12)} seed={5673} />}
					{f >= back - 4 && <Txt text="odwzajemnienie" x={hx + 120} y={pv(v, 260, 300)} size={72} color={SC[3]} draw={prog(f, back - 4, 12)} seed={5674} />}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 5 [tylko film]: reklamy i szybkie decyzje ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const wait = T(12, 'zaczekaj');
	const free = T(12, 'gratis');
	const quick = T(13, 'szybka');
	const small = T(13, 'niewielka');
	return (
		<g>
			{f < T(13) + 4 && (
				<G x={960} y={pv(v, 500, 520)} s={pk(f, T(12) - 4) * pv(v, 1, 0.75)}>
					<Win w={1000} h={600} title="telezakupy">
						{f >= wait - 4 && (
							<G x={-200} y={-80} s={pk(f, wait - 4)}>
								<Say x={0} y={0} text="ale zaczekaj!" size={70} tx={-60} ty={110} color={C.red} seed={5680} />
							</G>
						)}
						{[0, 1, 2].map((k) =>
							f >= free - 10 + k * 6 ? (
								<G key={k} x={160 + k * 110} y={200 - k * 40} s={0.55 * pk(f, free - 10 + k * 6)}>
									<Gift w={200} color={SC[k]} />
								</G>
							) : null,
						)}
						{f >= free && <Txt text="+ gratis" x={270} y={-120} size={72} color={C.red} draw={prog(f, free, 10)} seed={5681} />}
					</Win>
				</G>
			)}
			{f >= T(13) - 4 && (
				<g>
					<Txt text="działa najlepiej, gdy:" x={960} y={pv(v, 160, 140)} size={76} color={GREY} draw={prog(f, T(13) - 4, 14)} seed={5682} />
					{f >= T(13) && (
						<G x={pv(v, 640, 960)} y={pv(v, 500, 420)} s={pk(f, T(13)) * pv(v, 1.25, 0.85)}>
							<Clock r={120} h={3} m={(f - T(13)) * 3} bells={false} />
							<Txt draw={prog(f, quick - 4, 10)} text="szybka decyzja" x={0} y={210} size={64} seed={5683} />
						</G>
					)}
					{f >= small - 4 && (
						<G x={pv(v, 1280, 960)} y={pv(v, 500, 800)} s={pk(f, small - 4) * pv(v, 1.25, 0.85)}>
							<Coin d={150} text="mało" seed={5684} />
							<Txt text="mała kwota" x={0} y={170} size={64} seed={5685} />
						</G>
					)}
					{f >= T(14, 'planowaliśmy') - 4 && <Txt text="kupujemy, czego nie planowaliśmy" x={960} y={pv(v, 900, 1000)} size={pv(v, 66, 52)} color={C.red} draw={prog(f, T(14, 'planowaliśmy') - 4, 14)} seed={5686} />}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(15, 'rozpoznać');
	const b = T(16, 'Gdy');
	const ahaEnd = T(16, 'połącz') + 2;
	const hx = pv(v, 480, 960);
	const hy = pv(v, FL, 1060);
	const join = prog(f, T(16, 'połącz'), 20);
	const ask = T(17, 'czy');
	const ox = pv(v, 1220, 960);
	const oy = pv(v, 460, 380);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > ahaEnd) && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= ask ? 'smile' : 'flat'} arms={f >= T(16, 'połącz') ? 'point' : 'down'} />}
			<RecTitle f={f} a={T(15) - 6} b={b - 1} v={v} />
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= b && f < ask && (
				<G x={ox} y={oy} s={pv(v, 1, 0.75)}>
					{[0, 1, 2].map((k) =>
						f >= b + k * 12 ? (
							<G key={k} x={(k - 1) * 260 * (1 - join)} y={0} s={pk(f, b + k * 12) * (1 - 0.35 * join)}>
								<Gift w={180} color={SC[k]} />
							</G>
						) : null,
					)}
					{join > 0 && <Rough shape={{t: 'rect', x: -200, y: -190, w: 400, h: 230}} o={{stroke: C.red, strokeWidth: 8}} draw={join} seed={5690} />}
					{join > 0.5 && <Txt text="1 oferta" x={0} y={110} size={70} color={C.red} seed={5691} />}
				</G>
			)}
			{f >= ask - 6 && (
				<G x={ox} y={oy - pv(v, 40, 0)} s={pk(f, ask - 6) * pv(v, 1, 0.8)}>
					<Thought w={860} h={220} tail={pv(v, [-0.7, 1], [0, 1])}>
						<Txt text="kupiłbym to jako jedną ofertę?" x={0} y={24} size={66} color={C.red} draw={prog(f, ask - 2, 18)} seed={5692} />
					</Thought>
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
	[T(3) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(5) + 4, 2, [160, 0, 1.06], [0, 120, 1.04], 24],
	[T(6) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(7) - 4, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(9) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(12) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(15) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(17) + 4, 6, [120, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(1), R0],
	[T(1) - 14, T(3), R1],
	[T(3) - 14, T(7) - 6, R2],
	[T(7) - 20, T(9), R3],
	[T(9) - 14, T(12), R4],
	[T(12) - 14, T(15), R5],
	[T(15) - 14, 99999, R6],
];
const HITS = [T(0, 'ale'), T(5, 'ale'), T(8, '73%'), T(10, 'ustępstwo'), T(15, 'rozpoznać'), T(16, 'połącz')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage beat v={v} lines={LINES} vo="nz5_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={4} />}>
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

export const Z5: React.FC = () => (
	<WithCard card={<TrickCard i={4} />}>
		<Scene />
	</WithCard>
);
export const Z5_KEEP = keepFrom(LINES, [12, 13, 14], null, Z5_FRAMES);
export const Z5S_SCENE = keepLen(Z5_KEEP);
export const Z5S: React.FC = () => (
	<ShortWithCta sceneFrames={Z5S_SCENE} i={4}>
		<CutShort keep={Z5_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
export const Z5V: React.FC = () => <Scene v />;
