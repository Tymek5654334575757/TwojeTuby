// Sztuczka 5: efekt posiadania (Kahneman, Knetsch, Thaler 1990 — kubki). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './sk5.gen';
import {
	C, Rough, Txt, G, makeT, ip, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, VHead, WithCard, TrickCard, Hero, Other, Aha,
	ExpCard, MarkTitle, Arrow, Stamp, Floor, PriceTag, Thought, Balance, Check, Calendar, Clock, Car, Phone, House, Heart, Hand, Stone,
	CutShort, keepFrom, keepLen, ShortWithCta, RW, SC, GREY, LIGHT, FPS, clamp01, type Shot,
	Mug, Dress, Sign,
} from './skit';

const T = makeT(LINES);
export const S5_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const R_ = SC[4];
const FL = 900;

// ---------- pokój 0: coś w ręce jest warte więcej ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 640, 760);
	const grow = prog(f, T(0, 'więcej') - 10, 20);
	const sell = prog(f, T(1, 'sprzedawcy') - 4, 12);
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 1720, 1500)} y={FL} />
			<Hero x={hx} y={FL} s={pv(v, 1.35, 1.1)} seed={540} arms="hold" mood={grow > 0.5 ? 'smile' : 'flat'} hands={[[-30, -150], [40, -150]]}>
				<G x={10} y={-120} s={0.6}>
					<Mug />
				</G>
			</Hero>
			<G x={hx + pv(v, 150, 140)} y={pv(v, 640, 700)} s={pk(f, T(0, 'ręce') - 4) * (0.8 + 0.6 * grow)}>
				<Heart s={0.8} fill={C.red} />
			</G>
			{grow > 0 && (
				<G x={hx + pv(v, 260, 220)} y={pv(v, 360, 400)} s={grow}>
					<Arrow x0={0} y0={60} x1={0} y1={-120} draw={grow} color={R_} w={12} />
					<Txt text="+ wartość" x={40} y={-20} size={64} color={R_} anchor="start" seed={2201} />
				</G>
			)}
			{sell > 0 && (
				<g opacity={sell}>
					<Other x={pv(v, 1380, 1260)} y={FL} s={pv(v, 1.3, 1.05)} seed={2205} flip arms="hips" />
					<Txt text="dla sprzedawcy: bez zmian" x={pv(v, 1380, 1100)} y={pv(v, 420, 280)} size={pv(v, 56, 54)} color={GREY} seed={2206} />
				</g>
			)}
		</g>
	);
};

// ---------- pokój 1: Cornell, kubki po 6 $, połowa dostaje ----------
const SEATS = 6;
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const mugs = prog(f, T(2, 'kubki') - 6, 12);
	const tag = pk(f, T(3, '6 dolarów') - 4);
	const give = (k: number) => prog(f, T(4, 'dostała') - 6 + k * 5, 14);
	const none = prog(f, T(5) - 2, 10);
	const sx = (k: number) => pv(v, 420 + k * 216, 560 + k * 170);
	const team = live(f, T(2, 'Daniel') - 6, T(2, 'kubki') + 2, 8);
	return (
		<g>
			{team > 0 && (
				<g opacity={team}>
					<Rough shape={{t: 'line', x1: pv(v, 360, 440), y1: FL, x2: pv(v, 1560, 1480), y2: FL}} o={{strokeWidth: 5, stroke: GREY}} seed={2207} />
					{(['Daniel', 'Jack', 'Richard'] as const).map((w, k) => (
						<Other key={k} x={pv(v, 560 + k * 220, 600 + k * 200)} y={FL} s={pv(v, 1.1, 0.9)} seed={2208 + k * 7} coat mood="smile" arms={k === 2 ? 'point' : 'down'} draw={prog(f, T(2, w) - 6, 12)} />
					))}
					<G x={pv(v, 1380, 1260)} y={FL} s={pv(v, 1.1, 0.8)} o={prog(f, T(2, 'Uniwersytecie') - 6, 12)}>
						<Rough shape={{t: 'poly', pts: [[-200, -330], [0, -430], [200, -330]]}} o={{fill: LIGHT, fillStyle: 'solid', strokeWidth: 6}} seed={2230} />
						<Rough shape={{t: 'rect', x: -200, y: -330, w: 400, h: 330}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 6}} seed={2231} />
						{[0, 1, 2, 3].map((j) => (
							<Rough key={j} shape={{t: 'rect', x: -170 + j * 100, y: -300, w: 40, h: 300}} o={{fill: LIGHT, fillStyle: 'hachure', hachureGap: 8, strokeWidth: 4}} seed={2232 + j} />
						))}
						<Txt text="Cornell" x={0} y={-350} size={52} seed={2236} />
					</G>
				</g>
			)}
			<G x={960} y={pv(v, 220, 180)} s={pv(v, 0.85, 0.75)}>
				<ExpCard year="1990" who="Kahneman, Knetsch, Thaler — Cornell" f={f} a={T(2, '1990')} out={T(4) - 4} w={720} />
			</G>
			{mugs > 0 && f < T(4) && (
				<G x={960} y={pv(v, 620, 600)} o={1 - prog(f, T(4) - 6, 8)}>
					{[0, 1, 2].map((k) => (
						<G key={k} x={(k - 1) * 200} y={60} s={pk(f, T(2, 'kubki') - 6 + k * 4) * 1.6}>
							<Mug />
						</G>
					))}
					<G x={400} y={-60} s={tag * 1.2} r={8}>
						<PriceTag text="6 $" w={220} size={84} />
					</G>
				</G>
			)}
			{f >= T(4) - 8 && (
				<g opacity={prog(f, T(4) - 8, 10)}>
					<Floor x0={pv(v, 280, 440)} x1={pv(v, 1640, 1480)} y={FL} />
					{Array.from({length: SEATS}, (_, k) => {
						const has = k < 3;
						const g = has ? give(k) : 0;
						return (
							<Other key={k} x={sx(k)} y={FL} s={pv(v, 0.95, 0.8)} seed={2210 + k * 7} hair={k % 3 === 1 ? 'long' : 'none'} arms={has ? (g > 0.9 ? 'hold' : 'down') : none > 0 ? 'shrug' : 'down'} mood={has && g > 0.9 ? 'smile' : !has && none > 0 ? 'flat' : 'flat'} hands={has && g > 0.9 ? [[-30, -150], [40, -150]] : undefined}>
								{has && g > 0 && (
									<G x={10} y={-120 - (1 - g) * 300} s={0.55}>
										<Mug />
									</G>
								)}
							</Other>
						);
					})}
					{none > 0 && <Txt text="bez kubka" x={(sx(3) + sx(5)) / 2} y={pv(v, 520, 560)} size={64} color={GREY} draw={none} seed={2230} />}
					{f >= T(4, 'Połowa') && <Txt text="z kubkiem" x={(sx(0) + sx(2)) / 2} y={pv(v, 520, 560)} size={64} color={R_} draw={prog(f, T(4, 'Połowa'), 10)} seed={2231} />}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 2: targ — ponad 5 $ kontra niecałe 3 $ ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const sellP = pk(f, T(7, '5 dolarów') - 4);
	const buyP = pk(f, T(8, 'niecałe 3') - 4);
	const clock = live(f, T(9) - 4, T(10) - 2, 8);
	const bal = prog(f, T(10) - 4, 12);
	const x2 = prog(f, T(10, '2 razy') - 2, 10);
	const lx = pv(v, 560, 700);
	const rx = pv(v, 1360, 1220);
	return (
		<g>
			<Floor x0={pv(v, 260, 420)} x1={pv(v, 1660, 1500)} y={FL} />
			<Txt text="targ" x={960} y={pv(v, 170, 150)} size={pv(v, 100, 90)} draw={prog(f, T(6, 'targ') - 4, 12)} seed={2240} opacity={1 - prog(f, T(10) - 6, 8)} />
			<Other x={lx} y={FL} s={pv(v, 1.2, 0.95)} seed={2241} arms="hold" mood="smile" hands={[[-30, -150], [40, -150]]} draw={prog(f, T(6, 'właściciele') - 4, 12)}>
				<G x={10} y={-120} s={0.6}>
					<Mug />
				</G>
			</Other>
			<Other x={rx} y={FL} s={pv(v, 1.2, 0.95)} seed={2245} flip hair="long" arms="reach" draw={prog(f, T(6, 'pozostali') - 4, 12)} />
			{f >= T(6, 'sprzedać') && <Txt text="sprzedaję" x={lx} y={pv(v, 420, 520)} size={56} color={GREY} draw={prog(f, T(6, 'sprzedać') - 2, 10)} opacity={1 - bal} seed={2246} />}
			{f >= T(6, 'kupić') && <Txt text="kupuję" x={rx} y={pv(v, 420, 520)} size={56} color={GREY} draw={prog(f, T(6, 'kupić') - 2, 10)} opacity={1 - bal} seed={2247} />}
			{sellP > 0 && (
				<G x={lx} y={pv(v, 240, 110)} s={sellP} r={-6}>
					<PriceTag text="ponad 5 $" w={300} size={74} fill={C.yellow} />
				</G>
			)}
			{buyP > 0 && (
				<G x={rx} y={pv(v, 240, 110)} s={buyP} r={6}>
					<PriceTag text="niecałe 3 $" w={320} size={70} />
				</G>
			)}
			{clock > 0 && (
				<G x={960} y={pv(v, 560, 600)} s={clock * 0.9}>
					<Clock h={9} m={Math.min(55, (f - T(9)) * 0.5)} />
					<Txt text="te same zajęcia" x={0} y={210} size={56} color={GREY} seed={2248} />
				</G>
			)}
			{bal > 0 && (
				<G x={960} y={pv(v, 520, 560)} s={bal * pv(v, 1.1, 0.9)}>
					<Balance w={500} tilt={-0.8 * x2} left={<g transform="scale(0.6)"><Mug /></g>} right={<g transform="scale(0.6)"><Mug crest={false} c={LIGHT} /></g>} />
					<Txt text="„mój”" x={-250} y={160} size={64} color={R_} seed={2249} draw={prog(f, T(10, 'mój') - 4, 10)} />
					{x2 > 0 && (
						<G x={0} y={pv(v, -380, -300)} s={pk(f, T(10, '2 razy') - 2)}>
							<Stamp text="× 2" />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3 [tylko film]: kubek co drugie miejsce; 11 wymian w teorii, najwyżej 4 w praktyce ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const seats = T(11, 'drugi') - 6;
	const theory = prog(f, T(12) - 2, 24);
	const real = prog(f, T(13) - 2, 10);
	return (
		<g>
			{Array.from({length: 6}, (_, k) => (
				<G key={k} x={pv(v, 960, 960) + (k - 2.5) * pv(v, 210, 120)} y={pv(v, 330, 300)} s={pk(f, seats + k * 3) * pv(v, 1.9, 1.2)}>
					<Rough shape={{t: 'rect', x: -40, y: -10, w: 80, h: 50}} o={{strokeWidth: 5}} seed={2263 + k} />
					{k % 2 === 0 && (
						<G x={0} y={-20} s={0.3}>
							<Mug />
						</G>
					)}
				</G>
			))}
			{f >= seats && <Txt text="co drugie miejsce" x={pv(v, 960, 960)} y={pv(v, 470, 410)} size={pv(v, 64, 56)} color={GREY} draw={prog(f, seats + 10, 12)} seed={2261} />}
			{Array.from({length: 11}, (_, k) => {
				const done = k < 4;
				const p = clamp01(theory * 11 - k);
				if (p <= 0) return null;
				const x = pv(v, 360 + (k % 6) * 240, 560 + (k % 4) * 260);
				const y = pv(v, 600 + Math.floor(k / 6) * 220, 520 + Math.floor(k / 4) * 200);
				return (
					<G key={k} x={x} y={y} s={0.9} o={real > 0 && !done ? 1 - 0.75 * real : 1}>
						<Arrow x0={-80} y0={0} x1={80} y1={0} draw={p} color={real > 0 && done ? R_ : GREY} seed={2262 + k} />
						<G x={0} y={-30} s={0.32}>
							<Mug />
						</G>
					</G>
				);
			})}
			{theory > 0 && <Txt text="teoria: 11 wymian" x={pv(v, 620, 960)} y={pv(v, 1000, 1080)} size={pv(v, 66, 58)} draw={prog(f, T(12) - 2, 12)} seed={2280} />}
			{real > 0 && (
				<G x={pv(v, 1340, 960)} y={pv(v, 1000, 480)} s={pk(f, T(13) - 2)}>
					<Txt text="w praktyce: najwyżej 4" x={0} y={0} size={pv(v, 70, 62)} color={C.red} seed={2281} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4: nazwa i strata kontra zysk ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 520, 960);
	const str = prog(f, T(14, 'posiadania') + 4, 18);
	const bal = prog(f, T(15) - 4, 12);
	const tilt = 0.9 * prog(f, T(15, 'boli') - 2, 12);
	return (
		<g>
			<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} arms="hold" hands={[[-30, -150], [40, -150]]} mood={f >= T(15, 'stratę') ? 'worry' : 'flat'} strings={[{c: R_, at: 'r', p: str}]}>
				<G x={10} y={-120} s={0.6}>
					<Mug />
				</G>
			</Hero>
			<MarkTitle text="efekt posiadania" x={960} y={pv(v, 170, 140)} f={f} a={T(14, 'efekt')} size={pv(v, 130, 96)} />
			{bal > 0 && (
				<G x={pv(v, 1260, 1200)} y={pv(v, 560, 520)} s={bal * pv(v, 1.1, 0.8)}>
					<Balance w={460} tilt={tilt} left={<Txt text="zysk" x={0} y={-10} size={58} color={SC[3]} seed={2290} />} right={<Stone text="strata" />} />
				</G>
			)}
			{f >= T(15, 'oddanie') && (
				<G x={pv(v, 1260, 1200)} y={pv(v, 860, 840)} s={pk(f, T(15, 'oddanie'))}>
					<Txt text="oddać = stracić" x={0} y={0} size={pv(v, 72, 62)} color={C.red} seed={2291} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5: przymierz, jazda próbna, 30 dni za darmo, dom ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const ex = [T(17), T(18), T(19)];
	const hx = pv(v, 520, 960);
	const home = prog(f, T(20, 'domu') - 6, 12);
	const mine = prog(f, T(21, 'twoja') - 4, 10);
	const tug = f >= T(22, 'oddać') - 4 ? Math.sin((f - T(22, 'oddać')) / 3) * 10 * Math.exp(-(f - T(22, 'oddać')) / 30) : 0;
	return (
		<g>
			{f < T(17) + 6 && (
				<G x={960} y={pv(v, 520, 520)} s={pk(f, T(16) + 4) * pv(v, 1.6, 1.2)} r={swing(f, T(16) + 4, 8)} o={1 - prog(f, T(17) - 4, 8)}>
					<Sign text="SKLEP" size={110} fill={SC[1]} />
				</G>
			)}
			<Txt text="sklepy wiedzą" x={960} y={pv(v, 170, 150)} size={pv(v, 90, 76)} draw={prog(f, T(16) - 2, 12)} opacity={1 - prog(f, T(20) - 6, 8)} seed={2300} />
			{f < T(20) &&
				ex.map((a, k) => {
					const p = pk(f, a - 4);
					if (p <= 0) return null;
					const x = pv(v, 480 + k * 480, 960);
					const y = pv(v, 560, 360 + k * 270);
					return (
						<G key={k} x={x} y={y} s={p * pv(v, 1, 0.8)} r={swing(f, a, 8)} o={1 - prog(f, T(20) - 8, 8)}>
							{k === 0 && (
								<g>
									<G x={0} y={-40} s={1.3}>
										<Dress c={SC[1]} />
									</G>
									<Txt text="przymierz" x={0} y={170} size={64} seed={2301} />
								</g>
							)}
							{k === 1 && (
								<g>
									<G x={0} y={40} s={0.9}>
										<Car color={SC[1]} />
									</G>
									<Txt text="jazda próbna" x={0} y={170} size={64} seed={2302} />
								</g>
							)}
							{k === 2 && (
								<g>
									<Phone w={200}>
										<rect x={-78} y={-120} width={156} height={70} rx={8} fill={SC[3]} />
										<Txt text="30 dni 0 zł" x={0} y={-74} size={34} color={C.paper} seed={2303} />
									</Phone>
									<Txt text="potem płacisz" x={0} y={210} size={56} color={GREY} draw={prog(f, T(19, 'zapłacisz') - 2, 10)} seed={2304} />
								</g>
							)}
						</G>
					);
				})}
			{home > 0 && (
				<g>
					<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
					<G x={pv(v, 1180, 1200)} y={FL} s={home * pv(v, 5, 4)}>
						<House x={0} y={0} lit />
					</G>
					<Hero x={hx + tug} y={FL} s={pv(v, 1.3, 1.05)} seed={540} arms="hold" hands={[[-30, -150], [40, -150]]} mood={mine > 0 ? 'grin' : 'smile'} lean={tug * 0.5}>
						<G x={10} y={-130} s={0.9}>
							<Dress c={SC[1]} />
						</G>
					</Hero>
					{mine > 0 && (
						<G x={hx} y={pv(v, 420, 520)} s={pk(f, T(21, 'twoja') - 4)}>
							<Txt text="moje!" x={0} y={0} size={86} color={R_} seed={2305} />
						</G>
					)}
					{f >= T(22, 'oddać') - 8 && (
						<G x={hx + 260 + tug} y={pv(v, 700, 760)} s={1.3} r={-90}>
							<Hand />
						</G>
					)}
					{f >= T(20, 'ofertą') && f < T(21) + 4 && <Txt text="to już nie oferta" x={pv(v, 1180, 1200)} y={pv(v, 330, 360)} size={66} color={GREY} draw={prog(f, T(20, 'ofertą') - 2, 10)} seed={2306} />}
				</g>
			)}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać — pytanie i data w kalendarzu ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(23, 'rozpoznać');
	const b = T(24) + 6;
	const ahaEnd = T(24, 'zapytaj') - 2;
	const hx = pv(v, 520, 960);
	const showHero = f < q - 2 || f > ahaEnd;
	const ask = prog(f, T(24, 'czy') - 4, 24);
	const cal = prog(f, T(25, 'kalendarz') - 6, 12);
	const ring = prog(f, T(25, 'zaczynasz') - 4, 12);
	const snap = prog(f, T(25, 'zaczynasz') + 10, 18);
	return (
		<g>
			<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
			{showHero && <Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} mood={cal > 0 ? 'smile' : 'flat'} arms={cal > 0 ? 'point' : 'down'} strings={[{c: R_, at: 'r', p: 1, snap}]} />}
			<Aha x={hx} y={FL} s={pv(v, 1.3, 1.1)} a={q} b={b} until={ahaEnd} />
			{f >= T(24) && (
				<G x={pv(v, 1520, 1250)} y={pv(v, 440, 440)} s={pk(f, T(24)) * pv(v, 0.9, 0.6)} o={1 - prog(f, T(25, 'kalendarz') - 8, 8)}>
					<Calendar top="okres próbny" big={f >= T(24, 'czy') ? '30' : '29'} w={260} />
				</G>
			)}
			{ask > 0 && (
				<G x={960} y={pv(v, 150, 150)} s={1}>
					<Txt text="czy kupiłbym to dziś," x={0} y={0} size={pv(v, 80, 62)} draw={ask} seed={2310} />
					<Txt text="gdybym tego nie miał?" x={0} y={pv(v, 90, 74)} size={pv(v, 80, 62)} color={C.red} draw={prog(f, T(24, 'gdybym') - 4, 20)} seed={2311} />
				</G>
			)}
			{cal > 0 && (
				<G x={pv(v, 1420, 1250)} y={pv(v, 560, 560)} s={cal * pv(v, 0.9, 0.6)}>
					<Calendar top="dzień 1" big="1" w={240} />
					<Txt text="koniec próby: 30. dzień" x={0} y={240} size={56} color={C.red} draw={ring} seed={2313} />
					<Rough shape={{t: 'circle', cx: 0, cy: 30, d: 220}} o={{stroke: C.red, strokeWidth: 9}} draw={ring} seed={2312} />
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [0, -20, 1.08], [0, 0, 1.06]],
	[T(1) + 2, 0, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(2) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(4) - 2, 1, [0, 60, 1.04], [0, 60, 1.0], 18],
	[T(6) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(7) + 2, 2, [-200, -40, 1.12], [0, -20, 1.06], 18],
	[T(8) + 2, 2, [200, -40, 1.12], [0, -20, 1.06], 18],
	[T(9) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(11) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(14) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(20) + 2, 5, [0, 40, 1.04], [0, 40, 1.0], 18],
	[T(22) + 2, 5, [-200, 60, 1.12], [0, 60, 1.06], 20],
	[T(23) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(2), R0],
	[T(2) - 14, T(6), R1],
	[T(6) - 14, T(11), R2],
	[T(11) - 14, T(14), R3],
	[T(14) - 14, T(16), R4],
	[T(16) - 14, T(23), R5],
	[T(23) - 14, 99999, R6],
];
const HITS = [T(0, 'więcej'), T(4, 'dostała'), T(7, '5 dolarów'), T(8, 'niecałe 3'), T(10, '2 razy'), T(13), T(14, 'efekt'), T(21, 'twoja'), T(23, 'rozpoznać'), T(25, 'kalendarz')].map((t) => [t, 0.7] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="sk5_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={4} />}>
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

export const SkS5: React.FC = () => (
	<WithCard card={<TrickCard i={4} />}>
		<Scene />
	</WithCard>
);
export const S5_KEEP = keepFrom(LINES, [11, 12, 13], null, S5_FRAMES);
export const S5S_SCENE = keepLen(S5_KEEP);
export const SkS5S: React.FC = () => (
	<ShortWithCta sceneFrames={S5S_SCENE} i={4}>
		<CutShort keep={S5_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
