// Rozdział 3: numer jeden na świecie (1998–2007). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nk3.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Pie, FinFlag, Brick, NkScene, Chapter, NkCard, NCARD, ShortOf, keepFrom, NBLUE, num, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N3_FRAMES = NCARD + END;
const KEEP = keepFrom(LINES, [5, 6], null, END);
export const N3S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const Crown: React.FC<{s?: number}> = ({s = 1}) => (
	<path transform={`scale(${s})`} d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);

// 0: Nokia wyprzedza Motorolę (1998)
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const race = ip(f, T(1, 'wyprzedza') - 20, T(1, 'wyprzedza') + 20, 0, 1, EIO);
	const base = FL - 40;
	const hM = 380 + 40 * race;
	const hN = 300 + 200 * race;
	const xM = v ? 360 : 760;
	const xN = v ? 720 : 1160;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<FText text="Zakład się opłaca." x={W / 2} y={v ? 380 : 150} size={70} opacity={live(f, 0, T(1, 'wyprzedza'), 8)} />
			{f >= T(1) - 6 && (
				<g>
					<rect x={xM - 90} y={base - hM} width={180} height={hM} fill={P.slate} stroke={P.navy} strokeWidth={6} />
					<rect x={xN - 90} y={base - hN} width={180} height={hN} fill={NBLUE} stroke={P.navy} strokeWidth={6} />
					<FText text="Motorola" x={xM} y={base + 60} size={48} />
					<FText text="Nokia" x={xN} y={base + 60} size={48} fill={NBLUE} />
					<G x={v ? 540 : 1560} y={v ? 380 : 230} s={pk(f, T(1, '1998') - 6)}>
						<YearFlip to="1998" w={170} />
					</G>
				</g>
			)}
			{f >= T(1, 'największym') - 4 && (
				<G x={xN} y={base - hN - 70} s={pk(f, T(1, 'największym') - 4)}>
					<Crown />
				</G>
			)}
			{f >= T(1, 'świecie') - 4 && <FText text="nr 1 na świecie" x={xN} y={base - hN - 200} size={56} fill={P.gold} opacity={prog(f, T(1, 'świecie') - 4, 8)} />}
		</g>
	);
};

// 1: rok 2000 — sprzedaż, zysk, wartość giełdowa
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const sales = Math.min(30.4, 30.4 * prog(f, T(2, '30 mld €') - 10, 24));
	const cap = Math.round(300 * prog(f, T(3, '300 mld $') - 14, 26));
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 300} y={v ? 300 : 180} s={pk(f, T(2) - 4)}>
				<YearFlip to="2000" w={170} />
			</G>
			{f >= T(2, '30 mld €') - 10 && (
				<G x={v ? 540 : 760} y={v ? 560 : 330} s={pk(f, T(2, '30 mld €') - 10)}>
					<FText text={`${sales.toFixed(1).replace('.', ',')} mld €`} x={0} y={0} size={100} fill={NBLUE} />
					<FText text="sprzedaż" x={0} y={60} size={44} fill={P.slate} />
				</G>
			)}
			{f >= T(2, '6 mld') - 6 && (
				<G x={v ? 540 : 1320} y={v ? 760 : 330} s={pk(f, T(2, '6 mld') - 6)}>
					<FText text="≈ 6 mld €" x={0} y={0} size={90} fill={P.green} />
					<FText text="zysk operacyjny" x={0} y={60} size={44} fill={P.slate} />
				</G>
			)}
			{f >= T(3) - 6 && (
				<G x={W / 2} y={v ? 980 : 620} s={pk(f, T(3) - 6) * (v ? 0.85 : 1)}>
					<rect x={-480} y={-110} width={960} height={210} rx={20} fill={P.navy} stroke={P.gold} strokeWidth={8} />
					<FText text={`≈ ${cap} mld $`} x={0} y={20} size={110} fill={P.gold} />
					<FText text="wartość na giełdzie (szczyt)" x={0} y={80} size={40} fill={P.bg} />
				</G>
			)}
			{f >= T(4, 'najcenniejsza') - 4 && (
				<G x={v ? 540 : 1560} y={v ? 1000 : 160} s={pk(f, T(4, 'najcenniejsza') - 4)} o={v ? 1 - prog(f, T(4, 'najcenniejsza') + 40, 8) : 1}>
					<Crown s={0.9} />
					<FText text="nr 1 w Europie" x={0} y={56} size={48} />
				</G>
			)}
		</g>
	);
};

// 2: Finlandia — 4% PKB, jedna piąta eksportu
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const gdp = prog(f, T(6, '4%') - 8, 18);
	const exp = prog(f, T(6, 'piątą') - 8, 18);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={W / 2} y={v ? 320 : 170} s={pk(f, T(5) - 4)}>
				<FinFlag w={200} wave={Math.sin(f / 10)} />
			</G>
			<FText text="więcej niż biznes" x={W / 2} y={v ? 470 : 300} size={60} opacity={prog(f, T(5, 'biznes') - 4, 8)} />
			{gdp > 0 && (
				<G x={v ? 290 : 680} y={v ? 760 : 560} s={gdp * (v ? 0.75 : 1)}>
					<Pie r={140} parts={[[0.04, NBLUE], [0.96, P.grey]]} pullI={0} pull={1} />
					<FText text="ok. 4% PKB" x={0} y={210} size={56} fill={NBLUE} />
				</G>
			)}
			{exp > 0 && (
				<G x={v ? 790 : 1240} y={v ? 760 : 560} s={exp * (v ? 0.75 : 1)}>
					<Pie r={140} parts={[[0.2, NBLUE], [0.8, P.grey]]} pullI={0} pull={1} />
					<FText text="≈ 1/5 eksportu" x={0} y={210} size={56} fill={NBLUE} />
				</G>
			)}
		</g>
	);
};

// 3: 3310 i 1100 — rekordy sprzedaży
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const c1 = Math.round(126 * prog(f, T(8, '126 mln') - 14, 24));
	const c2 = Math.round(250 * prog(f, T(10, '250 mln') - 14, 24));
	const x1 = v ? 300 : 620;
	const x2 = v ? 780 : 1300;
	const light = live(f, T(12, 'latarką') - 4, END, 6);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{f >= T(7, '3310') - 8 && (
				<G x={x1} y={FL - 280} s={pk(f, T(7, '3310') - 8) * (v ? 0.8 : 1)}>
					<Brick w={170} shell={NBLUE} screen={<FText text="3310" x={0} y={16} size={40} fill={P.navy} />} />
					<FText text={`${c1} mln`} x={0} y={-260} size={72} fill={NBLUE} />
				</G>
			)}
			{f >= T(9, '1100') - 8 && (
				<G x={x2} y={FL - 280} s={pk(f, T(9, '1100') - 8) * (v ? 0.8 : 1)}>
					{light > 0 && <path d="M 0 -190 L -140 -520 L 140 -520 Z" fill="#FFF1C4" opacity={0.7 * light} />}
					<Brick w={170} shell={P.slate} screen={<FText text="1100" x={0} y={16} size={40} fill={P.navy} />} />
					<FText text={`${c2} mln`} x={0} y={-260} size={84} fill={P.red} />
				</G>
			)}
			{f >= T(11, 'Guinnessa') - 6 && (
				<G x={v ? 540 : 1640} y={v ? 380 : 600} s={pk(f, T(11, 'Guinnessa') - 6) * (v ? 0.8 : 0.9)}>
					<Stamp lines={['rekord świata', 'najlepiej sprzedający się telefon']} w={v ? 760 : 560} color={P.gold} />
				</G>
			)}
			{f >= T(12) - 4 &&
				['prosty', 'tani', 'wytrzymały', 'z latarką'].map((t, k) => (
					<G key={k} x={v ? 140 + k * 270 : 960} y={v ? 1040 : 200 + k * 110} s={pk(f, T(12, ['Prosty', 'tani', 'wytrzymały', 'latarką'][k]) - 4)}>
						<Tag text={t} w={v ? 220 : 280} color={P.goldLight} />
					</G>
				))}
		</g>
	);
};

// 4: ok. 2007 — blisko 40% rynku; „nie do ruszenia”
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const sh = prog(f, T(13, '40%') - 10, 22);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 360} y={v ? 300 : 200} s={pk(f, T(13) - 4)}>
				<YearFlip to="2007" w={170} />
			</G>
			<G x={W / 2} y={v ? 680 : 440} s={pk(f, T(13) - 2) * (v ? 0.9 : 1.1)}>
				<Pie r={200} parts={[[0.4 * sh, NBLUE], [1 - 0.4 * sh, P.grey]]} pullI={0} pull={sh} />
				<FText text={`≈ ${num(40 * sh)}%`} x={0} y={290} size={80} fill={NBLUE} />
				<FText text="światowego rynku telefonów" x={0} y={350} size={44} fill={P.slate} />
			</G>
			{f >= T(14, 'ruszenia') - 4 && (
				<G x={v ? 540 : 1500} y={v ? 1000 : 300} s={pk(f, T(14, 'ruszenia') - 4)}>
					<Stamp lines={['nie do ruszenia?']} w={520} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, T(1, 'świecie'), 0, [0, -60, 1.08], [0, -40, 1.04]),
	kk(v, T(2) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(2) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(5) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(5) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) - 12, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) + 14, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(10) + 10, 3, [100, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(13) - 12, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(13) + 14, 4, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, END, 4, [0, -40, 1.06], [0, -40, 1.04]),
];
const DIPS: [number, number, number][] = [T(2), T(5), T(7), T(13)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(1, 'wyprzedza'), T(3, '300 mld $'), T(8, '126 mln'), T(10, '250 mln'), T(14, 'ruszenia')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const Nk3: React.FC = () => (
	<Chapter card={<NkCard num={3} name="Numer jeden na świecie" year="1998" />}>
		<NkScene id="nk3" lines={LINES} vo="nk3_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const Nk3S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene v id="nk3" lines={LINES} vo="nk3_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
