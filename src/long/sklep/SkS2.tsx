// Sztuczka 2: wabik (Ariely, oferta tygodnika The Economist; kawa S/M/L). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './sk2.gen';
import {
	C, Rough, Txt, G, makeT, ip, pk, swing, prog, live, pv, on, shots, hitsAt, Stage, VHead, WithCard, TrickCard, Hero, Aha, Scribble,
	ExpCard, MarkTitle, Arrow, Stamp, Floor, PriceTag, Thought, Balance, Check, Hand, Bar,
	CutShort, keepFrom, keepLen, ShortWithCta, RW, SC, GREY, LIGHT, FPS, clamp01, type Shot,
	Duck, Magazine, Screen, Offer, Dots, Cup, Sign,
} from './skit';

const T = makeT(LINES);
export const S2_FRAMES = Math.round((LINES[LINES.length - 1].e + 1.0) * FPS);
const B = SC[1];
const FL = 900;
const WWW = <Screen w={150} />;
const PAP = <Magazine w={110} title="" />;
const BOTH = (
	<g>
		<G x={-40} y={0} s={0.85}>
			<Magazine w={110} title="" />
		</G>
		<G x={50} y={20} s={0.7}>
			<Screen w={150} />
		</G>
	</g>
);

// ---------- pokój 0: menu, pozycja bez chętnych, wabik ----------
const R0: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const bx = pv(v, 1150, 960);
	const by = pv(v, 430, 380);
	const dusty = prog(f, T(0, 'nikt') - 4, 12);
	const duck = prog(f, T(1, 'właśnie') - 4, 14);
	const rows = ['opcja 1', 'opcja 2', 'opcja 3'];
	return (
		<g>
			<Floor x0={pv(v, 200, 420)} x1={pv(v, 1720, 1500)} y={pv(v, FL, 1060)} />
			<G x={bx} y={by} s={pk(f, 2) * pv(v, 1, 0.9)}>
				<Rough shape={{t: 'rect', x: -330, y: -260, w: 660, h: 520}} o={{fill: '#2F3B33', fillStyle: 'solid', strokeWidth: 8}} seed={1700} />
				<Txt text="oferta" x={0} y={-180} size={80} color={C.paper} seed={1701} />
				{rows.map((r, k) => (
					<g key={k} opacity={k === 1 ? 1 - 0.6 * dusty : 1}>
						<Txt text={r} x={-260} y={-70 + k * 120} size={66} color={C.paper} anchor="start" draw={prog(f, 8 + k * 6, 12)} seed={1702 + k} />
						<Txt text={['59 $', '125 $', '125 $'][k]} x={260} y={-70 + k * 120} size={66} color={C.yellow} anchor="end" draw={prog(f, 14 + k * 6, 10)} seed={1705 + k} />
					</g>
				))}
				{dusty > 0 && duck <= 0 && <Txt text="0 chętnych" x={0} y={110} size={50} color={C.red} draw={dusty} seed={1708} />}
				{duck > 0 && (
					<G x={0} y={78} s={1.1 * duck} r={swing(f, T(1, 'właśnie'), 10)}>
						<Duck />
					</G>
				)}
			</G>
			<Hero x={pv(v, 470, 960)} y={pv(v, FL, 1060)} s={pv(v, 1.3, 1.0)} seed={540} look={1} mood={duck > 0 ? 'wow' : 'flat'} />
		</g>
	);
};

// ---------- pokój 1: oferta tygodnika ----------
const OFF = [
	{w: 'internetowa', title: 'internet', price: '59 $', icon: WWW},
	{w: 'Papierowa', title: 'papier', price: '125 $', icon: PAP},
	{w: 'razem', title: 'papier + internet', price: '125 $', icon: BOTH},
];
const R1: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const mag = prog(f, T(2) - 6, 12) * (1 - prog(f, T(3) - 4, 10));
	const cue = [T(3, 'internetowa'), T(4), T(5, 'razem')];
	const q = prog(f, T(6) - 2, 10);
	const shake = f >= T(6, 'papier') && f < T(6) + 60 ? Math.sin(f * 1.3) * 5 : 0;
	return (
		<g>
			{mag > 0 && (
				<G x={960} y={pv(v, 520, 520)} s={mag * 1.8} r={swing(f, T(2, 'tygodnika'), 8)}>
					<Magazine w={220} title="The Economist" />
				</G>
			)}
			{mag > 0 && <Txt text="Dan Ariely, ekonomista" x={960} y={pv(v, 950, 960)} size={pv(v, 70, 60)} color={GREY} draw={prog(f, T(2, 'Dan') - 4, 12)} opacity={mag} seed={1709} />}
			{OFF.map((o, k) => {
				const p = prog(f, cue[k] - 4, 12);
				if (p <= 0) return null;
				return (
					<G key={k} x={pv(v, 520 + k * 440, 960)} y={pv(v, 500, 160 + k * 300)} s={p * pv(v, 1.35, 0.7)} r={k === 1 ? shake : 0}>
						<Offer w={300} title={o.title} price={o.price} icon={o.icon} seed={1710 + k * 4} />
					</G>
				);
			})}
			{f >= T(5, '125') && (
				<G x={pv(v, 1180, 1240)} y={pv(v, 800, 610)} s={pk(f, T(5, '125'))}>
					<Txt text="=" x={0} y={30} size={160} color={C.red} seed={1725} />
				</G>
			)}
			{q > 0 && (
				<G x={pv(v, 960, 960)} y={pv(v, 1000, 1070)} s={q}>
					<Txt text="kto weźmie sam papier?" x={0} y={0} size={pv(v, 74, 56)} color={B} seed={1726} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 2: 100 studentów, wybory z wabikiem ----------
const R2: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const dotsP = prog(f, T(7, '100') - 6, 40);
	const c16 = prog(f, T(9) - 2, 10);
	const c84 = prog(f, T(10) - 2, 24);
	const col = (i: number) => (i < 16 ? (c16 > i / 16 ? B : C.paper) : c84 > (i - 16) / 84 ? C.yellow : C.paper);
	const base = pv(v, 820, 1020);
	const bx = (k: number) => pv(v, 1180 + k * 210, 600 + k * 180);
	return (
		<g>
			<G x={pv(v, 430, 960)} y={pv(v, 170, 140)} s={pv(v, 0.75, 0.7)}>
				<ExpCard year="MIT" who="Dan Ariely, 100 studentów" f={f} a={T(7) + 2} />
			</G>
			<G x={pv(v, 230, 1120)} y={pv(v, 380, 330)} s={pv(v, 1.25, 0.75)}>
				<Dots col={col} draw={dotsP} />
			</G>
			{f >= T(8) - 6 && (
				<g>
					<Rough shape={{t: 'line', x1: bx(0) - 110, y1: base, x2: bx(2) + 110, y2: base}} o={{strokeWidth: 6}} seed={1730} />
					<Bar x={bx(0)} base={base} v={16} f={f} a={T(9) - 2} w={pv(v, 140, 120)} hMax={500} color={B} under="www" />
					<G x={bx(1)} y={base} s={pk(f, T(8, 'nikt') - 2)}>
						<Txt text="0" x={0} y={-24} size={84} color={C.red} seed={1731} />
						<Txt text="papier" x={0} y={66} size={54} color={GREY} seed={1732} />
					</G>
					<Bar x={bx(2)} base={base} v={84} f={f} a={T(10) - 2} w={pv(v, 140, 120)} hMax={500} color={C.yellow} under="pakiet" />
				</g>
			)}
		</g>
	);
};

// ---------- pokój 3: bez wabika ----------
const R3: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const er = prog(f, T(11, 'usunął') - 2, 12);
	const re = prog(f, T(12, '68') - 6, 30);
	const col = (i: number) => (i < 16 ? B : i < 68 ? (re > (i - 16) / 52 ? B : C.yellow) : C.yellow);
	const base = pv(v, 820, 1020);
	const v1 = 16 + (68 - 16) * prog(f, T(12, '68') - 4, 20);
	const v2 = 84 - (84 - 32) * prog(f, T(12, '32') - 4, 20);
	const bx = (k: number) => pv(v, 1180 + k * 210, 600 + k * 180);
	const half = prog(f, T(13, 'połowy') - 4, 12);
	return (
		<g>
			<G x={pv(v, 230, 1120)} y={pv(v, 380, 330)} s={pv(v, 1.25, 0.75)}>
				<Dots col={col} />
			</G>
			<Rough shape={{t: 'line', x1: bx(0) - 110, y1: base, x2: bx(2) + 110, y2: base}} o={{strokeWidth: 6}} seed={1740} />
			<Bar x={bx(0)} base={base} v={v1} f={f} a={-20} w={pv(v, 140, 120)} hMax={500} color={B} under="www" />
			<Bar x={bx(2)} base={base} v={v2} f={f} a={-20} w={pv(v, 140, 120)} hMax={500} color={C.yellow} under="pakiet" />
			<g opacity={1 - prog(f, T(11, 'chciał') + 10, 10)}>
				<Txt text="0" x={bx(1)} y={base - 24} size={84} color={C.red} seed={1741} />
				<Txt text="papier" x={bx(1)} y={base + 66} size={54} color={GREY} seed={1742} />
				<Scribble x={bx(1) - 80} y={base - 100} w={160} h={190} draw={er} seed={1743} />
			</g>
			{half > 0 && (
				<G x={pv(v, 960, 960)} y={pv(v, 170, 120)} s={half * pv(v, 1, 0.85)}>
					<Stamp text="ponad połowa zmieniła zdanie" rot={-4} />
				</G>
			)}
			{f >= T(13, 'nikt') - 4 && f < T(14) && (
				<G x={bx(1)} y={base - 180} s={0.8 * prog(f, T(13, 'nikt') - 4, 10)}>
					<Duck />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 4: to wabik — porównujemy to, co obok ----------
const R4: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const name = T(14, 'wabik');
	const str = prog(f, name + 6, 18);
	const glow = live(f, T(16, 'okazję') - 4, T(17) - 4, 8);
	const lone = prog(f, T(17) - 4, 10) * (1 - prog(f, T(19) - 6, 8));
	const pair = prog(f, T(18, 'obok') - 6, 12);
	const hx = pv(v, 520, 960);
	return (
		<g>
			<Floor x0={pv(v, 260, 420)} x1={pv(v, 1660, 1500)} y={FL} />
			<Hero x={hx} y={FL} s={pv(v, 1.3, 1.1)} seed={540} look={1} mood={glow > 0.5 ? 'grin' : 'flat'} arms={glow > 0.5 ? 'reach' : 'down'} strings={[{c: B, at: 'r', p: str}]} />
			<MarkTitle text="wabik" x={960} y={pv(v, 170, 140)} f={f} a={name} size={pv(v, 150, 120)} out={T(17) - 4} />
			{f < T(17) && (
				<g opacity={1 - prog(f, T(17) - 8, 8)}>
					<G x={pv(v, 1100, 1220)} y={pv(v, 820, 560)} s={pk(f, name - 2) * pv(v, 2.0, 1.1)} r={swing(f, name, 10)}>
						<Duck />
					</G>
					{f >= T(15, 'niczego') && (
						<G x={pv(v, 1100, 1220)} y={pv(v, 520, 330)} s={pk(f, T(15, 'niczego'))}>
							<Txt text="sprzedaż: 0" x={0} y={0} size={70} color={GREY} seed={1750} />
						</G>
					)}
					{f >= T(16) - 4 && (
						<G x={pv(v, 1530, 1260)} y={pv(v, 560, 820)} s={prog(f, T(16) - 4, 10) * pv(v, 1.15, 0.7)}>
							{glow > 0 && <circle r={230} fill={C.yellow} opacity={0.35 * glow} />}
							<Offer w={280} title="pakiet" price="125 $" icon={BOTH} seed={1752} />
							{glow > 0 && <Txt text="okazja!" x={0} y={-230} size={80} color={C.red} opacity={glow} seed={1756} />}
						</G>
					)}
				</g>
			)}
			{lone > 0 && (
				<G x={pv(v, 1250, 1050)} y={pv(v, 520, 380)} s={lone * pv(v, 1.3, 0.85)}>
					<G x={-pair * 200} y={0}>
						<Offer w={260} title="papier" price="125 $" icon={PAP} seed={1760} />
					</G>
					{pair <= 0 && <Txt text="?" x={190} y={20} size={160} color={B} seed={1764} />}
					{pair > 0 && (
						<G x={200} y={0} s={pair}>
							<Offer w={260} title="papier + www" price="125 $" icon={BOTH} seed={1765} />
						</G>
					)}
				</G>
			)}
		</g>
	);
};

// ---------- pokój 5: waga porównań ----------
const R5: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const hard = live(f, T(19) - 4, T(20) - 4, 8);
	const easy = prog(f, T(20) - 4, 10);
	const tilt = hard > 0 ? Math.sin(f / 5) * 0.6 : -0.9 * prog(f, T(20, 'sekundę') - 4, 14);
	const win = prog(f, T(21, 'wygrywa') - 2, 10);
	return (
		<g>
			<G x={pv(v, 960, 960)} y={pv(v, 620, 640)} s={pv(v, 1.25, 1.0)}>
				<Balance
					w={520}
					tilt={tilt}
					left={hard > 0 ? <g transform="scale(0.8)">{WWW}</g> : <g transform="scale(0.8)">{BOTH}</g>}
					right={hard > 0 ? <g transform="scale(0.8)">{PAP}</g> : <g transform="scale(0.8)">{PAP}</g>}
				/>
			</G>
			{hard > 0 && <Txt text="trudno porównać" x={960} y={pv(v, 200, 170)} size={pv(v, 90, 74)} color={GREY} opacity={hard} seed={1770} />}
			{easy > 0 && <Txt text="ta sama cena: 125 $" x={960} y={pv(v, 200, 170)} size={pv(v, 90, 70)} draw={easy} seed={1771} />}
			{win > 0 && (
				<G x={pv(v, 620, 700)} y={pv(v, 330, 330)} s={win}>
					<Check ok draw={win} s={1.3} />
				</G>
			)}
			{f >= T(21, 'mądrym') && (
				<G x={pv(v, 1460, 1220)} y={pv(v, 360, 940)} s={pk(f, T(21, 'mądrym'))}>
					<Txt text="„mądry wybór”" x={0} y={0} size={pv(v, 80, 66)} color={C.red} seed={1772} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 6 [tylko film]: 1982, asymetryczna dominacja ----------
const R6: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const name = prog(f, T(23, 'asymetrycznej') - 4, 24);
	return (
		<g>
			<G x={960} y={pv(v, 380, 380)} s={pv(v, 1, 0.85)}>
				<ExpCard year="1982" who="Huber, Payne i Puto" f={f} a={T(22, '1982')} w={720} />
			</G>
			{name > 0 && (
				<G x={960} y={pv(v, 760, 820)}>
					<Txt text="efekt asymetrycznej" x={0} y={0} size={pv(v, 90, 72)} draw={name} seed={1780} />
					<Txt text="dominacji" x={0} y={pv(v, 100, 86)} size={pv(v, 90, 72)} color={C.red} draw={prog(f, T(23, 'dominacji') - 4, 12)} seed={1781} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 7: kawa S/M/L ----------
const CUPS = [
	{h: 150, p: '9 zł', w: '9 zł', l: 'S'},
	{h: 210, p: '12 zł', w: '12', l: 'M'},
	{h: 250, p: '13 zł', w: '13', l: 'L'},
];
const Cups: React.FC<{f: number; v: boolean; cue: number[]; mark?: number; big?: number; hide?: number; cupY?: number}> = ({f, v, cue, mark = 0, big = 0, hide = 0, cupY = 840}) => (
	<g>
		{CUPS.map((c, k) => {
			const p = prog(f, cue[k] - 4, 12);
			if (p <= 0) return null;
			const x = pv(v, 600 + k * 360, 640 + k * 320);
			const sc = k === 2 ? 1 + 0.15 * big : 1;
			return (
				<G key={k} x={x} y={pv(v, 780, cupY)} s={p * sc * pv(v, 1.25, 1.0)} r={swing(f, cue[k], 6)}>
					{k === 2 && big > 0 && <circle cx={0} cy={-c.h / 2} r={c.h * 0.85} fill={C.yellow} opacity={0.3 * big} />}
					<g opacity={k === 1 ? 1 - 0.5 * hide : 1}>
						<Cup h={c.h} label={c.l} fill={k === 1 && mark > 0 ? LIGHT : C.paper} seed={1790 + k * 4} />
					</g>
					<Txt text={c.p} x={0} y={70} size={70} color={C.red} seed={1800 + k} />
					{k === 1 && mark > 0 && (
						<G x={0} y={-c.h - 90} s={0.7 * mark}>
							<Duck />
						</G>
					)}
				</G>
			);
		})}
	</g>
);
const R7: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const cue = [T(25, '9 zł'), T(25, '12'), T(25, '13')];
	const mark = prog(f, T(26) - 2, 10);
	const big = prog(f, T(26, 'okazję') - 4, 10);
	return (
		<g>
			<Txt text="wabiki są wszędzie" x={960} y={pv(v, 200, 170)} size={pv(v, 90, 76)} draw={prog(f, T(24) - 2, 14)} seed={1810} />
			<Cups f={f} v={v} cue={cue} mark={mark} big={big} />
			{big > 0 && (
				<G x={pv(v, 1320, 1280)} y={pv(v, 340, 330)} s={pk(f, T(26, 'okazję') - 4)}>
					<Sign text="okazja?" size={60} />
				</G>
			)}
		</g>
	);
};

// ---------- pokój 8: jak to rozpoznać — zakryj wabika ----------
const R8: React.FC<{f: number; v: boolean}> = ({f, v}) => {
	const q = T(27, 'rozpoznać');
	const b = T(28) + 6;
	const ahaEnd = T(28, 'nikt') + 6;
	const hx = pv(v, 300, 960);
	const showHero = f < q - 2 || f > ahaEnd;
	const circ = prog(f, T(28, 'nikt') - 2, 12);
	const hand = ip(f, T(29, 'palcem') - 14, T(29, 'palcem') + 4, -700, 0);
	const cmp = prog(f, T(29, 'porównaj') - 4, 12);
	const snap = prog(f, T(29, 'zostało') + 4, 18);
	const cue = [T(27) - 30, T(27) - 26, T(27) - 22];
	return (
		<g>
			<Floor x0={pv(v, 120, 420)} x1={pv(v, 1720, 1500)} y={FL} />
			{showHero && <Hero x={hx} y={pv(v, FL, 1100)} s={pv(v, 1.1, 0.75)} seed={540} mood={f >= T(29, 'porównaj') ? 'smile' : 'flat'} arms={f >= T(29) && f < T(29) + 50 ? 'point' : 'down'} strings={[{c: B, at: 'r', p: 1, snap}]} />}
			<Aha x={hx} y={pv(v, FL, 1100)} s={pv(v, 1.1, 0.75)} a={q} b={b} until={ahaEnd} />
			<Cups f={f} v={v} cue={cue} hide={prog(f, T(29, 'palcem'), 10)} cupY={620} />
			{circ > 0 && <Rough shape={{t: 'ellipse', cx: pv(v, 960, 960), cy: pv(v, 700, 520), w: 300, h: 420}} o={{stroke: C.red, strokeWidth: 9}} draw={circ} seed={1820} />}
			{hand > -700 && (
				<G x={pv(v, 960, 960) + hand} y={pv(v, 640, 480)} s={2.2}>
					<Hand />
				</G>
			)}
			{cmp > 0 && (
				<G x={960} y={pv(v, 200, 170)} s={cmp}>
					<Txt text="9 zł  czy  13 zł?" x={0} y={0} size={pv(v, 96, 80)} color={C.red} seed={1821} />
				</G>
			)}
		</g>
	);
};

// ---------- montaż ----------
const SHOTS = (v: boolean): Shot[] => [
	[0, 0, [60, -20, 1.06], [0, 0, 1.04]],
	[T(1, 'właśnie') + 6, 0, [140, 20, 1.18], [0, 20, 1.12], 18],
	[T(2) + 2, 1, [0, 0, 1.0], [0, 0, 1.0], 16],
	[T(6) + 4, 1, [0, 60, 1.04], [0, 40, 1.0], 18],
	[T(7) + 2, 2, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(10) + 6, 2, [100, 20, 1.06], [0, 60, 1.04], 22],
	[T(11) + 2, 3, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(13) + 6, 3, [0, -40, 1.04], [0, -20, 1.0], 18],
	[T(14) + 2, 4, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(16) + 6, 4, [160, -10, 1.08], [0, 40, 1.04], 22],
	[T(17) + 2, 4, [80, 0, 1.0], [0, 0, 1.0], 16],
	[T(19) + 2, 5, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(22) + 2, 6, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(24) + 2, 7, [0, 0, 1.0], [0, 0, 1.0], 14],
	[T(26) + 4, 7, [120, 20, 1.08], [0, 20, 1.04], 20],
	[T(27) + 2, 8, [0, 0, 1.0], [0, 0, 1.0], 14],
];
const ROOMS: [number, number, React.FC<{f: number; v: boolean}>][] = [
	[0, T(2), R0],
	[T(2) - 14, T(7), R1],
	[T(7) - 14, T(11), R2],
	[T(11) - 14, T(14), R3],
	[T(14) - 14, T(19), R4],
	[T(19) - 14, T(22), R5],
	[T(22) - 14, T(24), R6],
	[T(24) - 14, T(27), R7],
	[T(27) - 14, 99999, R8],
];
const HITS = [T(1, 'właśnie'), T(8, 'nikt'), T(10), T(12, '32'), T(14, 'wabik'), T(20, 'sekundę'), T(26, 'okazję'), T(27, 'rozpoznać'), T(29, 'palcem')].map((t) => [t, 0.75] as [number, number]);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => (
	<Stage v={v} lines={LINES} vo="sk2_vo.wav" keys={shots(v, SHOTS(v))} hits={hitsAt(HITS)} head={<VHead i={1} />}>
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

export const SkS2: React.FC = () => (
	<WithCard card={<TrickCard i={1} />}>
		<Scene />
	</WithCard>
);
export const S2_KEEP = keepFrom(LINES, [22, 23], null, S2_FRAMES);
export const S2S_SCENE = keepLen(S2_KEEP);
export const SkS2S: React.FC = () => (
	<ShortWithCta sceneFrames={S2S_SCENE} i={1}>
		<CutShort keep={S2_KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
