// Sztuczka 4: płacenie kartą (Prelec i Simester 2001, aukcja biletów). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './pl4.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Bar, Phone, Calendar,
	CutShort, keepFrom, keepLen, RW, SC, GREY, LIGHT, FPS, WithCard, clamp01, type Shot,
	Card, Bill, Wallet, Terminal, Brake, Ticket, Btn, VHead, TrickCard, ShortWithCta,
} from './pkit';

const T = makeT(LINES);
export const P4_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const G4 = SC[3];

// ---------- pokój 0: gotówka chudnie, karta nie ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const out = prog(f, T(1, 'banknot') - 4, 16);
	const thin = 1 - prog(f, T(1, 'chudszy') - 8, 14);
	const tap = T(3, 'Przykładasz');
	const beep = live(f, tap, tap + 30, 4);
	const lx = pv(v, 560, 960);
	const ly = pv(v, 700, 560);
	const rx = pv(v, 1360, 960);
	const ry = pv(v, 820, 1060);
	return (
		<g>
			<G x={lx} y={ly} s={pk(f, 0) * pv(v, 1.2, 0.85)}>
				<Wallet w={300} g={thin} />
				{out > 0 && (
					<G x={-40 + out * 160} y={-200 - out * 140} r={-20 * out}>
						<Bill w={260} text="100" />
					</G>
				)}
				<Txt text="gotówka" x={0} y={90} size={64} seed={3600} />
			</G>
			{f >= T(2) - 6 && (
				<G x={rx} y={ry} s={pk(f, T(2) - 6) * pv(v, 1.1, 0.75)}>
					<Terminal w={200} beep={beep} ok={prog(f, tap + 10, 8)} />
					<G x={150 - prog(f, tap - 10, 10) * 90} y={-330 + prog(f, tap - 10, 10) * 40} r={-14}>
						<Card w={240} />
					</G>
					<Txt text="karta" x={0} y={90} size={64} seed={3601} />
				</G>
			)}
			{f >= T(3, 'znika') - 4 && (
				<G x={rx} y={pv(v, 260, 520)} s={pk(f, T(3, 'znika') - 4) * pv(v, 1, 0.8)}>
					<Txt text="nic nie znika" x={0} y={0} size={70} color={C.red} seed={3602} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 1: aukcja biletów, gotówka vs karta ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = live(f, T(4) - 4, T(5) + 8);
	const card = T(5, 'profesorowie');
	const tick = T(6, 'aukcję');
	const stud = prog(f, T(7, 'studenci') - 6, 12);
	const ga = T(8, 'gotówką');
	const gb = T(9, 'kartą');
	const same = [T(10, 'Bilety'), T(10, 'mecz'), T(10, 'wartość')];
	const ax = pv(v, 560, 760);
	const bx = pv(v, 1360, 1160);
	const hy = pv(v, FL, 1060);
	return (
		<g>
			{q > 0 && (
				<G x={960} y={pv(v, 520, 600)} s={q} r={swing(f, T(4), 8)}>
					<Txt text="?" x={0} y={100} size={300} color={C.blue} seed={3610} />
				</G>
			)}
			<G x={960} y={pv(v, 200, 300)} s={pv(v, 0.9, 0.8)}>
				<ExpCard year="2001" who="Dražen Prelec i Duncan Simester (MIT)" f={f} a={card} out={T(7) - 6} />
			</G>
			{f >= tick - 6 && f < T(8) + 4 && (
				<G x={960} y={pv(v, 560, 620)} s={pk(f, tick - 6) * pv(v, 1.2, 0.9)} r={swing(f, tick, 6) - 4}>
					<Ticket w={420} text="MECZ" price="wyprzedany" />
				</G>
			)}
			{stud > 0 &&
				[0, 1].map((k) => (
					<g key={k}>
						{[0, 1, 2].map((j) => (
							<Other key={j} x={(k ? bx : ax) + (j - 1) * pv(v, 140, 110)} y={hy} s={pv(v, 1, 0.72)} seed={3620 + k * 20 + j * 4} draw={stud} mood="smile" arms={f >= [ga, gb][k] ? 'reach' : 'down'} />
						))}
					</g>
				))}
			{f >= ga - 6 && (
				<G x={ax} y={pv(v, 420, 560)} s={pk(f, ga - 6) * pv(v, 1, 0.7)}>
					<Bill w={240} text="$" />
					<Txt text="płacę gotówką" x={0} y={-100} size={58} seed={3640} />
				</G>
			)}
			{f >= gb - 6 && (
				<G x={bx} y={pv(v, 420, 560)} s={pk(f, gb - 6) * pv(v, 1, 0.7)}>
					<Card w={240} />
					<Txt text="płacę kartą" x={0} y={-110} size={58} seed={3641} />
				</G>
			)}
			{f >= same[0] - 4 && (
				<G x={960} y={pv(v, 200, 340)} s={pv(v, 1, 0.8)}>
					{['te same bilety', 'ten sam mecz', 'ta sama wartość'].map((t, k) =>
						f >= same[k] - 4 ? <Txt key={k} text={`${t} ✓`} x={(k - 1) * 440 * (v ? 0 : 1)} y={v ? k * 70 - 70 : 0} size={56} color={GREY} draw={prog(f, same[k] - 4, 10)} seed={3642 + k} /> : null,
					)}
				</G>
			)}
			{f >= T(11, 'płatności') - 4 && (
				<G x={960} y={pv(v, 330, 560)} s={pk(f, T(11, 'płatności') - 4)}>
					<Txt text="jedyna różnica: sposób płatności" x={0} y={0} size={pv(v, 70, 54)} color={C.red} seed={3646} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: wynik i hamulec ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 900, 1000);
	const a = T(12, 'oferowali') - 4;
	const brake = prog(f, T(14, 'hamulec') - 6, 12);
	return (
		<g>
			{f < T(13) + 10 && (
				<g opacity={1 - prog(f, T(14) - 4, 8)}>
					<Rough shape={{t: 'line', x1: pv(v, 400, 470), y1: base, x2: pv(v, 1520, 1450), y2: base}} o={{strokeWidth: 6}} seed={3650} />
					<Bar x={pv(v, 680, 740)} base={base} v={29} f={f} a={a} hMax={pv(v, 1100, 900)} label="29 $" color={LIGHT} under="gotówka" seed={3651} />
					<Bar x={pv(v, 1240, 1180)} base={base} v={61} f={f} a={a + 10} hMax={pv(v, 1100, 900)} label="61 $" color={G4} under="karta" seed={3654} />
					{f >= T(12, 'dwa') - 2 && (
						<G x={pv(v, 1560, 1260)} y={pv(v, 300, 160)} s={pk(f, T(12, 'dwa') - 2)}>
							<Stamp text="×2" rot={-10} s={1.4} />
						</G>
					)}
					<Txt text="średnia oferta" x={960} y={pv(v, 140, 280)} size={60} color={GREY} draw={prog(f, a, 10)} seed={3657} />
				</g>
			)}
			{f >= T(13, 'boli') - 4 && f < T(14) && <MarkTitle text="karta mniej boli" x={960} y={pv(v, 540, 540)} f={f} a={T(13, 'boli')} size={pv(v, 120, 90)} color={C.red} />}
			{brake > 0 && (
				<g>
					<G x={pv(v, 760, 960)} y={pv(v, 560, 560)} s={brake * pv(v, 1.4, 1.1)}>
						<Brake p={1} rot={f * 0.4} />
					</G>
					<Txt text="ból płacenia = hamulec" x={pv(v, 760, 960)} y={pv(v, 280, 280)} size={pv(v, 80, 64)} draw={prog(f, T(14, 'hamulec') - 4, 14)} seed={3660} />
					{f >= T(14, 'dużo') - 4 && (
						<G x={pv(v, 1400, 960)} y={pv(v, 620, 920)} s={pk(f, T(14, 'dużo') - 4) * pv(v, 1, 0.8)}>
							<Wallet w={260} g={1} />
							<Txt text="chroni portfel" x={0} y={80} size={56} color={GREY} seed={3661} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 3: kolejne ułatwienia luzują hamulec ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const it = [T(15, 'Karta'), T(15, 'telefon'), T(15, 'jednym'), T(15, 'zapisana')];
	const n = it.filter((a) => f >= a).length;
	const p = 1 - prog(f, T(15, 'osłabia') - 4, 20);
	return (
		<g>
			<G x={pv(v, 1260, 960)} y={pv(v, 520, 380)} s={pv(v, 1.4, 1.0)}>
				<Brake p={p} rot={f * (0.4 + (1 - p) * 4)} />
			</G>
			{f >= T(15, 'osłabia') - 2 && <Txt text="hamulec słabnie" x={pv(v, 1260, 960)} y={pv(v, 260, 200)} size={pv(v, 72, 60)} color={C.red} draw={prog(f, T(15, 'osłabia') - 2, 12)} seed={3670} />}
			{['karta', 'telefon', '1 kliknięcie', 'zapisana karta'].map((t, k) =>
				f >= it[k] - 4 ? (
					<G key={k} x={pv(v, 460, 560 + (k % 2) * 440)} y={pv(v, 240 + k * 190, 720 + Math.floor(k / 2) * 220)} s={pk(f, it[k] - 4) * pv(v, 1, 0.8)}>
						{k === 0 && <Card w={170} />}
						{k === 1 && (
							<G x={0} y={-10} s={0.36}>
								<Phone w={300} />
							</G>
						)}
						{k === 2 && <Btn text="kup teraz" size={44} fill={C.red} />}
						{k === 3 && (
							<G x={0} y={0}>
								<Card w={150} fill={GREY} />
								<Txt text="✓" x={60} y={30} size={70} color={G4} seed={3672} />
							</G>
						)}
						<Txt text={t} x={pv(v, 200, 0)} y={pv(v, 18, 110)} size={52} anchor={v ? 'middle' : 'start'} seed={3675 + k} />
					</G>
				) : null,
			)}
			{n > 0 && null}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: ból teraz, ból później ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const now = T(17, 'Gotówka');
	const later = T(18, 'później');
	const shops = T(19, 'Sklepy');
	const ask = T(20, 'zapamiętać');
	return (
		<g>
			<MarkTitle text="ból płacenia" x={960} y={pv(v, 160, 300)} f={f} a={T(16, 'bólem')} size={pv(v, 110, 88)} color={C.red} out={T(19) - 2} />
			{f >= now - 6 && f < T(19) + 6 && (
				<g opacity={1 - prog(f, T(19) - 2, 8)}>
					<Rough shape={{t: 'line', x1: pv(v, 360, 500), y1: pv(v, 620, 760), x2: pv(v, 1560, 1420), y2: pv(v, 620, 760)}} o={{strokeWidth: 6}} draw={prog(f, now - 6, 14)} seed={3680} />
					<G x={pv(v, 520, 620)} y={pv(v, 620, 760)} s={pk(f, now - 4) * pv(v, 1, 0.8)}>
						<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 40}} o={{fill: C.red, fillStyle: 'solid', strokeWidth: 5}} seed={3681} />
						<Txt text="gotówka: ból od razu" x={0} y={-60} size={54} seed={3682} />
						<Bill w={180} text="−" />
					</G>
					{f >= later - 8 && (
						<G x={pv(v, 1360, 1260)} y={pv(v, 620, 760)} s={pk(f, later - 8) * pv(v, 1, 0.8)}>
							<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 40}} o={{fill: SC[1], fillStyle: 'solid', strokeWidth: 5}} seed={3683} />
							<Txt text="karta: ból później" x={0} y={-60} size={54} seed={3684} />
							<G x={0} y={180} s={0.8}>
								<Calendar top="wyciąg" big="30" w={200} />
							</G>
						</G>
					)}
				</g>
			)}
			{f >= shops - 4 && (
				<G x={960} y={pv(v, 540, 640)} s={pk(f, shops - 4) * pv(v, 1, 0.8)}>
					<Rough shape={{t: 'rect', x: -380, y: -150, w: 760, h: 300}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={3690} />
					<Txt text="zapamiętać kartę?" x={0} y={-40} size={70} seed={3691} />
					{f >= ask - 4 && (
						<G x={0} y={70}>
							<Btn text="TAK" size={60} fill={SC[3]} />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5: jak to rozpoznać ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(21, 'rozpoznać');
	const b = T(22, 'Przy');
	const ahaEnd = T(22, 'pytanie') + 4;
	const hx = pv(v, 480, 960);
	const hy = pv(v, FL, 1060);
	const showHero = f < q - 2 || f > ahaEnd;
	const count = T(22, 'odliczyć');
	const no = T(23, 'nie');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{showHero && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= no ? 'flat' : 'smile'} arms={f >= count ? 'hold' : 'down'} />}
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= count - 6 && (
				<G x={pv(v, 1200, 960)} y={pv(v, 300, 360)} s={pk(f, count - 6) * pv(v, 1, 0.8)}>
					<Thought w={680} h={300} tail={pv(v, [-0.8, 1], [0, 1])}>
						{[0, 1, 2, 3, 4].map((k) => (
							<G key={k} x={-200 + k * 100} y={10 - k * 6} r={-10 + k * 5} s={clamp01((f - count - k * 6) / 8)}>
								<Bill w={180} text="100" />
							</G>
						))}
					</Thought>
				</G>
			)}
			{f >= no - 4 && (
				<G x={pv(v, 1200, 960)} y={pv(v, 650, 720)} s={pk(f, no - 4) * pv(v, 1, 0.8)}>
					<Txt text="„nie” → karta płaci więcej" x={0} y={0} size={76} color={C.red} seed={3700} />
				</G>
			)}
		</g>
	);
};

const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.04], [0, 0, 1.03]],
	[T(4) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(12) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(14) + 2, 2, [0, 0, 1.02], [0, 0, 1.0], 18],
	[T(15) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(21) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(23) + 2, 5, [60, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(4), R0],
	[T(4) - 14, T(12), R1],
	[T(12) - 14, T(15), R2],
	[T(15) - 14, T(16), R3],
	[T(16) - 14, T(21), R4],
	[T(21) - 14, 99999, R5],
];
const HITS = [T(3, 'Przykładasz'), T(12, 'dwa'), T(13, 'boli'), T(15, 'osłabia'), T(21, 'rozpoznać'), T(23, 'nie')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="pl4_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={3} />}>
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

export const Pl4: React.FC = () => (
	<WithCard card={<TrickCard i={3} />}>
		<Scene />
	</WithCard>
);
export const P4_KEEP = keepFrom(LINES, [16, 17, 18, 19, 20], null, P4_FRAMES);
export const P4S_SCENE = keepLen(P4_KEEP);
export const Pl4S: React.FC = () => (
	<ShortWithCta sceneFrames={P4S_SCENE} i={3}>
		<CutShort keep={P4_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
