// Rozdział 5: Cyberpunk — powrót (2021–2026). Film 16:9 z planszą + short 9:16 (bez zdania 9).
import React from 'react';
import {LINES} from './cd5.gen';
import {
	Stage, WithCard, makeT, endOf, ip, pk, live, swing, EIO, EOUT, EIN, hsh, type CK, type Hit,
	P, G, Adult, FText, clamp01, prog, Room, LAY, kk, FloorDeco, type Lay, Calendar,
	Sign, Scale, Tag, Stamp, FlatBurst, Coin, Car,
	CARD, CutShort, keepFrom, keepLen, ShortWithCta, CdCard, Disc, GameBox, StockChart, Tv, Gamepad, num,
} from './cdkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const C5_FRAMES = CARD + END;
const KEEP = keepFrom(LINES, [9], null, END);
export const C5S_SCENE = keepLen(KEEP);
const NEON = ['#4FD1FF', '#FF4FA0', '#F2E94E'];
const CP = {title: 'Cyberpunk', title2: '2077', color: '#2A2F45', accent: '#F2E94E'};
const VIEW = [
	{suit: '#5C6B7A', hair: '#2B2420', hairStyle: 'short' as const},
	{suit: '#8C5A4A', hair: '#A07850', hairStyle: 'long' as const},
	{suit: '#6E7D61', hair: '#3B2A20', hairStyle: 'side' as const, glasses: true},
];

const K = {
	l0: T(0), porzucic: T(0, 'porzucić'), l1: T(1), odwrotnie: T(1, 'odwrotnie'), l2: T(2), poprawki: T(2, 'poprawki'),
	l3: T(3), y21: T(3, '2021'), wrocil: T(3, 'wrócił'), l4: T(4), zwrot: T(4, 'zwrot'), niespod: T(4, 'nieoczekiwanej'),
	l5: T(5), y22: T(5, '2022'), netflix: T(5, 'Netflix'), anime: T(5, 'anime'), l6: T(6), wracali: T(6, 'wracali'),
	l7: T(7), milion: T(7, 'milion'), l8: T(8), aktual: T(8, 'aktualizację'), widmo: T(8, 'Widmo'),
	l9: T(9), postaci: T(9, 'postaci'), policje: T(9, 'policję'), samoch: T(9, 'samochodach'),
	l10: T(10), m3: T(10, '3 milionach'), l11: T(11), c20: T(11, '20 milionów'), c25: T(11, '25'), c30: T(11, '30'), c35: T(11, '35'),
	l12: T(12), y26: T(12, '2026'), m40: T(12, '40 milionów'), l13: T(13), wyrzuc: T(13, 'wyrzucono'), druga: T(13, 'drugą'),
	l14: T(14), l15: T(15), wiecej15: T(15, 'więcej'), obiec: T(15, 'obiecywał'), l16: T(16), wiecej16: T(16, 'więcej'), mld: T(16, 'miliardami'),
	l17: T(17), lata3: T(17, '3 lata'), l18: T(18), wiedz: T(18, 'Wiedźminem'), cp2: T(18, 'drugą'),
	end: END,
};

const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -60, 1.06]),
	kk(v, K.odwrotnie + 6, 0, [0, -80, 1.12], [0, -100, 1.1]),
	kk(v, K.l4 - 12, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l4 + 14, 1, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l5 - 12, 1, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l5 + 14, 2, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.anime + 6, 2, [-200, -80, 1.12], [0, -100, 1.1]),
	kk(v, K.l7 - 6, 2, [200, -40, 1.06], [0, -60, 1.04]),
	kk(v, K.l8 - 12, 2, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l8 + 14, 3, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.m3 + 6, 3, [200, -60, 1.1], [0, -80, 1.08]),
	kk(v, K.l11 - 12, 3, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l11 + 14, 4, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.m40 + 10, 4, [200, -80, 1.1], [0, -100, 1.08]),
	kk(v, K.l13 + 6, 4, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.l14 - 12, 4, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l14 + 14, 5, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.mld + 10, 5, [0, -100, 1.12], [0, -120, 1.1]),
	kk(v, K.l18 - 12, 5, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, K.l18 + 14, 6, [0, -40, 1.04], [0, -60, 1.04]),
	kk(v, K.end, 6, [0, -80, 1.12], [0, -100, 1.1]),
];
const DIPS: [number, number, number][] = [K.l4, K.l5, K.l8, K.l11, K.l14, K.l18].map((b) => [b - 12, b + 14, 0.1]);
const s = (fr: number) => fr / 30;
const HITS: Hit[] = [
	{t: s(K.odwrotnie), kind: 'punch', amp: 0.6},
	{t: s(K.wrocil), kind: 'punch', amp: 0.4},
	{t: s(K.anime), kind: 'punch', amp: 0.5},
	{t: s(K.milion), kind: 'both', amp: 0.6},
	{t: s(K.m3), kind: 'punch', amp: 0.5},
	{t: s(K.m40), kind: 'both', amp: 0.7},
	{t: s(K.mld), kind: 'punch', amp: 0.5},
];
type R = React.FC<{f: number; l: Lay}>;

// Klucz francuski (naprawa), środek w 0,0.
const Wrench: React.FC<{s?: number}> = ({s: sc = 1}) => (
	<g transform={`scale(${sc}) rotate(-40)`}>
		<rect x={-14} y={-20} width={28} height={200} rx={12} fill="#9AA5B0" stroke={P.navy} strokeWidth={5} />
		<path d="M -50 -40 C -60 -100 -10 -120 0 -90 L 0 -60 L 20 -60 L 20 -90 C 40 -120 70 -90 50 -40 Z" fill="#9AA5B0" stroke={P.navy} strokeWidth={5} />
	</g>
);
// Robak-błąd (bug), środek w 0,0; squash 0..1 = zgnieciony.
const Bug: React.FC<{squash?: number}> = ({squash = 0}) => (
	<g transform={`scale(${1 + squash * 0.4} ${1 - squash * 0.7})`}>
		<ellipse rx={40} ry={28} fill={P.red} stroke={P.navy} strokeWidth={5} />
		{[-1, 1].map((d) => [0, 1, 2].map((k) => <line key={`${d}${k}`} x1={d * 30} y1={-10 + k * 12} x2={d * 56} y2={-20 + k * 18} stroke={P.navy} strokeWidth={4} />))}
		<circle cx={36} cy={-10} r={12} fill={P.navy} />
	</g>
);

// 0: porzucić czy naprawiać — poprawki, powrót do sklepu Sony w czerwcu 2021
const PATCH = ['1.1', '1.2', '1.23', '1.3', '1.5', '1.6'];
const R0: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const choose = prog(f, K.odwrotnie - 4, 12);
	const ph = 1 - prog(f, K.l3 - 6, 10);
	const back = ip(f, K.wrocil - 10, K.wrocil + 10, 0, 1, EOUT);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{ph > 0 && (
				<g opacity={ph}>
					<G x={cx} y={FL} s={(v ? 0.85 : 1.1) * pk(f, 2)} r={Math.sin(f / 12) * 2}>
						<GameBox w={220} {...CP} />
					</G>
					<G x={cx - (v ? 280 : 480)} y={v ? 600 : 420} s={(v ? 0.75 : 1) * pk(f, K.porzucic - 4) * (1 - 0.4 * choose)} o={1 - 0.6 * choose}>
						<path d="M -70 -60 L 70 -60 L 56 100 L -56 100 Z" fill={P.slate} stroke={P.navy} strokeWidth={6} />
						<rect x={-84} y={-84} width={168} height={24} rx={8} fill={P.slate} stroke={P.navy} strokeWidth={6} />
						<FText text="porzucić" x={0} y={170} size={52} fill={P.navy} />
					</G>
					<G x={cx + (v ? 280 : 480)} y={v ? 600 : 420} s={(v ? 0.75 : 1) * (pk(f, K.porzucic + 6) + 0.3 * choose)}>
						<Wrench s={0.9} />
						<FText text="naprawiać" x={0} y={170} size={52} fill={P.green} />
					</G>
					{f >= K.l2 - 4 &&
						PATCH.map((t, k) => {
							const a = K.l2 + k * 10;
							if (f < a) return null;
							return (
								<G key={k} x={(v ? 180 : 360) + k * (v ? 145 : 240)} y={v ? 320 : 140} s={pk(f, a) * (v ? 0.62 : 0.85)}>
									<rect x={-80} y={-44} width={160} height={80} rx={14} fill={P.green} stroke={P.navy} strokeWidth={5} />
									<FText text={t} x={0} y={14} size={44} fill={P.white} />
								</G>
							);
						})}
					{f >= K.poprawki - 6 &&
						[0, 1, 2].map((k) => (
							<G key={k} x={cx + (k - 1) * (v ? 160 : 240)} y={FL - 30} s={v ? 0.7 : 0.9}>
								<Bug squash={prog(f, K.poprawki - 6 + k * 8, 6)} />
							</G>
						))}
				</g>
			)}
			{f >= K.l3 - 6 && (
				<g opacity={prog(f, K.l3 - 6, 10)}>
					<G x={cx} y={FL} s={v ? 0.8 : 1.05}>
						<rect x={-320} y={-480} width={640} height={480} fill={P.white} stroke={P.navy} strokeWidth={7} />
						<rect x={-280} y={-380} width={560} height={300} fill="#C8DCE6" stroke={P.navy} strokeWidth={5} />
						<G x={0} y={-430}>
							<Sign text="sklep Sony" w={360} fill={P.navy} color={P.white} />
						</G>
						<G x={(1 - back) * -700} y={-90} s={0.55}>
							<GameBox w={220} {...CP} />
						</G>
						{back >= 1 && <FText text="wrócił" x={0} y={-200} size={70} fill={P.green} opacity={prog(f, K.wrocil + 10, 8)} />}
					</G>
					<G x={v ? 830 : 1600} y={v ? 380 : 200} s={pk(f, K.y21 - 4) * (v ? 0.7 : 0.9)}>
						<Calendar text="2021" top="czerwiec" w={200} />
					</G>
				</g>
			)}
		</g>
	);
};

// 1: zwrot z nieoczekiwanej strony — znak zapytania i kierunkowskaz
const R1: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const arr = prog(f, K.niespod - 4, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={cx} y={FL} s={v ? 0.8 : 1}>
				<rect x={-12} y={-420} width={24} height={420} fill="#7A5A3E" stroke={P.navy} strokeWidth={5} />
				<G x={0} y={-360} r={-8 * pk(f, K.l4 + 2)}>
					<path d="M -200 -50 L 160 -50 L 220 0 L 160 50 L -200 50 Z" fill={P.white} stroke={P.navy} strokeWidth={6} />
					<FText text="sukces" x={-10} y={16} size={52} fill={P.navy} />
				</G>
				<G x={0} y={-230} r={170 * arr}>
					<path d="M -200 -46 L 160 -46 L 220 0 L 160 46 L -200 46 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} />
					<FText text="?" x={-10} y={18} size={64} fill={P.navy} />
				</G>
			</G>
			<FText text="zwrot" x={cx} y={v ? 320 : 150} size={v ? 80 : 100} fill={P.navy} opacity={prog(f, K.zwrot - 4, 8)} />
		</g>
	);
};

// 2: wrzesień 2022 — Netflix i anime w świecie gry; widzowie wracają do gry; ponad milion graczy dziennie
const R2: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const tv = pk(f, K.l5 + 2);
	const go = prog(f, K.wracali - 6, 20);
	const mil = ip(f, K.milion - 10, K.milion + 20, 0, 1, EOUT);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} dark />
			<G x={v ? 540 : 700} y={v ? 700 : FL} s={tv * (v ? 0.8 : 1.15)}>
				<Tv w={520} glow="#1A1F33">
					{Array.from({length: 6}).map((_, k) => (
						<rect key={k} x={-220 + k * 75} y={-100 + hsh(k + 3) * 60} width={60} height={200 - hsh(k + 3) * 60} fill="#26354A" stroke={NEON[k % 3]} strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(f / 6 + k)} />
					))}
					<FText text="anime" x={0} y={20} size={70} fill={NEON[1]} stroke={P.navy} sw={6} opacity={prog(f, K.anime - 4, 8)} />
				</Tv>
				<G x={0} y={-330} s={prog(f, K.netflix - 4, 8)}>
					<Sign text="Netflix" w={260} fill={P.white} />
				</G>
			</G>
			<G x={v ? 200 : 300} y={v ? 420 : 200} s={pk(f, K.y22 - 4) * (v ? 0.7 : 0.9)}>
				<Calendar text="2022" top="wrzesień" w={200} />
			</G>
			{f >= K.anime + 6 && <FText text="Cyberpunk: Edgerunners" x={v ? 540 : 1000} y={v ? 270 : 150} size={v ? 54 : 64} fill={P.bg} opacity={prog(f, K.anime + 6, 10)} />}
			{f >= K.l6 - 6 &&
				VIEW.map((b, k) => (
					<G key={k} x={(v ? 270 : 1200) + k * (v ? 270 : 200) + go * (v ? 0 : 60)} y={v ? FL : FL} s={v ? 0.42 : 0.5} o={prog(f, K.l6 - 6 + k * 4, 8)}>
						<Adult look={b} seed={k + 1} walk={go > 0 && go < 1} mood="smile" holdR={go > 0.5 ? <G s={0.4}><Gamepad w={260} /></G> : undefined} armR={go > 0.5 ? 60 : 10} />
					</G>
				))}
			{f >= K.milion - 10 && (
				<G x={v ? 540 : 1500} y={v ? 470 : 250} s={pk(f, K.milion - 10) * (v ? 0.8 : 1)}>
					<FText text={`ponad ${(mil * 1).toFixed(1).replace('.', ',').replace(',0', '')} mln`} x={0} y={0} size={v ? 90 : 110} fill="#F2E94E" stroke={P.navy} sw={8} />
					<FText text="graczy dziennie" x={0} y={80} size={60} fill={P.bg} />
				</G>
			)}
		</g>
	);
};

// 3: wielka aktualizacja i dodatek Widmo wolności; [film] co zmieniła; 3 mln w tydzień
const R3: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const box = pk(f, K.widmo - 6);
	const upd = pk(f, K.aktual - 4);
	const ic = (a: number) => pk(f, a - 4);
	const m3 = 3 * ip(f, K.m3 - 10, K.m3 + 14, 0, 1, EOUT);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD3C4" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 520} y={FL} s={(v ? 0.85 : 1.15) * pk(f, K.l8 - 2)}>
				<GameBox w={220} {...CP} />
			</G>
			{upd > 0 && (
				<G x={v ? 300 : 520} y={v ? 500 : 330} s={upd * (v ? 0.75 : 1)} r={-10}>
					<circle r={70} fill={P.green} stroke={P.navy} strokeWidth={6} />
					<FText text="2.0" x={0} y={18} size={56} fill={P.white} />
				</G>
			)}
			{box > 0 && (
				<G x={v ? 780 : 1000} y={FL} s={box * (v ? 0.85 : 1.15)}>
					<GameBox w={220} title="Widmo" title2="wolności" color="#5A2F45" accent={NEON[1]} />
				</G>
			)}
			{f >= K.l9 - 4 && f < K.l10 + 10 && (
				<g opacity={1 - prog(f, K.l10 - 4, 10)}>
					{[
						['rozwój postaci', K.postaci],
						['policja', K.policje],
						['walka w autach', K.samoch],
					].map(([t, a], k) => (
						<G key={k} x={v ? 540 : 1500} y={(v ? 300 : 180) + k * (v ? 90 : 120)} s={ic(a as number) * (v ? 0.8 : 1)}>
							<rect x={-200} y={-46} width={400} height={84} rx={20} fill={P.white} stroke={P.navy} strokeWidth={5} />
							<FText text={t as string} x={0} y={14} size={46} fill={P.navy} />
						</G>
					))}
				</g>
			)}
			{f >= K.l10 - 4 && (
				<G x={v ? 540 : 1500} y={v ? 340 : 330} s={pk(f, K.l10 - 4) * (v ? 0.8 : 1)}>
					<FText text={`${m3.toFixed(m3 < 2.95 ? 1 : 0).replace('.', ',')} mln`} x={0} y={0} size={v ? 110 : 140} fill={P.goldDark} stroke={P.navy} sw={8} />
					<FText text="dodatek w 1. tygodniu" x={0} y={70} size={46} fill={P.navy} />
				</G>
			)}
		</g>
	);
};

// 4: licznik sprzedaży: 20, 25, 30, 35, 40 mln; drugi wynik w historii firmy
const MS: [string, string, number][] = [
	['IX 2022', '20', 20],
	['X 2023', '25', 25],
	['XI 2024', '30', 30],
	['XI 2025', '35', 35],
	['VII 2026', '40', 40],
];
const R4: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const cue = [K.c20, K.c25, K.c30, K.c35, K.m40];
	const chX = v ? 150 : 360;
	const bw = v ? 130 : 200;
	const gap = v ? 22 : 40;
	const hMax = v ? 480 : 500;
	const BY = FL - (v ? 70 : 100);
	const pod = prog(f, K.l13 - 4, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<g opacity={1 - pod}>
				<FText text="sprzedane egzemplarze (mln)" x={v ? 150 : 360} y={v ? 300 : 140} size={v ? 42 : 48} fill={P.slate} anchor="start" />
				{MS.map(([d, n, val], k) => {
					const p = ip(f, cue[k] - 6, cue[k] + 12, 0, 1, EOUT);
					if (p <= 0) return null;
					const x = chX + k * (bw + gap);
					const h = (val / 40) * hMax * p;
					return (
						<g key={k}>
							<rect x={x} y={BY - h} width={bw} height={h} fill={k === 4 ? '#F2E94E' : P.green} stroke={P.navy} strokeWidth={6} />
							<FText text={n} x={x + bw / 2} y={BY - h - 18} size={v ? 56 : 66} fill={P.navy} />
							<FText text={d} x={x + bw / 2} y={BY + 46} size={v ? 30 : 38} fill={P.slate} />
						</g>
					);
				})}
				{f >= K.m40 && <FlatBurst x={chX + 4 * (bw + gap) + bw / 2} y={BY - hMax - 40} at={K.m40 + 10} r={90} />}
			</g>
			{pod > 0 && (
				<g opacity={pod}>
					{[
						['Wiedźmin 3', 1, '#2E3B4E', '#B5503A', 0],
						['Cyberpunk', 2, '#2A2F45', '#F2E94E', 1],
					].map(([t, place, c, a, i]) => {
						const x = cx + ((i as number) === 0 ? -1 : 1) * (v ? 200 : 260);
						const h = (place as number) === 1 ? (v ? 260 : 240) : v ? 170 : 160;
						return (
							<g key={t as string}>
								<rect x={x - (v ? 150 : 180)} y={FL - h} width={v ? 300 : 360} height={h} fill={P.goldLight} stroke={P.navy} strokeWidth={6} />
								<FText text={`${place}.`} x={x} y={FL - h / 2 + 30} size={90} fill={P.navy} />
								<G x={x} y={FL - h} s={(v ? 0.6 : 0.75) * pk(f, K.l13 + (i as number) * 8)}>
									<GameBox w={220} title={t as string} color={c as string} accent={a as string} />
								</G>
							</g>
						);
					})}
					{f >= K.druga - 4 && <FText text="2. wynik w historii firmy" x={cx} y={v ? 300 : 140} size={v ? 54 : 70} fill={P.navy} opacity={prog(f, K.druga - 4, 8)} />}
				</g>
			)}
		</g>
	);
};

// 5: lekcja — obietnice i to, co dane; zaufanie odbudowane po ok. 3 latach
const R5: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	const t15 = live(f, K.l15 - 4, K.l16 - 4, 10);
	const t16 = prog(f, K.l16 - 2, 14);
	const tilt = -0.7 * t15 + 0.8 * t16;
	const fall = prog(f, K.mld - 6, 30);
	const fix = prog(f, K.l17 - 4, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<FText text="czego uczy ta historia?" x={cx} y={v ? 300 : 140} size={v ? 64 : 80} fill={P.navy} opacity={prog(f, K.l14 - 2, 10) * (1 - prog(f, K.l15 + 10, 10))} />
			<g opacity={1 - fix}>
				<G x={cx} y={FL} s={v ? 0.95 : 1.15}>
					<Scale
						w={620}
						tilt={tilt}
						left={
							<G y={-10} s={0.5}>
								<FText text="dane" x={0} y={120} size={96} fill={P.green} />
							</G>
						}
						right={
							<G y={-10} s={0.5}>
								<FText text="obiecane" x={0} y={120} size={96} fill={P.red} />
							</G>
						}
					/>
				</G>
				{t15 > 0 && <FText text="dawniej: więcej niż obiecał" x={cx} y={v ? 300 : 140} size={v ? 50 : 64} fill={P.green} opacity={t15} />}
				{t16 > 0 && <FText text="Cyberpunk: mniej niż obiecał" x={cx} y={v ? 300 : 140} size={v ? 50 : 64} fill={P.red} opacity={t16} />}
				{fall > 0 &&
					Array.from({length: 8}).map((_, k) => {
						const t = clamp01(fall * 1.8 - (k % 4) * 0.15);
						return (
							<G key={k} x={(v ? 200 : 360) + hsh(k + 7) * (v ? 680 : 1200)} y={-60 + t * (FL - 80)} s={0.45} o={t > 0 && t < 1 ? 1 : 0}>
								<Coin r={44} />
							</G>
						);
					})}
			</g>
			{fix > 0 && (
				<g opacity={fix}>
					<G x={cx - (v ? 220 : 380)} y={v ? 420 : 300} s={v ? 0.75 : 0.9}>
						<Calendar text="2020" w={200} />
					</G>
					<G x={cx + (v ? 220 : 380)} y={v ? 420 : 300} s={v ? 0.75 : 0.9}>
						<Calendar text="2023" w={200} />
					</G>
					<path d={`M ${cx - (v ? 120 : 260)} ${v ? 420 : 300} L ${cx + (v ? 120 : 260)} ${v ? 420 : 300}`} stroke={P.navy} strokeWidth={8} markerEnd="" />
					<G x={cx} y={v ? 780 : 640} s={v ? 0.85 : 1}>
						<path d="M 0 -60 C -40 -130 -150 -100 -130 -10 C -120 40 -50 90 0 130 C 50 90 120 40 130 -10 C 150 -100 40 -130 0 -60 Z" fill={P.red} stroke={P.navy} strokeWidth={6} />
						<rect x={-80} y={-30} width={160} height={40} rx={10} fill={P.goldLight} stroke={P.navy} strokeWidth={4} transform="rotate(-20)" opacity={prog(f, K.lata3 - 4, 10)} />
					</G>
					<FText text="prawie 3 lata odbudowy" x={cx} y={v ? 600 : 470} size={v ? 50 : 60} fill={P.navy} opacity={prog(f, K.lata3 - 4, 10)} />
				</g>
			)}
		</g>
	);
};

// 6: teraz — kolejny Wiedźmin i druga część Cyberpunka w produkcji
const R6: R = ({f, l}) => {
	const {v, W, FL} = l;
	const cx = W / 2;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E8DCC6" />
			<FloorDeco l={l} />
			<G x={cx - (v ? 220 : 340)} y={FL} s={pk(f, K.wiedz - 4) * (v ? 0.85 : 1.15)}>
				<GameBox w={220} title="kolejny" title2="Wiedźmin" color="#2E3B4E" accent="#B5503A" />
			</G>
			<G x={cx + (v ? 220 : 340)} y={FL} s={pk(f, K.cp2 - 4) * (v ? 0.85 : 1.15)}>
				<GameBox w={220} title="Cyberpunk" title2="2" color="#2A2F45" accent="#F2E94E" />
			</G>
			<G x={cx} y={v ? 320 : 150} s={pk(f, K.l18 - 4) * (v ? 0.8 : 1)}>
				<Sign text="w produkcji" w={400} fill={P.gold} />
			</G>
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4, R5, R6];
const KEYS_H = keysFor(false);
const KEYS_V = keysFor(true);

const Scene: React.FC<{v?: boolean}> = ({v = false}) => {
	const l = LAY(v);
	return (
		<Stage v={v} lines={LINES} vo="cd5_vo.wav" keys={v ? KEYS_V : KEYS_H} dips={DIPS} hits={HITS} defs={<clipPath id={`cd5c${v ? 'v' : 'h'}`}><rect x={0} y={0} width={l.W} height={l.H} /></clipPath>}>
			{(f, cam) => (
				<g>
					<rect x={-3000} y={-2000} width={ROOMS.length * l.W + 6000} height={l.H + 4000} fill={P.navy} />
					{ROOMS.map((Rm, i) =>
						Math.abs(cam.x - (i * l.W + l.W / 2)) < l.W / 2 / cam.z + l.W * 0.6 ? (
							<g key={i} transform={`translate(${i * l.W} 0)`}>
								<g clipPath={`url(#cd5c${v ? 'v' : 'h'})`}>
									<Rm f={f} l={l} />
								</g>
							</g>
						) : null,
					)}
				</g>
			)}
		</Stage>
	);
};

export const Cd5: React.FC = () => (
	<WithCard cardFrames={CARD} card={<CdCard num={5} name="Cyberpunk: powrót" year="2021" />}>
		<Scene />
	</WithCard>
);
export const Cd5S: React.FC = () => (
	<ShortWithCta sceneFrames={C5S_SCENE}>
		<CutShort keep={KEEP}>
			<Scene v />
		</CutShort>
	</ShortWithCta>
);
