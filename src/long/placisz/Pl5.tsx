// Sztuczka 5: pułapka subskrypcji (FTC v. Amazon, ugoda z 25.09.2025). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './pl5.gen';
import {
	C, Rough, Txt, G, makeT, pk, prog, pv, on, shots, hitsAt, Stage, Hero, Aha, MarkTitle, Stamp, Floor, Thought, Calendar, Door, Arrow,
	CutShort, keepFrom, keepLen, RW, SC, GREY, LIGHT, FPS, WithCard, clamp01, type Shot,
	Win, Btn, Cursor, Pages, Bill, VHead, TrickCard, ShortWithCta, Sign,
} from './pkit';

const T = makeT(LINES);
export const P5_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;

// ---------- pokój 0: łatwe wejście, trudne wyjście ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const inA = T(0, 'łatwo');
	const outA = T(2, 'trudno');
	const flip = clamp01((f - T(3, 'Kilka')) / 70) * 3;
	return (
		<g>
			<G x={pv(v, 560, 960)} y={pv(v, 520, 440)} s={pk(f, inA - 6) * pv(v, 1, 0.75)}>
				<Btn text="zapisz się" size={80} fill={SC[3]} press={f >= T(1, 'Jeden') && f < T(1, 'Jeden') + 6 ? 1 : 0} />
				<Txt text="1 kliknięcie" x={0} y={140} size={60} color={GREY} draw={prog(f, T(1, 'przycisk') - 4, 10)} seed={3800} />
				{f >= T(1) - 4 && f < T(2) && <Cursor x={40} y={20} s={1.3} />}
			</G>
			{f >= outA - 6 && (
				<G x={pv(v, 1340, 960)} y={pv(v, 620, 900)} s={pk(f, outA - 6) * pv(v, 1, 0.7)}>
					<Pages n={4} at={flip} w={300} labels={['ustawienia', 'na pewno?', 'oferta!', 'anuluj']} />
					<Txt text="wypisz się" x={0} y={-260} size={64} color={C.red} seed={3801} />
				</G>
			)}
			<MarkTitle text="pułapka subskrypcji" x={960} y={pv(v, 160, 260)} f={f} a={T(4, 'pułapka')} size={pv(v, 110, 80)} color={C.red} />
		</g>
	);
};

// ---------- pokój 1: FTC i „Iliada” ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const amz = T(5, 'Amazona');
	const ftc = T(6, 'Federalna');
	const prime = T(6, 'Prime');
	const hard = T(7, 'utrudniała');
	const il = T(8, 'Iliada');
	const troy = T(8, 'Troi');
	const flip = clamp01((f - T(9, 'przejść')) / 60) * 4;
	return (
		<g>
			{f < il - 2 && (
				<g opacity={1 - prog(f, il - 6, 8)}>
					<G x={pv(v, 560, 960)} y={pv(v, 320, 340)} s={pk(f, amz - 6) * pv(v, 1, 0.8)}>
						<Sign text="Amazon" size={80} fill={C.ink} />
					</G>
					{f >= ftc - 6 && (
						<G x={pv(v, 1360, 960)} y={pv(v, 320, 560)} s={pk(f, ftc - 6) * pv(v, 1, 0.8)}>
							<Sign text="FTC" size={80} fill={SC[1]} />
							<Txt text="Federalna Komisja Handlu (USA)" x={0} y={110} size={48} color={GREY} seed={3810} />
						</G>
					)}
					{f >= ftc && <Txt text="zarzuty:" x={960} y={pv(v, 540, 760)} size={70} draw={prog(f, ftc, 10)} seed={3811} />}
					{f >= prime - 6 && (
						<G x={pv(v, 700, 960)} y={pv(v, 680, 880)} s={pk(f, prime - 6) * pv(v, 1, 0.8)}>
							<Txt text="zapisy do Prime bez wyraźnej zgody" x={0} y={0} size={pv(v, 56, 48)} color={C.red} seed={3812} />
						</G>
					)}
					{f >= hard - 6 && (
						<G x={pv(v, 1260, 960)} y={pv(v, 800, 980)} s={pk(f, hard - 6) * pv(v, 1, 0.8)}>
							<Txt text="utrudniona rezygnacja" x={0} y={0} size={pv(v, 56, 48)} color={C.red} seed={3813} />
						</G>
					)}
				</g>
			)}
			{f >= il - 6 && (
				<g>
					<G x={pv(v, 620, 960)} y={pv(v, 300, 330)} s={pk(f, il - 6) * pv(v, 1, 0.8)}>
						<Txt text="„Iliada”" x={0} y={0} size={140} color={C.red} seed={3820} />
						<Txt text="wewnętrzna nazwa procesu anulowania (według FTC)" x={0} y={90} size={44} color={GREY} seed={3821} />
					</G>
					{f >= troy - 8 && (
						<G x={pv(v, 620, 960)} y={pv(v, 700, 640)} s={pk(f, troy - 8) * pv(v, 1, 0.75)}>
							{[-2, -1, 0, 1, 2].map((k) => (
								<Rough key={k} shape={{t: 'rect', x: k * 70 - 30, y: -120 - (k % 2) * 40, w: 60, h: 120 + (k % 2) * 40}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 10, strokeWidth: 5}} seed={3822 + k + 2} />
							))}
							<Txt text="Troja" x={0} y={70} size={56} color={GREY} seed={3828} />
						</G>
					)}
					{f >= T(9) - 6 && (
						<G x={pv(v, 1340, 960)} y={pv(v, 560, 960)} s={pk(f, T(9) - 6) * pv(v, 1, 0.65)}>
							<Pages n={5} at={flip} w={300} labels={['konto', 'członkostwo', 'na pewno?', 'oferta', 'anuluj']} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 2: ugoda 2,5 mld $ ----------
const Stack: React.FC<{n: number; p: number; color?: string}> = ({n, p, color = '#9CC79A'}) => (
	<g>
		{Array.from({length: n}, (_, k) =>
			p * n > k ? <rect key={k} x={-90} y={-k * 26 - 26} width={180} height={24} fill={color} stroke={C.ink} strokeWidth={3} rx={3} /> : null,
		)}
	</g>
);
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const ug = T(10, 'ugodę');
	const tot = T(11, '2,5');
	const pen = T(11, '1 mld');
	const ref = T(11, '1,5');
	const noAd = T(12, 'przyznała');
	const notV = T(13, 'wyrokiem');
	const base = pv(v, 840, 1000);
	return (
		<g>
			<G x={960} y={pv(v, 170, 280)} s={pk(f, T(10) - 4) * pv(v, 1, 0.8)}>
				<Calendar top="wrzesień" big="2025" w={220} />
			</G>
			{f >= ug - 4 && <Txt text="ugoda" x={pv(v, 1260, 960)} y={pv(v, 200, 470)} size={110} color={C.red} draw={prog(f, ug - 4, 10)} seed={3830} />}
			{f >= tot - 6 && (
				<G x={960} y={pv(v, 400, 580)} s={pk(f, tot - 6) * pv(v, 1, 0.85)}>
					<Txt text="2,5 mld $" x={0} y={0} size={150} seed={3831} />
				</G>
			)}
			{f >= pen - 6 && (
				<G x={pv(v, 760, 760)} y={base} s={pv(v, 1, 0.85)}>
					<Stack n={6} p={prog(f, pen - 6, 14)} color={C.red} />
					<Txt text="1 mld kary" x={0} y={70} size={56} seed={3832} />
				</G>
			)}
			{f >= ref - 6 && (
				<G x={pv(v, 1160, 1160)} y={base} s={pv(v, 1, 0.85)}>
					<Stack n={9} p={prog(f, ref - 6, 16)} />
					<Txt text="1,5 mld zwrotów" x={0} y={70} size={56} seed={3833} />
				</G>
			)}
			{f >= noAd - 4 && (
				<G x={pv(v, 1580, 960)} y={pv(v, 560, 1080)} s={pk(f, noAd - 4) * pv(v, 1, 0.8)}>
					<Txt text="bez przyznania się" x={0} y={0} size={56} color={GREY} seed={3834} />
				</G>
			)}
			{f >= notV - 4 && (
				<G x={pv(v, 380, 960)} y={pv(v, 520, 780)} s={pk(f, notV - 4) * pv(v, 1, 0.75)}>
					<Stamp text="ugoda ≠ wyrok" rot={-8} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3: darmowy miesiąc, rok płacenia ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const why = T(14, 'lenistwie');
	const free = T(15, 'darmowy');
	const year = T(16, 'rok');
	const m = Math.min(12, Math.max(1, 1 + Math.floor((f - year) / 5)));
	const hy = pv(v, FL, 1060);
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			<Hero x={pv(v, 520, 700)} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= why && f < free ? 'flat' : f >= year ? 'worry' : 'smile'} arms={f >= free && f < year ? 'up' : 'down'} />
			{f >= why - 4 && f < free && (
				<G x={pv(v, 700, 760)} y={pv(v, 330, 520)} s={pk(f, why - 4)}>
					<Thought w={360} h={170} tail={[-0.3, 1]}>
						<Txt text="później…" x={0} y={20} size={70} color={C.blue} seed={3840} />
					</Thought>
				</G>
			)}
			{f >= free - 6 && (
				<G x={pv(v, 1300, 1160)} y={pv(v, 440, 500)} s={pk(f, free - 6) * pv(v, 1.2, 0.9)}>
					<Calendar top={f >= year ? `miesiąc ${m}` : 'gratis'} big={f >= year ? `−${m * 49} zł` : '30 dni'} w={300} />
				</G>
			)}
			{f >= year &&
				[0, 1, 2].map((k) => {
					const p = ((f - year - k * 10) % 30) / 30;
					if (f - year - k * 10 < 0) return null;
					return (
						<G key={k} x={pv(v, 1300, 1160) + (k - 1) * 60} y={pv(v, 640, 720) + p * 200} s={0.5} o={1 - p}>
							<Bill w={200} text="49" />
						</G>
					);
				})}
			{f >= T(16, 'używamy') - 4 && <Txt text="nieużywane" x={pv(v, 1300, 1160)} y={pv(v, 200, 280)} size={70} color={C.red} draw={prog(f, T(16, 'używamy') - 4, 12)} seed={3841} />}
		</g>
	);
};

// ---------- pokój 4 [tylko film]: przycisk wypowiedzenia w Niemczech ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const de = T(18, 'Niemczech');
	const btn = T(18, 'przycisk');
	const care = T(19, 'uważność');
	const h = 140;
	return (
		<g>
			{f >= de - 6 && (
				<G x={pv(v, 520, 960)} y={pv(v, 400, 360)} s={pk(f, de - 6) * pv(v, 1, 0.8)}>
					{['#2A2522', '#D94A3A', '#F2C230'].map((c, j) => (
						<rect key={j} x={-110} y={-h / 2 + (j * h) / 3} width={220} height={h / 3 + 1} fill={c} />
					))}
					<Rough shape={{t: 'rect', x: -110, y: -h / 2, w: 220, h}} o={{strokeWidth: 6}} seed={3850} />
					<Txt text="od 2022" x={0} y={140} size={64} seed={3851} />
				</G>
			)}
			{f >= btn - 6 && (
				<G x={pv(v, 1300, 960)} y={pv(v, 440, 760)} s={pk(f, btn - 6) * pv(v, 1, 0.8)}>
					<Win w={620} h={380} title="moje konto">
						<G x={0} y={40}>
							<Btn text="wypowiedz umowę" size={58} fill={C.red} />
						</G>
					</Win>
				</G>
			)}
			{f >= care - 4 && (
				<G x={960} y={pv(v, 900, 1060)} s={pk(f, care - 4)}>
					<Txt text="najlepsza ochrona: uważność" x={0} y={0} size={pv(v, 72, 58)} color={C.red} seed={3852} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5: jak to rozpoznać ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(20, 'rozpoznać');
	const b = T(21, 'Zanim');
	const ahaEnd = T(21, 'wypisać') + 4;
	const hx = pv(v, 480, 960);
	const hy = pv(v, FL, 1060);
	const showHero = f < q - 2 || f > ahaEnd;
	const harder = T(22, 'trudniejsza');
	const forget = T(22, 'zapomnisz');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{showHero && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= forget ? 'grin' : 'flat'} arms={f >= T(22) ? 'point' : 'down'} />}
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= T(21, 'wypisać') - 8 && (
				<G x={pv(v, 1260, 960)} y={pv(v, 700, 420)} s={pv(v, 1, 0.7)}>
					<G x={-260} y={0} s={pk(f, T(21, 'wypisać') - 8)}>
						<Door w={220} h={380} open={0.6} label="wejście" labelSize={48} dark={false} />
					</G>
					<G x={260} y={0} s={pk(f, T(21, 'wypisać') - 2)}>
						<Door w={220} h={380} open={f >= harder ? 0 : 0.6} label="wyjście" labelSize={48} dark={false} />
						{f >= harder && <Txt text="?" x={0} y={-460} size={140} color={C.blue} seed={3860} />}
					</G>
					{f >= harder && <Arrow x0={-60} y0={-420} x1={60} y1={-420} draw={prog(f, harder, 10)} color={C.red} seed={3861} />}
				</G>
			)}
			{f >= forget - 4 && (
				<G x={pv(v, 760, 960)} y={pv(v, 140, 1060)} s={pk(f, forget - 4) * pv(v, 1, 0.8)}>
					<Stamp text="liczą, że zapomnisz" rot={-5} />
				</G>
			)}
		</g>
	);
};

const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.04], [0, 0, 1.03]],
	[T(4) + 2, 0, [0, -20, 1.0], [0, 0, 1.0], 16],
	[T(5) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(10) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(14) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(17) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(20) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(22) + 2, 5, [60, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(5), R0],
	[T(5) - 14, T(10), R1],
	[T(10) - 14, T(14), R2],
	[T(14) - 14, T(17), R3],
	[T(17) - 14, T(20), R4],
	[T(20) - 14, 99999, R5],
];
const HITS = [T(4, 'pułapka'), T(8, 'Iliada'), T(11, '2,5'), T(13, 'wyrokiem'), T(20, 'rozpoznać'), T(22, 'zapomnisz')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="pl5_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={4} />}>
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

export const Pl5: React.FC = () => (
	<WithCard card={<TrickCard i={4} />}>
		<Scene />
	</WithCard>
);
export const P5_KEEP = keepFrom(LINES, [17, 18, 19], null, P5_FRAMES);
export const P5S_SCENE = keepLen(P5_KEEP);
export const Pl5S: React.FC = () => (
	<ShortWithCta sceneFrames={P5S_SCENE} i={4}>
		<CutShort keep={P5_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
