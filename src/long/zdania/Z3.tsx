// Zdanie 3: „nawet grosz pomoże” (Cialdini i Schroeder 1976, Amerykańskie Towarzystwo do Walki z Rakiem). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nz3.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Bar, Say,
	CutShort, keepFrom, keepLen, RW, GREY, LIGHT, SC, FPS, WithCard, type Shot, House, Win, Btn, Clock, Bill,
	VHead, TrickCard, ShortWithCta, Coin, CanBox, Asker, RecTitle,
} from './zkit';

const T = makeT(LINES);
export const Z3_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: mała kwota ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = T(0, 'nawet');
	return (
		<g>
			<G x={960} y={pv(v, 480, 520)} s={pk(f, 2) * pv(v, 2.4, 2.1)} r={swing(f, 2, 8)}>
				<Coin d={130} text="1 gr" seed={5400} />
			</G>
			<MarkTitle text="„nawet grosz pomoże”" x={960} y={pv(v, 860, 900)} f={f} a={a} size={pv(v, 110, 88)} color={C.red} seed={5401} />
		</g>
	);
};

// ---------- pokój 1: od drzwi do drzwi ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(1, '1976');
	const door = T(1, 'chodzili');
	const walkA = T(1, 'zbierali');
	const hx = pv(v, 360, 560) + prog(f, walkA - 20, 90) * pv(v, 800, 400);
	const extra = T(3, 'nawet');
	return (
		<g>
			<G x={pv(v, 1220, 960)} y={pv(v, 230, 160)} s={pv(v, 0.9, 0.75)}>
				<ExpCard year="1976" who="Robert Cialdini, David Schroeder" f={f} a={card} out={T(2) - 4} w={700} />
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			{f >= T(1) - 2 &&
				[0, 1, 2, 3].map((k) => (
					<House key={k} x={pv(v, 520 + k * 300, 560 + k * 270)} y={pv(v, FL, 1060)} s={pv(v, 2.4, 1.9) * pk(f, T(1) - 2 + k * 5)} lit={f >= T(2) && k % 2 === 1} />
				))}
			{f >= door && (
				<Other x={hx} y={pv(v, FL, 1060)} s={pv(v, 1.1, 0.85)} seed={5410} walk={f < walkA + 70 ? f : undefined} arms="hold" mood="smile">
					<G x={70} y={-60} s={0.45}>
						<CanBox label="datki" />
					</G>
				</Other>
			)}
			{f >= T(1, 'Amerykańskie') - 4 && f < T(2) + 6 && <Txt text="na walkę z rakiem" x={pv(v, 960, 960)} y={pv(v, 480, 560)} size={60} color={GREY} draw={prog(f, T(1, 'Amerykańskie') - 4, 12)} seed={5415} />}
			{f >= T(2) - 4 && <Say x={pv(v, 760, 820)} y={pv(v, 420, 520)} text="czy wesprze pan zbiórkę?" size={pv(v, 58, 50)} tx={180} ty={110} draw={prog(f, T(2) - 4, 12)} seed={5416} />}
			{f >= extra - 4 && (
				<G x={pv(v, 1260, 1000)} y={pv(v, 260, 360)} s={pk(f, extra - 4) * pv(v, 1, 0.85)} r={-3}>
					<Say x={0} y={0} text="…nawet grosz pomoże" size={pv(v, 64, 56)} tx={-100} ty={110} color={C.red} seed={5419} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: 28,6% kontra 50% ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 920, 1000);
	const xa = pv(v, 640, 720);
	const xb = pv(v, 1280, 1200);
	return (
		<g>
			<Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={5420} />
			{[0, 1].map((k) => (
				<Asker key={k} f={f} from={T(4) - 14 + k * 8} to={(k ? T(5, '50%') : T(4, '28,6%')) - 8} x={k ? xb : xa} y={base} s={pv(v, 1.4, 1)} seed={6000 + k * 12} hair={k ? 'long' : undefined}>
					<G x={92} y={-140} s={0.36}>
						<CanBox label="datki" seed={6040 + k * 5} />
					</G>
				</Asker>
			))}
			{f >= T(4) + 6 && f < T(5) && (
				<G x={xa} y={pv(v, 330, 380)} s={pk(f, T(4) + 6) * pv(v, 1, 0.75)}>
					<Say x={0} y={0} text="wesprze pan?" size={62} tx={0} ty={110} seed={6060} />
				</G>
			)}
			{f >= T(5) - 6 && f < T(6) - 4 && (
				<G x={xb} y={pv(v, 330, 380)} s={pk(f, T(5) - 6) * pv(v, 1, 0.75)}>
					<Say x={0} y={0} text="…nawet grosz" size={62} tx={0} ty={110} color={C.red} seed={6063} />
				</G>
			)}
			<Bar x={xa} base={base} v={28.6} label="28,6%" f={f} a={T(4, '28,6%') - 6} hMax={pv(v, 600, 480)} color={LIGHT} under="zwykła prośba" seed={5421} />
			<Bar x={xb} base={base} v={50} f={f} a={T(5, '50%') - 6} hMax={pv(v, 600, 480)} color={Y} under="+ nawet grosz" seed={5424} />
			{f >= T(6) - 2 && (
				<G x={960} y={pv(v, 260, 340)} s={pk(f, T(6) - 2)}>
					<Stamp text="prawie ×2" rot={-8} s={pv(v, 1, 0.85)} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: ile dawali i dlaczego ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const nogr = T(8);
	const same = T(9, 'prawie');
	const exc = T(10, 'wymówkę');
	const say = T(11, 'nie');
	const shame = T(12, 'wstyd');
	const xs = pv(v, [620, 1300], [720, 1200]);
	const gone = prog(f, exc, 12);
	return (
		<g>
			<Txt text="ile dawali?" x={960} y={pv(v, 140, 120)} size={80} color={GREY} draw={prog(f, T(7) + 4, 14)} seed={5430} />
			{f < T(11) - 2 &&
				[0, 1].map((k) => (
					<G key={k} x={xs[k]} y={pv(v, 720, 760)} s={pk(f, T(7) + k * 6) * pv(v, 1, 0.8)}>
						<CanBox w={220} label={k ? 'grosz' : 'zwykła'} seed={5431 + k * 5} />
						{f >= same - 4 && <Txt text={k ? 'średnio 1,54 $' : 'średnio 1,44 $'} x={0} y={110} size={60} color={C.red} draw={prog(f, same - 4 + k * 6, 12)} seed={5442 + k} />}
					</G>
				))}
			{f >= nogr - 4 && f < T(10) && (
				<G x={960} y={pv(v, 330, 330)} s={pk(f, nogr - 4)}>
					<Coin d={120} text="1 gr" seed={5445} />
					<Rough shape={{t: 'line', x1: -90, y1: -90, x2: 90, y2: 90}} o={{stroke: C.red, strokeWidth: 12}} draw={prog(f, nogr, 8)} seed={5446} />
				</G>
			)}
			{f >= T(10) - 4 && f < T(11) - 2 && (
				<G x={960} y={pv(v, 330, 330)} s={pk(f, T(10) - 4)}>
					<Txt text="kwota: bez zmian" x={0} y={-40} size={70} seed={5447} />
					<Txt text="wymówka" x={0} y={60} size={90} color={C.red} seed={5448} />
					<Rough shape={{t: 'line', x1: -190, y1: 40, x2: 190, y2: 40}} o={{stroke: C.red, strokeWidth: 10}} draw={gone} seed={5449} />
				</G>
			)}
			{f >= T(11) - 4 && (
				<g>
					<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
					<Hero x={pv(v, 720, 760)} y={pv(v, FL, 1060)} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= shame ? 'worry' : 'flat'} arms={f >= T(12) ? 'reach' : 'shrug'} />
					<Say x={pv(v, 620, 700)} y={pv(v, 300, 470)} text="nie mam pieniędzy" size={60} tx={60} ty={110} draw={prog(f, say - 4, 10)} seed={5450} />
					{f >= say + 20 && <Rough shape={{t: 'line', x1: pv(v, 420, 520), y1: pv(v, 300, 470), x2: pv(v, 830, 880), y2: pv(v, 300, 470)}} o={{stroke: C.red, strokeWidth: 10}} draw={prog(f, say + 20, 8)} seed={5451} />}
					{f >= T(12) && (
						<G x={pv(v, 1220, 1160)} y={pv(v, 560, 760)} s={pk(f, T(12)) * pv(v, 1, 0.8)}>
							{f < shame + 6 ? <Coin d={110} text="1 gr" seed={5452} /> : <Bill w={260} text="10" seed={5453} />}
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: uprawomocnienie małych datków ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const norm = T(14, 'normalnym');
	const odm = T(14, 'odmowa');
	const more = T(15, 'więcej');
	return (
		<g>
			<MarkTitle text="uprawomocnienie małych datków" x={960} y={pv(v, 190, 160)} f={f} a={T(13, 'uprawomocnienie')} size={pv(v, 90, 58)} seed={5460} />
			{f >= T(13) - 10 && (
				<G x={f >= norm - 6 ? 960 - 60 : 960} y={pv(v, 430, 450)} s={(f >= norm - 6 ? pk(f, norm - 6) * 1.2 : pk(f, T(13) - 10) * 2.4) * pv(v, 1, 0.8)}>
					<Coin d={90} text="1 gr" seed={5461} />
					{f >= norm - 6 && <Txt text="= normalne" x={80} y={20} size={70} anchor="start" seed={5462} />}
				</G>
			)}
			{f >= odm - 6 && <Txt text="odmowa = nierozsądna" x={960} y={pv(v, 590, 600)} size={pv(v, 76, 66)} color={C.red} draw={prog(f, odm - 6, 14)} seed={5463} />}
			{f >= T(15) - 4 &&
				[0, 1, 2, 3, 4].map((k) => (
					<House key={k} x={pv(v, 560 + k * 200, 560 + k * 200)} y={pv(v, 900, 1000)} s={1.6 * pk(f, T(15) - 4 + k * 4)} lit={f >= more + k * 4} />
				))}
		</g>
	);
};

// ---------- pokój 5 [tylko film]: wersje w internecie ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const zl = T(16, 'wesprzyj');
	const min = T(17, 'wystarczy');
	return (
		<g>
			<G x={pv(v, 760, 960)} y={pv(v, 460, 420)} s={pk(f, T(16) - 4) * pv(v, 1, 0.78)}>
				<Win w={760} h={460} title="zbiórka">
					<Txt text="wesprzyj nas" x={0} y={-40} size={72} draw={prog(f, zl - 4, 12)} seed={5470} />
					<Txt text="choćby złotówką" x={0} y={50} size={72} color={C.red} draw={prog(f, zl + 10, 12)} seed={5471} />
					<G x={0} y={150}>
						<Btn text="wpłać 1 zł" size={52} />
					</G>
				</Win>
			</G>
			{f >= min - 4 && (
				<G x={pv(v, 1460, 960)} y={pv(v, 460, 900)} s={pk(f, min - 4) * pv(v, 1, 0.7)}>
					<Clock r={110} h={12} m={5 * prog(f, min, 20)} bells={false} />
					<Txt text="wystarczy 5 minut" x={0} y={200} size={60} color={C.red} seed={5472} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(18, 'rozpoznać');
	const b = T(19, 'Gdy');
	const ahaEnd = T(19, 'zapytaj') + 4;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const ask = T(19, 'czy');
	const ex = T(20, 'wymówki');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > ahaEnd) && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(20) ? 'smile' : 'flat'} arms={f >= ask ? 'point' : 'down'} />}
			<RecTitle f={f} a={T(18) - 6} b={b - 1} v={v} />
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= ask - 6 && (
				<G x={pv(v, 1180, 960)} y={pv(v, 300, 300)} s={pk(f, ask - 6) * pv(v, 1, 0.8)}>
					<Thought w={820} h={210} tail={pv(v, [-0.7, 1], [0, 1])}>
						<Txt text="a gdyby poprosił normalnie?" x={0} y={24} size={70} color={C.red} draw={prog(f, ask - 2, 16)} seed={5480} />
					</Thought>
				</G>
			)}
			{f >= T(20) - 4 && (
				<G x={pv(v, 1180, 960)} y={pv(v, 620, 620)} s={pk(f, T(20) - 4) * pv(v, 1, 0.85)}>
					<Txt text="kwota" x={-200} y={0} size={80} color={GREY} seed={5481} />
					<Rough shape={{t: 'line', x1: -300, y1: -20, x2: -100, y2: -20}} o={{stroke: C.red, strokeWidth: 9}} draw={prog(f, T(20, 'kwota'), 8)} seed={5482} />
					{f >= ex - 6 && <Txt text="brak wymówki" x={140} y={0} size={80} color={C.red} draw={prog(f, ex - 6, 12)} seed={5483} />}
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.05], [0, 0, 1.04]],
	[T(0, 'nawet') + 20, 0, [0, 20, 1.0], [0, 0, 1.0], 20],
	[T(1) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(3, 'nawet') + 4, 1, [80, 20, 1.05], [0, 20, 1.02], 24],
	[T(4) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(7) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(12) + 2, 3, [80, 20, 1.04], [0, 20, 1.02], 24],
	[T(13) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(18) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(20) + 4, 6, [120, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(1), R0],
	[T(1) - 14, T(4), R1],
	[T(4) - 14, T(7), R2],
	[T(7) - 14, T(13), R3],
	[T(13) - 14, T(16), R4],
	[T(16) - 14, T(18), R5],
	[T(18) - 14, 99999, R6],
];
const HITS = [T(0, 'nawet'), T(3, 'nawet'), T(5, '50%'), T(8), T(10, 'wymówkę'), T(18, 'rozpoznać')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage beat v={v} lines={LINES} vo="nz3_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={2} />}>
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

export const Z3: React.FC = () => (
	<WithCard card={<TrickCard i={2} />}>
		<Scene />
	</WithCard>
);
export const Z3_KEEP = keepFrom(LINES, [13, 14, 15, 16, 17], null, Z3_FRAMES);
export const Z3S_SCENE = keepLen(Z3_KEEP);
export const Z3S: React.FC = () => (
	<ShortWithCta sceneFrames={Z3S_SCENE} i={2}>
		<CutShort keep={Z3_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
export const Z3V: React.FC = () => <Scene v />;
