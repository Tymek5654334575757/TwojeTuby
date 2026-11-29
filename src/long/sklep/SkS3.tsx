// Sztuczka 3: efekt zera (Shampanier, Mazar, Ariely: Kiss za 1 cent i Lindt za 15). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './sk3.gen';
import {
	C, Rough, Txt, G, makeT, ip, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, VHead, WithCard, TrickCard, Hero, Aha, Scribble,
	ExpCard, MarkTitle, Arrow, Stamp, Floor, PriceTag, Thought, Balance, Check, Bar, Gearwheel, Gift, Stone, Car,
	CutShort, keepFrom, keepLen, ShortWithCta, RW, SC, GREY, LIGHT, FPS, clamp01, type Shot,
	Kiss, Truffle, Sign, Basket, Dots, Dress, Mug, Wine,
} from './skit';

const T = makeT(LINES);
export const S3_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const GR = SC[2];
const FL = 900;

// Stoisko z daszkiem w paski, (0,0) = środek lady (góra blatu).
const Booth: React.FC<{w?: number; draw?: number}> = ({w = 760, draw = 1}) => (
	<g>
		<Rough shape={{t: 'rect', x: -w / 2, y: 0, w, h: 220}} o={{fill: '#C9A47A', fillStyle: 'hachure', hachureGap: 12, strokeWidth: 7}} draw={draw} seed={1900} />
		<Rough shape={{t: 'line', x1: -w / 2 + 20, y1: 0, x2: -w / 2 + 20, y2: -420}} o={{strokeWidth: 7}} draw={draw} seed={1901} />
		<Rough shape={{t: 'line', x1: w / 2 - 20, y1: 0, x2: w / 2 - 20, y2: -420}} o={{strokeWidth: 7}} draw={draw} seed={1902} />
		{Array.from({length: 8}, (_, k) => (
			<Rough key={k} shape={{t: 'path', d: `M ${-w / 2 - 20 + (k * (w + 40)) / 8} -420 L ${-w / 2 - 20 + ((k + 1) * (w + 40)) / 8} -420 L ${-w / 2 - 20 + ((k + 1) * (w + 40)) / 8} -350 Q ${-w / 2 - 20 + ((k + 0.5) * (w + 40)) / 8} -320 ${-w / 2 - 20 + (k * (w + 40)) / 8} -350 Z`}} o={{fill: k % 2 ? C.paper : C.red, fillStyle: 'solid', strokeWidth: 5}} draw={draw} seed={1903 + k} />
		))}
	</g>
);
// Tabliczka ceny w centach; old = stara cena przekreślona.
const Cents: React.FC<{text: string; old?: string; ch?: number; color?: string}> = ({text, old, ch = 0, color = C.red}) => (
	<g>
		<Rough shape={{t: 'rect', x: -90, y: -60, w: 180, h: 110}} o={{fill: C.paper, fillStyle: 'solid', strokeWidth: 5}} seed={1915} />
		{old && ch < 1 && <Txt text={old} x={0} y={22} size={70} opacity={1 - ch} seed={1916} />}
		{old && ch > 0 && ch < 1 && <Rough shape={{t: 'line', x1: -60, y1: 10, x2: 60, y2: -10}} o={{stroke: C.red, strokeWidth: 8}} draw={ch * 2} seed={1917} />}
		{(!old || ch >= 1) && <Txt text={text} x={0} y={22} size={70} color={color} seed={1918} />}
	</g>
);

// ---------- pokój 0: „gratis” wyłącza liczenie ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const sign = T(0, 'słowo');
	const tag = prog(f, T(1, 'obniża') - 6, 10);
	const calc = prog(f, T(2) - 6, 10);
	const off = prog(f, T(2, 'liczenie') - 2, 12);
	const hx = pv(v, 520, 960);
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 1720, 1500)} y={pv(v, FL, 1060)} />
			<G x={pv(v, 1220, 960)} y={pv(v, 300, 230)} s={pk(f, sign - 4) * pv(v, 1.6, 1.25)} r={swing(f, sign, 10) - 4}>
				<Sign text="GRATIS!" size={100} />
			</G>
			{tag > 0 && (
				<G x={pv(v, 1220, 660)} y={pv(v, 620, 560)} s={tag} r={6}>
					<PriceTag text="cena?" w={300} size={84} seed={1920} />
					<Rough shape={{t: 'line', x1: -110, y1: -70, x2: 150, y2: 70}} o={{stroke: GREY, strokeWidth: 8}} draw={prog(f, T(1, 'ceny') - 2, 8)} seed={1921} />
				</G>
			)}
			<Hero x={hx} y={pv(v, FL, 1060)} s={pv(v, 1.3, 1.0)} seed={540} look={1} mood={off > 0 ? 'grin' : 'wow'} arms={f >= sign && f < T(1) ? 'up' : 'down'} />
			{calc > 0 && (
				<G x={hx + pv(v, 60, 200)} y={pv(v, 330, 640)} s={calc * pv(v, 0.9, 0.75)}>
					<Thought w={300} h={230} tail={[-0.6, 1]}>
						<Gearwheel r={58} teeth={10} ang={off > 0 ? 0 : f * 6} fill={LIGHT} />
						{off > 0 && <Rough shape={{t: 'line', x1: -90, y1: -70, x2: 90, y2: 70}} o={{stroke: C.red, strokeWidth: 12}} draw={off} seed={1922} />}
					</Thought>
				</G>
			)}
		</g>
	);
};

// ---------- pokój 1: stoisko, 1 cent i 15 centów, 73% ----------
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const bx = pv(v, 760, 960);
	const by = pv(v, 700, 760);
	const booth = prog(f, T(3) + 6, 24);
	const kiss = T(4, "Hershey's") - 4;
	const lindt = T(4, 'Lindt') - 4;
	const cents = [T(5, '1 centa') - 4, T(5, '15') - 4];
	const bars = f >= T(6) - 6;
	return (
		<g>
			<G x={pv(v, 1420, 960)} y={pv(v, 200, 140)} s={pv(v, 0.75, 0.7)}>
				<ExpCard year="2007" who="Shampanier, Mazar, Ariely" f={f} a={T(3) + 4} out={T(5) - 4} />
			</G>
			<G x={bx} y={by}>
				<Booth draw={booth} w={pv(v, 760, 720)} />
				<G x={-170} y={0} s={pk(f, kiss) * 1.3}>
					<Kiss />
				</G>
				<G x={170} y={0} s={pk(f, lindt) * 1.3}>
					<Truffle />
				</G>
				<G x={-170} y={120} s={pk(f, cents[0])}>
					<Cents text="1 ¢" />
				</G>
				<G x={170} y={120} s={pk(f, cents[1])}>
					<Cents text="15 ¢" />
				</G>
			</G>
			{f >= kiss + 4 && <Txt text="zwykła" x={bx - 170} y={by - 210} size={54} color={GREY} draw={prog(f, kiss + 4, 10)} seed={1930} />}
			{f >= lindt + 4 && <Txt text="lepsza" x={bx + 170} y={by - 210} size={54} color={GREY} draw={prog(f, lindt + 4, 10)} seed={1931} />}
			{bars && (
				<g>
					<Rough shape={{t: 'line', x1: pv(v, 1260, 600), y1: pv(v, 840, 1040), x2: pv(v, 1700, 1320), y2: pv(v, 840, 1040)}} o={{strokeWidth: 6, stroke: pv(v, C.ink, 'none')}} seed={1932} />
					{!v && <Bar x={1360} base={840} v={27} f={f} a={T(6) - 4} w={140} hMax={520} color={LIGHT} under="Kiss" />}
					{!v && <Bar x={1600} base={840} v={73} f={f} a={T(6) - 4} w={140} hMax={520} color={C.yellow} under="Lindt" />}
					{v && (
						<G x={960} y={180} s={pk(f, T(6) - 4)}>
							<Txt text="73% → Lindt" x={0} y={0} size={96} color={C.red} seed={1933} />
						</G>
					)}
				</g>
			)}
			{f >= T(7, '14 centów') && (
				<G x={pv(v, 1480, 960)} y={pv(v, 200, 330)} s={pk(f, T(7, '14 centów'))}>
					<Txt text="+14 ¢ = dużo lepsza" x={0} y={0} size={pv(v, 64, 64)} seed={1934} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: obniżka o cent, zero, 31% i 69% ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const bx = pv(v, 760, 960);
	const by = pv(v, 700, 760);
	const ch = prog(f, T(8, 'obniżyli') - 2, 14);
	const zero = f >= T(9, 'zero') - 2;
	const diff = live(f, T(10) - 4, T(11) - 2, 8);
	const kissBar = 27 + (69 - 27) * prog(f, T(12) - 4, 20);
	const lindtBar = 73 - (73 - 31) * prog(f, T(11, '31%') - 6, 20);
	const four = prog(f, T(13) - 2, 10);
	return (
		<g>
			<G x={bx} y={by}>
				<Booth w={pv(v, 760, 720)} />
				<G x={-170} y={0} s={1.3 * (zero ? 1 + 0.1 * Math.sin((f - T(9, 'zero')) / 4) * Math.exp(-(f - T(9, 'zero')) / 40) : 1)}>
					<Kiss />
				</G>
				<G x={170} y={0} s={1.3}>
					<Truffle />
				</G>
				<G x={-170} y={120} s={zero ? pk(f, T(9, 'zero') - 2) : 1}>
					<Cents text="0 ¢" old="1 ¢" ch={ch} />
				</G>
				<G x={170} y={120}>
					<Cents text="14 ¢" old="15 ¢" ch={ch} />
				</G>
				{zero && (
					<G x={-170} y={-260} s={pk(f, T(9, 'zero'))} r={-8}>
						<Sign text="GRATIS" size={56} />
					</G>
				)}
				{diff > 0 && (
					<g opacity={diff}>
						<Arrow x0={-120} y0={250} x1={120} y1={250} draw={1} color={GREY} seed={1940} />
						<Txt text="różnica: 14 ¢" x={0} y={pv(v, 330, 330)} size={66} color={GREY} seed={1941} />
					</g>
				)}
			</G>
			{!v && f >= T(11) - 8 && (
				<g>
					<Rough shape={{t: 'line', x1: 1260, y1: 840, x2: 1700, y2: 840}} o={{strokeWidth: 6}} seed={1942} />
					<Bar x={1360} base={840} v={kissBar} f={f} a={-20} w={140} hMax={520} color={GR} under="Kiss" />
					<Bar x={1600} base={840} v={lindtBar} f={f} a={-20} w={140} hMax={520} color={C.yellow} under="Lindt" />
				</g>
			)}
			{v && f >= T(11) - 4 && (
				<G x={960} y={170} s={pk(f, T(11) - 4)}>
					<Txt text={f >= T(12) - 4 ? 'darmowa Kiss: 69%' : 'Lindt: 31%'} x={0} y={0} size={86} color={C.red} seed={1943} />
				</G>
			)}
			{four > 0 && (
				<G x={pv(v, 1500, 960)} y={pv(v, 170, 330)} s={four}>
					<Stamp text="4 na 10 zmieniło wybór" rot={-4} s={pv(v, 0.9, 0.8)} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 3 [tylko film]: prawie 400 osób, powtórki ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const d = prog(f, T(14) - 4, 50);
	return (
		<g>
			<G x={pv(v, 400, 560)} y={pv(v, 250, 150)} s={pv(v, 1, 0.9)}>
				<Dots n={400} cols={25} gap={36} r={11} col={(i) => (i % 10 < 7 ? GR : C.yellow)} draw={d} />
			</G>
			<Txt text="prawie 400 osób" x={960} y={pv(v, 180, 90)} size={pv(v, 80, 70)} draw={prog(f, T(14) + 6, 12)} seed={1950} />
			{[0, 1, 2].map((k) =>
				f >= T(15, 'Kolejne') + k * 8 ? (
					<G key={k} x={pv(v, 640 + k * 320, 700 + k * 260)} y={pv(v, 940, 1010)} s={pk(f, T(15, 'Kolejne') + k * 8)}>
						<Check ok draw={prog(f, T(15, 'Kolejne') + k * 8, 10)} />
					</G>
				) : null,
			)}
		</g>
	);
};

// ---------- pokój 4: dlaczego — ryzyko znika przy zerze; nazwa ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hx = pv(v, 520, 960);
	const q = live(f, T(16) - 2, T(17) + 6, 6);
	const bal = prog(f, T(17) - 4, 12) * (1 - prog(f, T(20) - 4, 8));
	const risk = prog(f, T(17, 'ryzyko') - 4, 10) * (1 - prog(f, T(18, 'zero') - 2, 10));
	const shine = prog(f, T(19, 'wad') - 4, 12);
	const tilt = 0.9 * risk - 0.6 * prog(f, T(18, 'zero'), 14);
	const str = prog(f, T(20, 'zera') + 4, 18);
	return (
		<g>
			<Floor x0={pv(v, 220, 420)} x1={pv(v, 1700, 1500)} y={FL} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} mood={shine > 0.5 ? 'grin' : q > 0 ? 'worry' : 'flat'} arms={f >= T(20) ? 'reach' : 'down'} strings={[{c: GR, at: 'r', p: str}]} />
			{q > 0 && <Txt text="?" x={hx + 140} y={pv(v, 420, 500)} size={200} color={C.blue} opacity={q} seed={1960} />}
			{bal > 0 && (
				<G x={pv(v, 1250, 1200)} y={pv(v, 560, 520)} s={bal * pv(v, 1.1, 0.85)}>
					<Balance
						w={460}
						tilt={tilt}
						left={
							<g>
								<G x={0} y={0} s={0.7}>
									<Kiss />
								</G>
								{shine > 0 && <circle cx={0} cy={-36} r={70} fill={C.yellow} opacity={0.35 * shine} />}
							</g>
						}
						right={
							risk > 0 ? (
								<g opacity={risk}>
									<Stone text="ryzyko" />
								</g>
							) : null
						}
					/>
					{f >= T(17, 'przepłacić') && f < T(18, 'zero') && <Txt text="przepłacę? pożałuję?" x={0} y={250} size={56} color={GREY} draw={prog(f, T(17, 'przepłacić') - 2, 12)} seed={1961} />}
					{f >= T(18, 'zero') - 2 && f < T(20) && <Txt text="0 ¢ = zero ryzyka?" x={0} y={250} size={60} color={C.red} draw={prog(f, T(18, 'zero') - 2, 12)} seed={1962} />}
				</G>
			)}
			<MarkTitle text="efekt zera" x={960} y={pv(v, 170, 140)} f={f} a={T(20, 'efekt')} size={pv(v, 140, 110)} />
		</g>
	);
};

// ---------- pokój 5: sklepowe gratisy, koszyk rośnie ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const ex = [T(22), T(23), T(24)];
	const add = (k: number) => prog(f, T(25, 'Dokładamy') + k * 9, 12);
	return (
		<g>
			<Txt text="sklepy znają go od dawna" x={960} y={pv(v, 190, 150)} size={pv(v, 80, 64)} draw={prog(f, T(21) - 2, 14)} seed={1970} opacity={1 - prog(f, T(22) - 6, 8)} />
			{ex.map((a, k) => {
				const p = pk(f, a - 4);
				if (p <= 0) return null;
				const x = pv(v, [380, 960, 1560][k], 960);
				const y = pv(v, 330, 130 + k * 190);
				return (
					<G key={k} x={x} y={y} s={p * pv(v, 1, 0.8)} r={swing(f, a, 8) + (k - 1) * 3}>
						{k === 0 && <Sign text="2. sztuka GRATIS" size={52} />}
						{k === 1 && <Sign text="dostawa 0 zł od 100 zł" size={46} fill={C.blue} />}
						{k === 2 && (
							<g>
								<G x={-150} y={30} s={0.7}>
									<Gift color={C.red} />
								</G>
								<Txt text="prezent!" x={60} y={20} size={70} color={C.red} seed={1971} />
							</g>
						)}
					</G>
				);
			})}
			<G x={pv(v, 960, 960)} y={pv(v, 1000, 1080)} s={pv(v, 1.6, 1.25) * prog(f, T(25) - 8, 12)}>
				<Basket w={300}>
					{[<Mug key="m" s={0.6} />, <G key="d" s={0.4}><Dress /></G>, <Wine key="w" s={0.45} />, <G key="g" s={0.35}><Gift /></G>].map((el, k) => {
						const p = add(k);
						if (p <= 0) return null;
						return (
							<G key={k} x={-90 + k * 60} y={-110 - (1 - p) * 380} r={(k - 1.5) * 12}>
								{el}
							</G>
						);
					})}
				</Basket>
			</G>
			{f >= T(25, 'planowaliśmy') && <Txt text="nie planowałem…" x={pv(v, 1400, 1250)} y={pv(v, 800, 760)} size={66} color={GREY} draw={prog(f, T(25, 'planowaliśmy'), 12)} seed={1972} />}
		</g>
	);
};

// ---------- pokój 6: jak to rozpoznać — policz całość ----------
const ROWS: [string, string, string][] = [
	['chciałem', '60 zł', 'Policz'],
	['dołożone', '40 zł', 'całość'],
	['dostawa', '0 zł', 'naprawdę'],
];
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(26, 'rozpoznać');
	const b = T(27);
	const ahaEnd = T(27, 'całość') - 2;
	const hx = pv(v, 460, 960);
	const showHero = f < q - 2 || f > ahaEnd;
	const rec = prog(f, T(27, 'Policz') - 2, 12);
	const total = prog(f, T(27, 'kupić') - 2, 12);
	const hl = prog(f, T(28, '40 zł') - 2, 10);
	const stamp = f >= T(28, 'nie');
	const rx = pv(v, 1230, 1180);
	const ry = pv(v, 200, 120);
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 1720, 1500)} y={pv(v, FL, 1080)} />
			{showHero && <Hero x={hx} y={pv(v, FL, 1080)} s={pv(v, 1.25, 0.85)} seed={540} mood={stamp ? 'smile' : 'flat'} arms={f >= T(27) && f < T(28) ? 'point' : 'down'} strings={[{c: GR, at: 'r', p: 1, snap: prog(f, T(28, 'nie') + 6, 18)}]} />}
			<Aha x={hx} y={pv(v, FL, 1080)} s={pv(v, 1.25, 0.85)} a={q} b={b} until={ahaEnd} />
			{rec > 0 && (
				<G x={rx} y={ry} s={rec * pv(v, 1, 0.8)}>
					<Rough shape={{t: 'path', d: 'M -230 0 L 230 0 L 230 600 L 200 620 L 170 600 L 140 620 L 110 600 L 80 620 L 50 600 L 20 620 L -10 600 L -40 620 L -70 600 L -100 620 L -130 600 L -160 620 L -190 600 L -230 620 Z'}} o={{fill: '#FFFDF6', fillStyle: 'solid', strokeWidth: 5}} seed={1980} />
					<Txt text="paragon" x={0} y={70} size={60} color={GREY} seed={1981} />
					{ROWS.map(([a, p], k) => (
						<g key={k} opacity={prog(f, T(27, 'Policz') + 6 + k * 8, 8)}>
							<Txt text={a} x={-200} y={170 + k * 90} size={56} anchor="start" seed={1982 + k} />
							<Txt text={p} x={200} y={170 + k * 90} size={56} anchor="end" color={k === 1 && hl > 0 ? C.red : C.ink} seed={1985 + k} />
						</g>
					))}
					{hl > 0 && <Rough shape={{t: 'ellipse', cx: 150, cy: 240, w: 170, h: 90}} o={{stroke: C.red, strokeWidth: 7}} draw={hl} seed={1988} />}
					<Rough shape={{t: 'line', x1: -200, y1: 445, x2: 200, y2: 445}} o={{strokeWidth: 5}} draw={total} seed={1989} />
					<Txt text="razem" x={-200} y={520} size={64} anchor="start" draw={total} seed={1990} />
					<Txt text="100 zł" x={200} y={520} size={64} anchor="end" color={C.red} draw={total} seed={1991} />
				</G>
			)}
			{stamp && (
				<G x={pv(v, 1230, 1180)} y={pv(v, 760, 640)} s={pk(f, T(28, 'nie')) * pv(v, 0.9, 0.7)}>
					<Stamp text="dostawa = 40 zł" rot={-8} />
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [40, -20, 1.08], [0, 0, 1.06]],
	[T(1) + 2, 0, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(3) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(5) + 2, 1, [-200, 80, 1.12], [0, 40, 1.06], 22],
	[T(6) - 2, 1, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(8) + 2, 2, [-200, 80, 1.12], [0, 40, 1.06], 14],
	[T(11) - 2, 2, [0, 0, 1.0], [0, 0, 1.0], 18],
	[T(13) + 2, 2, [60, 0, 1.0], [0, 0, 1.0], 16],
	[T(14) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(18) + 2, 4, [120, 20, 1.08], [0, 20, 1.04], 20],
	[T(20) - 4, 4, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(21) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(25) + 6, 5, [0, 160, 1.12], [0, 120, 1.06], 22],
	[T(26) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(27, 'Policz') + 6, 6, [160, 60, 1.04], [0, 60, 1.0], 22],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(3), R0],
	[T(3) - 14, T(8), R1],
	[T(8) - 14, T(14), R2],
	[T(14) - 14, T(16), R3],
	[T(16) - 14, T(21), R4],
	[T(21) - 14, T(26), R5],
	[T(26) - 14, 99999, R6],
];
const HITS = [T(0, 'gratis'), T(2, 'liczenie'), T(6), T(9, 'zero'), T(12), T(13), T(18, 'zero'), T(20, 'efekt'), T(26, 'rozpoznać'), T(28, 'nie')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="sk3_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={2} />}>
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

export const SkS3: React.FC = () => (
	<WithCard card={<TrickCard i={2} />}>
		<Scene />
	</WithCard>
);
export const S3_KEEP = keepFrom(LINES, [14, 15], null, S3_FRAMES);
export const S3S_SCENE = keepLen(S3_KEEP);
export const SkS3S: React.FC = () => (
	<ShortWithCta sceneFrames={S3S_SCENE} i={2}>
		<CutShort keep={S3_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
