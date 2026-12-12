// Sztuczka 2: dowód społeczny (Goldstein, Cialdini, Griskevicius 2008, ręczniki w hotelu). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './pl2.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Stamp, Floor, Thought, Bar, Door,
	CutShort, keepFrom, keepLen, RW, SC, GREY, LIGHT, FPS, WithCard, type Shot,
	Win, Note, Towel, Btn, VHead, TrickCard, ShortWithCta, Sign,
} from './pkit';

const T = makeT(LINES);
export const P2_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const B = SC[1];

const Stars: React.FC<{n?: number; s?: number; p?: number}> = ({n = 5, s = 1, p = 1}) => (
	<g transform={`scale(${s})`}>
		{Array.from({length: n}, (_, k) => (
			<path key={k} transform={`translate(${k * 56} 0) scale(${Math.min(1, Math.max(0, p * n - k))})`} d="M 0 -24 L 7 -8 L 24 -7 L 11 4 L 15 22 L 0 12 L -15 22 L -11 4 L -24 -7 L -7 -8 Z" fill={C.yellow} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
		))}
	</g>
);

// ---------- pokój 0: niepewność i tłum ----------
const LAB = ['bestseller', 'najczęściej wybierane', '100 osób kupiło dziś'];
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const crowd = prog(f, T(0, 'inni') - 6, 12);
	const look = f >= T(0, 'inni') ? 1 : Math.sin(f / 8);
	const la = [T(2, 'bestseller'), T(2, 'najczęściej'), T(2, '100 osób')];
	const hy = pv(v, FL, 1060);
	return (
		<g>
			<Floor x0={pv(v, 160, 440)} x1={pv(v, 1760, 1480)} y={hy} />
			<Hero x={pv(v, 420, 620)} y={hy} s={pv(v, 1.3, 0.95)} seed={540} look={look} mood={f < T(0, 'patrzymy') ? 'worry' : 'flat'} arms={f < T(0, 'patrzymy') ? 'shrug' : 'down'} />
			{f < T(0, 'patrzymy') && (
				<G x={pv(v, 420, 620)} y={pv(v, 400, 640)} s={pk(f, 2)} r={swing(f, 2, 6)}>
					<Txt text="?" x={0} y={0} size={160} color={C.blue} seed={3400} />
				</G>
			)}
			{[0, 1, 2, 3].map((k) => (
				<Other key={k} x={pv(v, 900 + k * 170, 840 + k * 150)} y={hy} s={pv(v, 1.1, 0.8)} seed={3401 + k * 4} draw={crowd} mood="smile" arms="point" flip={false} />
			))}
			{f >= T(1, 'społecznym') - 4 && f < T(2) + 6 && <MarkTitle text="dowód społeczny" x={960} y={pv(v, 170, 330)} f={f} a={T(1, 'społecznym')} size={pv(v, 120, 92)} color={C.red} out={T(2) - 2} />}
			{LAB.map((t, k) =>
				f >= la[k] - 4 ? (
					<G key={k} x={pv(v, 1100 + (k - 1) * 380, 960)} y={pv(v, 220 + (k % 2) * 140, 300 + k * 120)} s={pk(f, la[k] - 4) * pv(v, 1, 0.8)} r={(k - 1) * 5}>
						<Sign text={t} size={56} fill={k === 2 ? C.red : C.yellow} color={k === 2 ? C.paper : C.ink} />
					</G>
				) : null,
			)}
		</g>
	);
};

// ---------- pokój 1: hotel, dwie kartki, 35 vs 44 ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(3, 'Noah');
	const hotel = prog(f, T(4, 'hoteli') - 6, 12);
	const towel = T(5, 'ręczników');
	const nA = T(6, 'Jedna');
	const nB = T(7, 'Druga');
	const bars = T(8) - 6;
	const base = pv(v, 960, 1060);
	const xA = pv(v, 640, 720);
	const xB = pv(v, 1280, 1200);
	const noteS = pv(v, 0.85, 0.6) * (1 - 0.15 * prog(f, bars, 14));
	const noteY = pv(v, 400, 470) - prog(f, bars, 14) * pv(v, 170, 120);
	return (
		<g>
			<G x={960} y={pv(v, 220, 300)} s={pv(v, 0.9, 0.8)}>
				<ExpCard year="2008" who="Goldstein, Cialdini, Griskevicius" f={f} a={card} out={T(5) - 6} />
			</G>
			{hotel > 0 && f < nA + 4 && (
				<g opacity={hotel * (1 - prog(f, nA - 4, 8))}>
					<G x={pv(v, 700, 760)} y={pv(v, 560, 700)} s={pv(v, 1, 0.8)}>
						<Rough shape={{t: 'rect', x: -260, y: -320, w: 520, h: 420}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 14, strokeWidth: 6}} seed={3410} />
						<Txt text="HOTEL" x={0} y={-230} size={90} seed={3411} />
						{[0, 1, 2].map((k) => (
							<Rough key={k} shape={{t: 'rect', x: -200 + k * 140, y: -150, w: 100, h: 90}} o={{fill: '#FFF1C4', fillStyle: 'solid', strokeWidth: 5}} seed={3412 + k} />
						))}
					</G>
					{f >= towel - 6 && (
						<G x={pv(v, 1300, 1160)} y={pv(v, 380, 420)} s={pk(f, towel - 6) * pv(v, 1.2, 0.9)}>
							<Towel w={220} sway={Math.sin(f / 9)} />
							<Txt text="×2" x={190} y={170} size={90} color={C.red} draw={prog(f, T(5, 'raz') - 4, 10)} seed={3416} />
						</G>
					)}
				</g>
			)}
			{f >= nA - 4 && (
				<G x={xA} y={noteY} s={noteS * pk(f, nA - 4)}>
					<Note lines={['chroń środowisko,', 'użyj ręcznika', 'ponownie']} size={54} seed={3420} />
				</G>
			)}
			{f >= nB - 4 && (
				<G x={xB} y={noteY} s={noteS * pk(f, nB - 4)}>
					<Note lines={['większość gości', 'tego hotelu', 'tak robi']} size={54} fill="#FFF1C4" color={C.red} seed={3425} />
				</G>
			)}
			{f >= bars && <Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={3430} />}
			<Bar x={xA} base={base} v={35} f={f} a={T(8, '35%') - 6} hMax={pv(v, 600, 500)} color={LIGHT} seed={3431} />
			<Bar x={xB} base={base} v={44} f={f} a={T(9, '44%') - 6} hMax={pv(v, 600, 500)} color={B} seed={3434} />
			{f >= T(10) && (
				<G x={960} y={pv(v, 1030, 1150)} s={pk(f, T(10))}>
					<Txt text="bez nagrody, bez kary" x={0} y={0} size={pv(v, 64, 54)} color={GREY} seed={3437} />
				</G>
			)}
			{f >= T(11, 'informacja') - 4 && (
				<G x={960} y={pv(v, 120, 330)} s={pk(f, T(11, 'informacja') - 4)}>
					<Txt text="wystarczy informacja o innych" x={0} y={0} size={pv(v, 70, 58)} color={C.red} seed={3438} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: ten sam pokój, prawie połowa ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 960, 1080);
	const xs = [pv(v, 560, 640), pv(v, 960, 960), pv(v, 1360, 1280)];
	const door = prog(f, T(13, 'pokoju') - 6, 12);
	const ghosts = prog(f, T(14) - 4, 12) * (1 - prog(f, T(15) + 4, 10));
	const third = T(15, 'połowa') - 6;
	const similar = T(16, 'podobni');
	return (
		<g>
			{f < T(15) + 6 && (
				<g opacity={1 - prog(f, T(15) - 2, 8)}>
					<G x={pv(v, 760, 760)} y={pv(v, 900, 1060)} s={door * pv(v, 1.1, 0.85)}>
						<Door w={280} h={500} open={0.2 * Math.sin(f / 20) + 0.2} label="pokój 214" labelSize={54} dark={false} />
					</G>
					<G x={pv(v, 1240, 1180)} y={pv(v, 420, 500)} s={pk(f, T(13, 'mówiła') - 4) * pv(v, 0.85, 0.62)}>
						<Note lines={['większość gości', 'z TEGO pokoju', 'tak zrobiła']} size={56} fill="#FFF1C4" color={C.red} seed={3440} />
					</G>
					{ghosts > 0 &&
						[0, 1, 2].map((k) => (
							<g key={k} opacity={0.35 * ghosts}>
								<Other x={pv(v, 1100 + k * 170, 1020 + k * 150)} y={pv(v, FL, 1060)} s={pv(v, 1, 0.75)} seed={3445 + k * 4} mood="smile" />
							</g>
						))}
					{ghosts > 0 && <Txt text="nikt ich nie spotkał" x={pv(v, 1280, 1160)} y={pv(v, 180, 300)} size={pv(v, 64, 54)} color={GREY} draw={ghosts} seed={3456} />}
				</g>
			)}
			{f >= T(15) - 6 && (
				<g>
					<Rough shape={{t: 'line', x1: pv(v, 360, 460), y1: base, x2: pv(v, 1560, 1460), y2: base}} o={{strokeWidth: 6}} seed={3460} />
					<Bar x={xs[0]} base={base} v={35} f={f} a={T(15) - 6} hMax={pv(v, 700, 560)} color={LIGHT} under="środowisko" seed={3461} />
					<Bar x={xs[1]} base={base} v={44} f={f} a={T(15) - 2} hMax={pv(v, 700, 560)} color={B} under="ten hotel" seed={3464} />
					<Bar x={xs[2]} base={base} v={49} f={f} a={third} hMax={pv(v, 700, 560)} label="≈49%" color={C.red} under="ten pokój" seed={3467} />
				</g>
			)}
			{f >= similar - 4 && (
				<G x={960} y={pv(v, 180, 300)} s={pk(f, similar - 4) * pv(v, 1, 0.8)}>
					<Stamp text="podobni → mocniej" rot={-4} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: sklep internetowy ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const cnt = Math.round(Math.min(1, Math.max(0, (f - T(18, 'licznik')) / 40)) * 1234);
	const stars = prog(f, T(19) - 4, 14);
	const also = T(20, 'klienci');
	const real = live(f, T(21) - 4, T(22) - 2);
	const trick = prog(f, T(22) - 4, 10);
	return (
		<g>
			<G x={pv(v, 960, 960)} y={pv(v, 500, 560)} s={pk(f, T(18) - 6) * pv(v, 1, 0.82)}>
				<Win w={1100} h={640} title="sklep">
					<Rough shape={{t: 'rect', x: -480, y: -200, w: 340, h: 340}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 12, strokeWidth: 6}} seed={3470} />
					<Txt text="produkt" x={-310} y={-10} size={70} color={GREY} seed={3471} />
					{f >= T(18, 'licznik') - 4 && <Txt text={`${cnt} osób kupiło`} x={-80} y={-130} size={66} color={C.red} anchor="start" seed={3472} />}
					{stars > 0 && (
						<G x={-50} y={-40}>
							<Stars s={1.3} p={stars} />
							<Txt text="opinie (2 871)" x={380} y={16} size={46} color={GREY} anchor="start" seed={3473} />
						</G>
					)}
					<G x={180} y={90}>
						<Btn text="do koszyka" size={56} />
					</G>
					{f >= also - 4 && (
						<G x={0} y={240} s={pk(f, also - 4)}>
							<Txt text="klienci kupili też →" x={-470} y={0} size={50} anchor="start" seed={3474} />
							{[0, 1, 2].map((k) => (
								<Rough key={k} shape={{t: 'rect', x: 20 + k * 150, y: -50, w: 120, h: 80}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 10, strokeWidth: 5}} seed={3475 + k} />
							))}
						</G>
					)}
				</Win>
			</G>
			{real > 0 && (
				<G x={pv(v, 1620, 1260)} y={pv(v, 200, 300)} s={real}>
					<Sign text="informacja ✓" size={56} fill={SC[3]} />
				</G>
			)}
			{trick > 0 && (
				<G x={pv(v, 1580, 1200)} y={pv(v, 200, 300)} s={pk(f, T(22) - 4)}>
					<Txt text="potrzebujesz?" x={0} y={0} size={pv(v, 80, 64)} color={C.blue} draw={prog(f, T(22, 'potrzebujesz') - 4, 10)} seed={3480} />
					<Rough shape={{t: 'line', x1: -230, y1: 20, x2: 230, y2: -10}} o={{stroke: C.red, strokeWidth: 9}} draw={prog(f, T(22, 'ominąć') - 2, 10)} seed={3481} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: niepewność wzmacnia efekt ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hy = pv(v, FL, 1060);
	const unk = [T(24, 'produktu'), T(24, 'marki'), T(24, 'kosztować')];
	const look = prog(f, T(25, 'patrzymy') - 4, 12);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			<Hero x={pv(v, 560, 700)} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood="worry" arms="shrug" look={look > 0.5 ? 1 : Math.sin(f / 6)} />
			{['produkt?', 'marka?', 'cena?'].map((t, k) =>
				f >= unk[k] - 4 ? (
					<G key={k} x={pv(v, 400 + k * 300, 480 + k * 220)} y={pv(v, 250 + (k % 2) * 80, 360 + (k % 2) * 80)} s={pk(f, unk[k] - 4)} r={(k - 1) * 6}>
						<Txt text={t} x={0} y={0} size={pv(v, 80, 64)} color={C.blue} seed={3490 + k} />
					</G>
				) : null,
			)}
			{look > 0 &&
				[0, 1, 2].map((k) => <Other key={k} x={pv(v, 1150 + k * 170, 1000 + k * 150)} y={hy} s={pv(v, 1.05, 0.75)} seed={3495 + k * 4} draw={look} mood="smile" arms="point" />)}
			{f >= T(23, 'niepewni') - 4 && <Txt text="niepewność → patrzymy na innych" x={960} y={pv(v, 120, 260)} size={pv(v, 72, 56)} color={C.red} draw={prog(f, T(23, 'niepewni') - 4, 14)} seed={3499} />}
		</g>
	);
};

// ---------- pokój 5: jak to rozpoznać ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(26, 'rozpoznać');
	const b = T(27, 'Gdy');
	const ahaEnd = T(27, 'zapytaj') + 2;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const showHero = f < q - 2 || f > ahaEnd;
	const neq = T(29, 'dobre');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{showHero && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(28) ? 'smile' : 'flat'} arms={f >= T(27, 'zapytaj') ? 'point' : 'down'} />}
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= T(27, 'zapytaj') - 2 && f < T(28) + 4 && (
				<G x={pv(v, 1200, 960)} y={pv(v, 300, 340)} s={pk(f, T(27, 'zapytaj') - 2) * pv(v, 1, 0.8)}>
					<Thought w={880} h={220} tail={pv(v, [-0.8, 1], [0, 1])}>
						<Txt text="te same potrzeby co ja?" x={0} y={24} size={78} color={C.red} draw={prog(f, T(27, 'czy') - 2, 16)} seed={3500} />
					</Thought>
				</G>
			)}
			{f >= T(28) - 4 && (
				<G x={pv(v, 1220, 960)} y={pv(v, 420, 420)} s={pv(v, 1, 0.8)}>
					<Txt text="popularne" x={-220} y={0} size={110} draw={prog(f, T(28, 'Popularność') - 4, 12)} seed={3501} />
					{f >= neq - 6 && <Txt text="≠" x={60} y={0} size={140} color={C.red} draw={prog(f, neq - 6, 8)} seed={3502} />}
					{f >= neq - 2 && <Txt text="dobre dla ciebie" x={0} y={150} size={96} color={C.red} draw={prog(f, neq - 2, 14)} seed={3503} />}
				</G>
			)}
		</g>
	);
};

const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.06], [0, 0, 1.04]],
	[T(2) + 2, 0, [0, -20, 1.0], [0, 0, 1.0], 18],
	[T(3) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(8) + 2, 1, [0, 30, 1.02], [0, 20, 1.0], 18],
	[T(12) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(18) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(21) + 2, 3, [100, 0, 1.04], [0, 0, 1.02], 20],
	[T(23) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(26) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(28) + 4, 5, [60, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(3), R0],
	[T(3) - 14, T(12), R1],
	[T(12) - 14, T(18), R2],
	[T(18) - 14, T(23), R3],
	[T(23) - 14, T(26), R4],
	[T(26) - 14, 99999, R5],
];
const HITS = [T(1, 'społecznym'), T(9, '44%'), T(15, 'połowa'), T(16, 'podobni'), T(26, 'rozpoznać'), T(29, 'dobre')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="pl2_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={1} />}>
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

export const Pl2: React.FC = () => (
	<WithCard card={<TrickCard i={1} />}>
		<Scene />
	</WithCard>
);
export const P2_KEEP = keepFrom(LINES, [23, 24, 25], null, P2_FRAMES);
export const P2S_SCENE = keepLen(P2_KEEP);
export const Pl2S: React.FC = () => (
	<ShortWithCta sceneFrames={P2S_SCENE} i={1}>
		<CutShort keep={P2_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
