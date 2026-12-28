// Zdanie 4: „300 groszy, to okazja” (Davis i Knowles 1999, technika „zakłóć, a potem przeformułuj”). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nz4.gen';
import {
	C, Rough, Txt, G, makeT, pk, swing, prog, pv, on, shots, hitsAt, Stage, Hero, Other, Aha, ExpCard, MarkTitle, Floor, Bar, Say,
	CutShort, keepFrom, keepLen, RW, GREY, LIGHT, SC, FPS, WithCard, type Shot, PriceTag, HeadProfile, Check, Tickets, Door,
	VHead, TrickCard, ShortWithCta, CardPack, Swirl, Asker, RecTitle, StudyCards,
} from './zkit';

const T = makeT(LINES);
export const Z4_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const FL = 900;
const Y = SC[0];

// ---------- pokój 0: dziwna cena ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = T(0, '300');
	const ok = T(0, 'to', 0);
	return (
		<g>
			{f < a && (
				<g>
					<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
					<Hero x={960} y={pv(v, FL, 1060)} s={pv(v, 1.5, 1.1)} seed={540} mood="wow" arms="shrug" />
					<G x={pv(v, 1360, 1240)} y={pv(v, 440, 480)} s={pv(v, 1.5, 1)}>
						<Swirl r={110} p={prog(f, -4, 14)} rot={f * 5} />
					</G>
					<Txt text="brzmi dziwnie?" x={pv(v, 540, 960)} y={pv(v, 330, 220)} size={pv(v, 110, 100)} color={C.blue} draw={prog(f, -4, 14)} seed={5500} />
				</g>
			)}
			{f >= a - 4 && (
				<G x={960} y={pv(v, 470, 500)} s={pk(f, a - 4) * pv(v, 1.3, 1.1)} r={8 + swing(f, a, 8)}>
					<PriceTag text="300 groszy" w={420} size={84} sub="okazja!" subDraw={prog(f, ok, 10)} />
				</G>
			)}
			{f >= a && (
				<G x={pv(v, 1460, 1250)} y={pv(v, 330, 250)} s={0.9}>
					<Swirl r={90} p={prog(f, a, 14)} rot={f * 3} />
				</G>
			)}
			<MarkTitle text="„300 groszy, to okazja”" x={960} y={pv(v, 880, 920)} f={f} a={a} size={pv(v, 100, 80)} color={C.red} seed={5501} />
		</g>
	);
};

// ---------- pokój 1: kartki świąteczne od drzwi do drzwi ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const card = T(1, '1999');
	const pack = T(2, 'Paczka');
	return (
		<g>
			<G x={pv(v, 1220, 960)} y={pv(v, 230, 160)} s={pv(v, 0.9, 0.75)}>
				<ExpCard year="1999" who="Barbara Davis, Eric Knowles" f={f} a={card} out={pack - 4} w={700} />
			</G>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={pv(v, FL, 1060)} />
			<G x={pv(v, 440, 620)} y={pv(v, FL, 1060)} s={pv(v, 1, 0.8)}>
				<Door w={260} h={460} open={prog(f, T(1, 'drzwi') - 4, 20) * 0.6} />
			</G>
			<Other x={pv(v, 820, 900)} y={pv(v, FL, 1060)} s={pv(v, 1.15, 0.9)} seed={5510} arms="hold" mood="smile" flip coat />
			{f >= T(1, 'kartki') - 6 && (
				<G x={pv(v, 1260, 1180)} y={pv(v, 520, 640)} s={pk(f, T(1, 'kartki') - 6) * pv(v, 1.1, 0.85)}>
					<CardPack w={260} />
					{f >= pack && <Txt text="8 kartek" x={0} y={170} size={60} color={GREY} draw={prog(f, pack, 10)} seed={5511} />}
				</G>
			)}
			{f >= T(2, '3') - 4 && (
				<G x={pv(v, 1540, 1300)} y={pv(v, 330, 400)} s={pk(f, T(2, '3') - 4) * pv(v, 1, 0.8)} r={10}>
					<PriceTag text="3 $" w={220} size={84} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: dwie wersje ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const base = pv(v, 920, 1000);
	const xa = pv(v, 640, 720);
	const xb = pv(v, 1280, 1200);
	const cents = T(4, '300');
	const deal = T(5, 'to');
	const dbl = T(6, 'dwa');
	return (
		<g>
			<G x={xa} y={pv(v, 200, 220)} s={pk(f, T(3) - 4) * pv(v, 0.9, 0.7)}>
				<Say x={0} y={0} text="kosztują 3 dolary" size={58} tx={0} ty={110} seed={5520} />
			</G>
			{f >= cents - 6 && (
				<G x={xb} y={pv(v, 200, 220)} s={pk(f, cents - 6) * pv(v, 0.9, 0.7)}>
					<Say x={0} y={0} text="kosztują 300 centów…" size={58} tx={0} ty={110} color={C.blue} seed={5523} />
				</G>
			)}
			{f >= deal - 4 && (
				<G x={xb + 40} y={pv(v, 360, 360)} s={pk(f, deal - 4) * pv(v, 1, 0.8)} r={-6}>
					<Say x={0} y={0} text="…to okazja!" size={64} tx={-60} ty={110} color={C.red} seed={5526} />
				</G>
			)}
			<Rough shape={{t: 'line', x1: pv(v, 380, 470), y1: base, x2: pv(v, 1540, 1450), y2: base}} o={{strokeWidth: 6}} seed={5529} />
			<Asker f={f} from={T(3) - 14} to={T(3, '35%') - 8} x={xa} y={base} s={pv(v, 1.4, 1)} seed={6100} coat>
				<G x={110} y={-170} s={0.4}>
					<CardPack w={260} seed={6110} />
				</G>
			</Asker>
			<Asker f={f} from={T(4) - 6} to={dbl - 8} x={xb} y={base} s={pv(v, 1.4, 1)} seed={6120} coat>
				<G x={110} y={-170} s={0.4}>
					<CardPack w={260} seed={6130} />
				</G>
			</Asker>
			<Bar x={xa} base={base} v={35} f={f} a={T(3, '35%') - 6} hMax={pv(v, 420, 360)} color={LIGHT} under="zwykła cena" seed={5530} />
			<Bar x={xb} base={base} v={70} label="≈ 2×" f={f} a={dbl - 6} hMax={pv(v, 420, 360)} color={Y} under="dziwnie + okazja" seed={5533} />
		</g>
	);
};

// ---------- pokój 3: która część działa ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const a = [T(8, 'Sama'), T(9, 'Samo'), T(10, 'połączenie')];
	const lab = ['tylko dziwna cena', 'tylko „to okazja”', 'oba naraz'];
	return (
		<g>
			<Txt text="która część działa?" x={960} y={pv(v, 150, 120)} size={80} color={GREY} draw={prog(f, T(7) + 4, 14)} seed={5540} />
			{[0, 1, 2].map((k) =>
				f >= T(7) - 6 + k * 6 ? (
					<G key={k} x={pv(v, 480 + k * 480, 960)} y={pv(v, 540, 300 + k * 280)} s={pk(f, f >= a[k] - 6 ? a[k] - 6 : T(7) - 6 + k * 6) * pv(v, 1.08, 0.8)}>
						<Rough shape={{t: 'rect', x: -210, y: -120, w: 420, h: 240}} o={{fill: k === 2 && f >= a[k] - 6 ? Y : C.paper, fillStyle: k === 2 && f >= a[k] - 6 ? 'hachure' : 'solid', strokeWidth: 7}} seed={5541 + k} />
						{f >= a[k] - 6 ? <Txt text={lab[k]} x={0} y={-30} size={54} seed={5545 + k} /> : <Txt text="?" x={0} y={55} size={170} color={C.blue} seed={5548 + k} />}
						<G x={0} y={60}>
							<Check ok={k === 2} draw={prog(f, a[k] + 4, 10)} s={0.9} />
						</G>
					</G>
				) : null,
			)}
		</g>
	);
};

// ---------- pokój 4: mechanizm ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const conf = T(11, 'zbija');
	const ready = T(13, 'gotowy');
	const acc = T(14, 'Przyjmujemy');
	const inX = prog(f, ready, 24);
	return (
		<g>
			<G x={pv(v, 760, 860)} y={pv(v, 520, 560)} s={pv(v, 1.4, 1.1) * pk(f, T(11) - 4)}>
				<HeadProfile>
					{f >= conf - 4 && f < acc + 10 && (
						<G x={10} y={-40}>
							<Swirl r={70} p={prog(f, conf - 4, 14)} rot={f * 4} />
						</G>
					)}
				</HeadProfile>
			</G>
			{f >= T(12, 'centach') - 6 && f < ready && <Txt text="dlaczego centy?" x={pv(v, 1400, 960)} y={pv(v, 260, 200)} size={70} color={C.blue} draw={prog(f, T(12, 'centach') - 6, 12)} seed={5550} />}
			{f >= ready - 4 && (
				<G x={pv(v, 1500 - inX * 640, 1300 - inX * 420)} y={pv(v, 380 + inX * 60, 320 + inX * 140)} s={pk(f, ready - 4) * (1 - 0.4 * inX)}>
					<PriceTag text="okazja!" w={280} size={80} fill={Y} />
				</G>
			)}
			{f >= acc - 4 && <Txt text="przyjęte, zanim pomyślisz" x={960} y={pv(v, 940, 980)} size={pv(v, 76, 64)} color={C.red} draw={prog(f, acc - 4, 14)} seed={5551} />}
		</g>
	);
};

// ---------- pokój 5 [tylko film]: inne badania i ceny w dziwnej formie ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const place = T(15, 'Holandii');
	const lot = T(15, 'losów');
	const day = T(18, 'złotówka');
	const year = T(18, '365');
	return (
		<g>
			{f < T(17) - 4 && (
				<g>
					<Txt text="powtórzenia" x={960} y={pv(v, 150, 120)} size={80} color={GREY} draw={prog(f, T(15) + 4, 14)} seed={5560} />
					{f < place - 4 && (
						<G x={960} y={pv(v, 540, 560)} s={pv(v, 1, 0.75)}>
							<StudyCards f={f} a={T(15) - 8} />
						</G>
					)}
					{(['Holandia', 'Francja', 'sklep'] as const).map((t, k) => {
						const w = [place, T(15, 'Francji'), T(15, 'sklepie')][k];
						return f >= w - 4 ? (
							<G key={k} x={pv(v, 520 + k * 440, 960)} y={pv(v, 370, 270 + k * 130)} s={pk(f, w - 4) * pv(v, 1.1, 0.8)} r={(k - 1) * 3 + Math.sin(f / 10 + k)}>
								<Rough shape={{t: 'rect', x: -180, y: -70, w: 360, h: 140}} o={{fill: SC[k], fillStyle: 'hachure', hachureGap: 12, strokeWidth: 7}} seed={6140 + k} />
								<Txt text={t} x={0} y={30} size={92} seed={6145 + k} />
							</G>
						) : null;
					})}
					{f >= lot - 6 && (
						<G x={960} y={pv(v, 640, 690)} s={pk(f, lot - 6) * 1.7} r={swing(f, lot, 8)}>
							<Tickets n={4} />
						</G>
					)}
					{f >= T(16) - 4 && <Txt text="nie zawsze tak mocno, ale w tę samą stronę" x={960} y={pv(v, 820, 860)} size={pv(v, 62, 46)} color={C.red} draw={prog(f, T(16) - 4, 16)} seed={5562} />}
				</g>
			)}
			{f >= T(17) - 4 && (
				<g>
					<Txt text="dziwna forma ceny" x={960} y={pv(v, 150, 120)} size={80} color={GREY} draw={prog(f, T(17) - 4, 14)} seed={5563} />
					{f < day - 6 && (
						<G x={960} y={pv(v, 560, 560)} s={pk(f, T(17) - 2) * 1.5} r={Math.sin(f / 7) * 8}>
							<PriceTag text="cena = ?" w={380} size={90} />
						</G>
					)}
					{f >= day - 6 && (
						<G x={pv(v, 640, 960)} y={pv(v, 500, 380)} s={pk(f, day - 6) * pv(v, 1, 0.85)} r={-6}>
							<PriceTag text="1 zł dziennie" w={420} size={70} />
						</G>
					)}
					{f >= year - 6 && (
						<G x={pv(v, 1300, 960)} y={pv(v, 500, 720)} s={pk(f, year - 6) * pv(v, 1, 0.85)} r={6}>
							<PriceTag text="365 zł rocznie" w={440} size={70} fill={LIGHT} />
						</G>
					)}
					{f >= year + 10 && <Txt text="=" x={960} y={pv(v, 520, 570)} size={160} color={C.red} seed={5564} />}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(19, 'rozpoznać');
	const b = T(20, 'Gdy');
	const ahaEnd = T(20, 'zdezorientuje') + 4;
	const hx = pv(v, 520, 960);
	const hy = pv(v, FL, 1060);
	const pause = T(20, 'przerwę');
	return (
		<g>
			<Floor x0={pv(v, 200, 440)} x1={pv(v, 1720, 1480)} y={hy} />
			{(f < q - 2 || f > ahaEnd) && <Hero x={hx} y={hy} s={pv(v, 1.3, 0.95)} seed={540} mood={f >= T(21) ? 'smile' : 'flat'} arms={f >= pause ? 'hips' : 'down'} />}
			<RecTitle f={f} a={T(19) - 6} b={b - 1} v={v} />
			<Aha x={hx} y={hy} s={pv(v, 1.3, 0.95)} a={q} b={b} until={ahaEnd} />
			{f >= ahaEnd && f < pause && (
				<G x={pv(v, 1200, 960)} y={pv(v, 400, 360)} s={pv(v, 1.5, 1.1)}>
					<Swirl r={100} p={prog(f, ahaEnd, 12)} rot={f * 4} />
					{f >= T(20, 'gotową') - 4 && <Txt text="„świetna oferta!”" x={0} y={190} size={64} color={C.red} draw={prog(f, T(20, 'gotową') - 4, 10)} seed={5570} />}
				</G>
			)}
			{f >= pause - 4 && (
				<G x={pv(v, 1200, 960)} y={pv(v, 400, 360)} s={pk(f, pause - 4) * pv(v, 1, 0.85)}>
					<Rough shape={{t: 'circle', cx: 0, cy: 0, d: 220}} o={{fill: Y, fillStyle: 'hachure', hachureGap: 10, strokeWidth: 7}} seed={5571} />
					<Rough shape={{t: 'rect', x: -44, y: -60, w: 30, h: 120}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 4}} seed={5572} />
					<Rough shape={{t: 'rect', x: 14, y: -60, w: 30, h: 120}} o={{fill: C.ink, fillStyle: 'solid', strokeWidth: 4}} seed={5573} />
				</G>
			)}
			{f >= T(21) - 4 && (
				<G x={pv(v, 1200, 960)} y={pv(v, 680, 560)} s={pk(f, T(21) - 4) * pv(v, 1, 0.85)}>
					<Txt text="1. zrozum" x={0} y={0} size={76} color={SC[3]} seed={5574} />
					{f >= T(21, 'potem') - 4 && <Txt text="2. oceniaj" x={0} y={96} size={76} draw={prog(f, T(21, 'potem') - 4, 10)} seed={5575} />}
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, 0, 1.05], [0, 0, 1.04]],
	[T(0, '300') + 20, 0, [0, 20, 1.0], [0, 0, 1.0], 20],
	[T(1) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(3) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(5) + 4, 2, [140, 0, 1.05], [0, 0, 1.02], 24],
	[T(6) + 4, 2, [0, 0, 1.0], [0, 0, 1.0], 20],
	[T(7) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(11) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(15) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(19) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(21) + 4, 6, [120, 20, 1.04], [0, 0, 1.02], 20],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(1), R0],
	[T(1) - 14, T(3), R1],
	[T(3) - 14, T(7), R2],
	[T(7) - 14, T(11), R3],
	[T(11) - 14, T(15), R4],
	[T(15) - 14, T(19), R5],
	[T(19) - 14, 99999, R6],
];
const HITS = [T(0, '300'), T(5, 'to'), T(6, 'dwa'), T(10, 'połączenie'), T(13, 'gotowy'), T(19, 'rozpoznać')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage beat v={v} lines={LINES} vo="nz4_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={3} />}>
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

export const Z4: React.FC = () => (
	<WithCard card={<TrickCard i={3} />}>
		<Scene />
	</WithCard>
);
export const Z4_KEEP = keepFrom(LINES, [15, 16, 17, 18], null, Z4_FRAMES);
export const Z4S_SCENE = keepLen(Z4_KEEP);
export const Z4S: React.FC = () => (
	<ShortWithCta sceneFrames={Z4S_SCENE} i={3}>
		<CutShort keep={Z4_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
export const Z4V: React.FC = () => <Scene v />;
