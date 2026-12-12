// Sztuczka 3: ukryte opłaty (drip pricing; eksperyment StubHub, Blake i in. 2021). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './pl3.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, Hero, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Dots,
	CutShort, keepFrom, keepLen, RW, SC, GREY, LIGHT, FPS, WithCard, clamp01, type Shot,
	Win, Btn, Cursor, Ticket, Receipt, VHead, TrickCard, ShortWithCta, Sign,
} from './pkit';

const T = makeT(LINES);
export const P3_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const K = SC[2];

const Drop: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M 0 -30 C 10 -14 20 -2 20 10 C 20 22 10 30 0 30 C -10 30 -20 22 -20 10 C -20 -2 -10 -14 0 -30 Z" fill={C.blue} stroke={C.ink} strokeWidth={4} />
);

// ---------- pokój 0: cena, kliknięcia, opłaty przy kasie ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const steps = [T(0, 'cenę'), T(1, 'Wybierasz'), T(2, 'Klikasz')];
	const kasa = T(3, 'kasie');
	const fees = [T(3, 'serwisowa'), T(3, 'obsługę'), T(3, 'dostawę')];
	const rx = pv(v, 1320, 960);
	const drip = T(4, 'drip');
	const tk = prog(f, steps[0] - 6, 12) * (1 - prog(f, kasa - 4, 10));
	return (
		<g>
			{tk > 0 && (
				<G x={pv(v, 700, 960)} y={pv(v, 480, 520)} s={tk * pv(v, 1.1, 0.85)}>
					<Win w={760} h={520} title="bilety">
						<G x={-120} y={0}>
							<Ticket w={380} text="KONCERT" price="199 zł" />
						</G>
						<G x={220} y={180}>
							<Btn text="dalej" size={54} press={f >= steps[2] && f < steps[2] + 6 ? 1 : 0} />
						</G>
						{f >= steps[1] - 4 && <Cursor x={240 - clamp01((f - steps[1]) / 20) * 10} y={190} s={1.2} />}
					</Win>
					{[0, 1, 2].map((k) => (
						<circle key={k} cx={-80 + k * 80} cy={330} r={18} fill={f >= steps[k] ? K : C.paper} stroke={C.ink} strokeWidth={4} />
					))}
				</G>
			)}
			{f >= kasa - 6 && (
				<G x={rx} y={pv(v, 140, 260)} s={pk(f, kasa - 6) * pv(v, 1.1, 0.95)}>
					<Receipt
						w={540}
						rows={[
							['bilet', '199 zł', 1],
							['opłata serwisowa', '+25 zł', prog(f, fees[0] - 2, 10), C.red],
							['obsługa', '+9 zł', prog(f, fees[1] - 2, 10), C.red],
							['dostawa', '+12 zł', prog(f, fees[2] - 2, 10), C.red],
						]}
						total="245 zł"
						totalP={prog(f, T(5, 'kwotę') - 6, 12)}
					/>
				</G>
			)}
			{f >= kasa - 4 && (
				<Hero x={pv(v, 520, 620)} y={pv(v, FL, 1060)} s={pv(v, 1.3, 0.9)} seed={540} mood={f >= fees[1] ? 'wow' : 'flat'} arms={f >= fees[1] ? 'shrug' : 'down'} opacity={prog(f, kasa - 4, 8)} />
			)}
			{f >= drip - 4 && (
				<g>
					<MarkTitle text="ukryte opłaty" x={pv(v, 560, 960)} y={pv(v, 170, 300)} f={f} a={T(4, 'ukryte')} size={pv(v, 110, 88)} color={C.red} />
					{f >= T(4, 'kroplami') - 6 &&
						[0, 1, 2, 3, 4].map((k) => {
							const p = ((f - T(4, 'kroplami') + 6 - k * 9) % 45) / 45;
							if (f - T(4, 'kroplami') + 6 - k * 9 < 0) return null;
							return <Drop key={k} x={pv(v, 1320, 960) + (k - 2) * 70} y={pv(v, 20, 160) + p * 160} s={0.9} o={1 - p} />;
						})}
					<Txt text="drip pricing" x={pv(v, 560, 960)} y={pv(v, 280, 400)} size={pv(v, 64, 56)} color={GREY} draw={prog(f, drip - 2, 12)} seed={3520} />
				</g>
			)}
			{f >= T(5) - 4 && f < T(6) && (
				<G x={pv(v, 560, 960)} y={pv(v, 420, 560)} s={pk(f, T(5) - 4)} r={swing(f, T(5), 8)}>
					<Txt text="?" x={0} y={60} size={200} color={C.blue} seed={3521} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 1: eksperyment StubHub, dwie grupy ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(7, 'StubHub');
	const split = prog(f, T(8, 'dwie') - 6, 16);
	const gA = T(9, 'pełną');
	const gB = T(10, 'bez');
	const late = T(10, 'ostatnim');
	const ax = pv(v, 560, 760);
	const bx = pv(v, 1360, 1160);
	return (
		<g>
			<G x={960} y={pv(v, 200, 300)} s={pv(v, 0.9, 0.8)}>
				<ExpCard year="2021" who="StubHub + ekonomiści (Blake i in.)" f={f} a={card} out={T(9) - 6} />
			</G>
			{f >= T(8, 'miliony') - 6 && (
				<G x={960 - split * pv(v, 400, 0) - 180} y={pv(v, 480, 560) + split * pv(v, 0, -200)} s={(1 - split) * pv(v, 1, 0.8)}>
					<Dots n={50} cols={10} gap={40} r={14} col={(i) => (i % 2 ? SC[1] : SC[2])} draw={prog(f, T(8, 'miliony') - 6, 20)} />
				</G>
			)}
			{split > 0 &&
				[0, 1].map((k) => (
					<G key={k} x={(k ? bx : ax) - 100} y={pv(v, 560, k ? 760 : 400)} s={split * pv(v, 1, 0.7)}>
						<Dots n={25} cols={5} gap={40} r={14} col={() => (k ? SC[2] : SC[1])} />
					</G>
				))}
			{f >= gA - 6 && (
				<G x={ax} y={pv(v, 400, 560) - pv(v, 0, 160)} s={pk(f, gA - 6) * pv(v, 0.9, 0.6)}>
					<Ticket w={380} text="BILET" price="245 zł" fill={SC[1]} />
					<Txt text="pełna cena od razu" x={0} y={-150} size={54} seed={3530} />
				</G>
			)}
			{f >= gB - 6 && (
				<G x={bx} y={pv(v, 400, 980) - pv(v, 0, 160)} s={pk(f, gB - 6) * pv(v, 0.9, 0.6)}>
					<Ticket w={380} text="BILET" price={f >= late ? '199 + opłaty' : '199 zł'} fill={K} />
					<Txt text="opłaty na końcu" x={0} y={-150} size={54} color={C.red} draw={prog(f, late - 4, 10)} seed={3531} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: wyniki ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = live(f, T(11) - 4, T(12) + 4);
	const spend = T(12, '21%');
	const buy = T(13, '14%');
	const seats = T(14, 'droższe');
	const steps = T(15, 'kroków');
	const sw = T(16, 'przeszedł');
	return (
		<g>
			{q > 0 && <Txt text="wynik?" x={960} y={pv(v, 520, 560)} size={180} color={C.blue} seed={3540} />}
			{f >= spend - 6 && f < T(15) + 6 && (
				<g opacity={1 - prog(f, T(15) - 2, 8)}>
					<G x={pv(v, 560, 960)} y={pv(v, 420, 380)} s={pk(f, spend - 6) * pv(v, 1, 0.85)}>
						<Txt text="+21%" x={0} y={40} size={240} color={C.red} seed={3541} />
						<Txt text="wydatków" x={0} y={150} size={70} color={GREY} seed={3542} />
					</G>
					{f >= buy - 6 && (
						<G x={pv(v, 1360, 960)} y={pv(v, 420, 800)} s={pk(f, buy - 6) * pv(v, 1, 0.85)}>
							<Txt text="+14%" x={0} y={40} size={240} color={K} seed={3543} />
							<Txt text="szans na zakup" x={0} y={150} size={70} color={GREY} seed={3544} />
						</G>
					)}
					{f >= seats - 6 && (
						<G x={960} y={pv(v, 800, 1050)} s={pk(f, seats - 6) * pv(v, 1, 0.8)}>
							<Sign text="droższe miejsca" size={64} fill={C.yellow} color={C.ink} />
						</G>
					)}
				</g>
			)}
			{f >= T(15) - 4 && (
				<g>
					{[0, 1, 2, 3].map((k) => (
						<G key={k} x={pv(v, 400 + k * 330, 580 + k * 120)} y={pv(v, 820 - k * 140, 1000 - k * 170)} s={pk(f, steps - 10 + k * 5) * pv(v, 1, 0.8)}>
							<Rough shape={{t: 'rect', x: -130, y: 0, w: 260, h: 40}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 6}} seed={3550 + k} />
							<Txt text={['cena', 'wybór', 'miejsce', 'kasa'][k]} x={0} y={-20} size={54} color={k === 3 ? C.red : C.ink} seed={3555 + k} />
						</G>
					))}
					<Hero x={pv(v, 400, 580) + clamp01((f - steps) / 60) * pv(v, 990, 360)} y={pv(v, 820, 1000) - clamp01((f - steps) / 60) * pv(v, 420, 510)} s={pv(v, 0.9, 0.7)} seed={540} walk={f < steps + 60 ? f : undefined} mood="smile" />
					{f >= T(15, 'koncert') - 4 && (
						<G x={pv(v, 1500, 1200)} y={pv(v, 200, 260)} s={pk(f, T(15, 'koncert') - 4) * pv(v, 0.8, 0.6)}>
							<Thought w={420} h={200} tail={[-0.6, 1]}>
								<Txt text="♪ koncert ♪" x={0} y={20} size={70} color={C.blue} seed={3560} />
							</Thought>
						</G>
					)}
					{f >= T(15, 'dopłacić') - 4 && f < sw && <Txt text="łatwiej dopłacić niż wrócić" x={pv(v, 760, 960)} y={pv(v, 180, 300)} size={pv(v, 70, 56)} color={C.red} draw={prog(f, T(15, 'dopłacić') - 4, 14)} seed={3561} />}
				</g>
			)}
			{f >= sw - 4 && (
				<G x={pv(v, 760, 960)} y={pv(v, 200, 320)} s={pk(f, sw - 4) * pv(v, 1, 0.8)}>
					<Stamp text="opłaty na końcu — na stałe" rot={-4} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3 [tylko film]: wszędzie to samo ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const it = [T(17, 'lotniczych'), T(17, 'hoteli'), T(17, 'jedzenia')];
	const lab = ['lot', 'hotel', 'jedzenie'];
	const cmp = T(19, 'Porównujesz');
	const pay = T(19, 'płacisz');
	return (
		<g>
			{lab.map((t, k) =>
				f >= it[k] - 6 ? (
					<G key={k} x={pv(v, 480 + k * 480, 960)} y={pv(v, 380, 330 + k * 220)} s={pk(f, it[k] - 6) * pv(v, 1, 0.7)}>
						<Ticket w={340} text={t.toUpperCase()} price={f >= T(18, 'zawiera') ? `${[99, 149, 29][k]} + …` : `${[99, 149, 29][k]} zł`} fill={[SC[1], C.yellow, SC[3]][k]} seed={3570 + k * 5} />
						{f >= T(18, 'zawiera') && <Drop x={150} y={-90 + ((f % 40) / 40) * 60} s={0.8} />}
					</G>
				) : null,
			)}
			{f >= cmp - 4 && (
				<G x={960} y={pv(v, 800, 1060)} s={pv(v, 1, 0.8)}>
					<Txt text="porównujesz pierwszą" x={-300} y={0} size={70} draw={prog(f, cmp - 4, 12)} seed={3580} />
					{f >= pay - 4 && <Txt text="płacisz ostatnią" x={330} y={0} size={70} color={C.red} draw={prog(f, pay - 4, 12)} seed={3581} />}
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4: jak to rozpoznać ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(20, 'rozpoznać');
	const b = T(21, 'Porównuj');
	const ahaEnd = T(21, 'końcowe') + 4;
	const hx = pv(v, 480, 960);
	const hy = pv(v, FL, 1060);
	const showHero = f < q - 2 || f > ahaEnd;
	const step = T(22, 'ostatniego');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{showHero && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(23) ? 'smile' : 'flat'} arms={f >= T(22) ? 'point' : 'down'} />}
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= T(21, 'końcowe') - 6 && (
				<G x={pv(v, 1260, 960)} y={pv(v, 150, 260)} s={pv(v, 1, 0.78)}>
					{[0, 1].map((k) => (
						<G key={k} x={(k - 0.5) * 520} y={0} s={pk(f, T(21, 'końcowe') - 6 + k * 5)}>
							<Receipt w={440} rows={[[k ? 'oferta B' : 'oferta A', k ? '179 zł' : '199 zł', 1], ['opłaty', k ? '+71 zł' : '+0 zł', prog(f, step - 4 + k * 6, 10), k ? C.red : C.ink]]} total={k ? '250 zł' : '199 zł'} totalP={prog(f, T(23, 'kosztuje') - 8 + k * 4, 10)} seed={3590 + k * 40} />
						</G>
					))}
					{f >= T(23, 'kosztuje') && (
						<G x={-260} y={420} s={pk(f, T(23, 'kosztuje'))}>
							<Stamp text="taniej" color={SC[3]} rot={-8} />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.04], [0, 0, 1.03]],
	[T(3, 'kasie'), 0, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(6) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(11) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(15) + 2, 2, [0, 0, 1.02], [0, 0, 1.0], 18],
	[T(17) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(20) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(22) + 2, 4, [60, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(6), R0],
	[T(6) - 14, T(11), R1],
	[T(11) - 14, T(17), R2],
	[T(17) - 14, T(20), R3],
	[T(20) - 14, 99999, R4],
];
const HITS = [T(3, 'serwisowa'), T(4, 'ukryte'), T(12, '21%'), T(13, '14%'), T(16, 'przeszedł'), T(20, 'rozpoznać')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="pl3_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={2} />}>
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

export const Pl3: React.FC = () => (
	<WithCard card={<TrickCard i={2} />}>
		<Scene />
	</WithCard>
);
export const P3_KEEP = keepFrom(LINES, [17, 18, 19], null, P3_FRAMES);
export const P3S_SCENE = keepLen(P3_KEEP);
export const Pl3S: React.FC = () => (
	<ShortWithCta sceneFrames={P3S_SCENE} i={2}>
		<CutShort keep={P3_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
