// Rozdział 7: wielki powrót (2005–2025). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './lg7.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, StockChart, FilmCam, Reel, Box, FlatBurst, keepFrom, NkScene, Chapter, type NR, type CK, type Hit} from './lkit';
import {LgCard, LCARD, ShortOf, Brick2, Stack, OLE, GODT, KJELD, BRICKS, LRED, LYEL, LBLUE, LGRN} from './lkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const L7_FRAMES = LCARD + END;
const KEEP = keepFrom(LINES, [2, 3, 4, 5, 6], null, END);
export const L7S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const Crown: React.FC<{s?: number}> = ({s = 1}) => (
	<path transform={`scale(${s})`} d="M -80 0 L -90 -90 L -40 -40 L 0 -110 L 40 -40 L 90 -90 L 80 0 Z" fill={P.gold} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
);

// 0: dekada wzrostu
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCE4D6" />
			<FloorDeco l={l} />
			<G x={v ? 150 : 300} y={v ? 980 : FL - 60}>
				<StockChart w={v ? 780 : 1300} h={v ? 420 : 500} pts={[0.1, 0.18, 0.28, 0.4, 0.55, 0.7, 0.85, 0.95]} p={prog(f, 4, 140)} color={LGRN} />
			</G>
			{f >= T(0, 'szkoły') - 6 && (
				<G x={v ? 400 : 620} y={v ? 470 : 170} s={pk(f, T(0, 'szkoły') - 6) * (v ? 0.75 : 1)}>
					<Tag text="przypadek dla szkół biznesu" w={560} color={P.gold} />
				</G>
			)}
			{f >= T(1) - 4 && <FText text="sprzedaż rośnie rok po roku" x={W / 2} y={v ? 600 : 290} size={v ? 50 : 64} fill={LGRN} opacity={prog(f, T(1) - 4, 8)} />}
		</g>
	);
};

// 1 [tylko film]: LEGO Ideas — 10 000 głosów, 1% dla autora
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const votes = Math.round(10000 * prog(f, T(4) - 4, 50));
	const pct = T(5, '1%');
	const many = T(6);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 760} y={v ? 760 : 430} s={pk(f, T(3) - 6) * (v ? 0.75 : 1)}>
				<rect x={-420} y={-280} width={840} height={560} rx={18} fill={P.white} stroke={P.navy} strokeWidth={7} />
				<rect x={-420} y={-280} width={840} height={64} rx={18} fill={P.grey} stroke={P.navy} strokeWidth={7} />
				<FText text="LEGO Ideas" x={0} y={-232} size={40} fill={P.navy} />
				<G x={-180} y={110}>
					<Stack n={3} w={160} />
				</G>
				<FText text="projekt fana" x={-180} y={200} size={40} fill={P.slate} />
				<FText text="głosy" x={180} y={-60} size={46} fill={P.slate} />
				<FText text={votes.toLocaleString('pl-PL')} x={180} y={30} size={80} fill={votes >= 10000 ? LGRN : P.navy} />
				<rect x={40} y={70} width={280} height={30} rx={15} fill={P.grey} stroke={P.navy} strokeWidth={4} />
				<rect x={40} y={70} width={280 * (votes / 10000)} height={30} rx={15} fill={LGRN} />
			</G>
			{f >= pct - 6 && (
				<G x={v ? 540 : 1500} y={v ? 470 : 330} s={pk(f, pct - 6) * (v ? 0.8 : 1)}>
					<Tag text="autor: 1% ze sprzedaży" w={460} color={P.gold} />
				</G>
			)}
			{f >= many - 4 &&
				[0, 1, 2].map((k) => (
					<G key={k} x={(v ? 340 : 1380) + k * (v ? 200 : 160)} y={FL} s={pk(f, many - 4 + k * 5) * (v ? 0.7 : 0.8)}>
						<Box w={150} label="zestaw" />
					</G>
				))}
		</g>
	);
};

// 2: film 2014
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const money = T(8, '69');
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#1F2B3D" />
			<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, T(7) - 4) * (v ? 0.8 : 1)}>
				<YearFlip to="2014" w={200} />
			</G>
			<G x={v ? 540 : 960} y={v ? 700 : 380} s={pk(f, T(7, 'kin') - 6) * (v ? 0.8 : 1)}>
				<rect x={-380} y={-160} width={760} height={320} rx={12} fill="#2B3A52" stroke={P.gold} strokeWidth={6} />
				<FText text="„LEGO Przygoda”" x={0} y={20} size={90} fill={P.gold} />
				<FText text="w kinach" x={0} y={110} size={48} fill={P.bg} />
			</G>
			<G x={v ? 300 : 360} y={FL} s={v ? 0.6 : 0.9}>
				<FilmCam f={f} />
			</G>
			{f >= money - 6 && (
				<G x={v ? 640 : 1380} y={v ? 980 : 680} s={pk(f, money - 6) * (v ? 0.7 : 1)}>
					<Tag text="69 mln $ w 1. weekend (USA)" w={540} color={P.gold} />
				</G>
			)}
		</g>
	);
};

// 3: LEGO wyprzedza Mattela
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const pass = T(9, 'wyprzedza');
	const top = T(10, 'największą');
	const ago = T(11, 'kupić');
	const grow = prog(f, T(9) - 6, 60);
	const lh = (v ? 360 : 420) * (0.6 + 0.34 * grow);
	const mh = (v ? 360 : 420) * 0.92;
	const xa = v ? 380 : 760;
	const xb = v ? 700 : 1160;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<FText text="I połowa 2014: przychody" x={W / 2} y={v ? 470 : 140} size={v ? 46 : 56} fill={P.slate} opacity={prog(f, T(9) - 4, 8)} />
			<rect x={xa - 100} y={FL - lh} width={200} height={lh} fill={LYEL} stroke={P.navy} strokeWidth={6} />
			<rect x={xb - 100} y={FL - mh} width={200} height={mh} fill={P.grey} stroke={P.navy} strokeWidth={6} />
			<FText text="LEGO" x={xa} y={FL + 60} size={56} fill={P.navy} />
			<FText text="Mattel" x={xb} y={FL + 60} size={56} fill={P.slate} />
			{f >= top - 6 && (
				<G x={xa} y={FL - lh - 30} s={pk(f, top - 6)}>
					<Crown s={0.9} />
				</G>
			)}
			<FlatBurst x={xa} y={FL - lh} at={pass + 20} r={180} />
			{f >= top - 4 && <FText text="nr 1 wśród firm zabawkarskich" x={W / 2} y={v ? 560 : 240} size={v ? 46 : 60} fill={LRED} opacity={live(f, top - 4, T(11) - 2, 8)} />}
			{f >= ago - 8 && (
				<G x={W / 2} y={v ? 560 : 240} s={pk(f, ago - 8) * (v ? 0.75 : 1)}>
					<Tag text="< 10 lat wcześniej: Mattel miał kupić LEGO?" w={760} color={P.slate} />
				</G>
			)}
		</g>
	);
};

// 4: 2025 — wyniki, rodzina
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const rev = T(13, '83,5');
	const prof = T(14, '16,7');
	const fam = T(15, 'rodziny');
	const cnt = ip(f, rev - 6, rev + 30, 0, 83.5, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E4DACB" />
			<FloorDeco l={l} />
			<FText text="a dziś?" x={W / 2} y={v ? 470 : 160} size={90} fill={P.navy} opacity={live(f, T(12) - 4, T(13) + 20, 8)} />
			{f >= T(13) - 4 && f < fam - 6 && (
				<G x={v ? 300 : 360} y={v ? 470 : 160} s={pk(f, T(13) - 4) * (v ? 0.8 : 1)}>
					<YearFlip to="2025" w={200} />
				</G>
			)}
			{f >= rev - 6 && f < fam - 6 && (
				<G x={W / 2} y={v ? 680 : 400} s={v ? 0.75 : 1}>
					<FText text="przychody" x={0} y={-110} size={50} fill={P.slate} />
					<FText text={`${cnt.toFixed(1).replace('.', ',')} mld koron`} x={0} y={0} size={110} fill={P.navy} />
					<FText text="ponad 11 mld €" x={0} y={80} size={56} fill={P.slate} opacity={prog(f, T(13, 'ponad') - 4, 8)} />
				</G>
			)}
			{f >= prof - 6 && f < fam - 6 && (
				<G x={W / 2} y={v ? 980 : 680} s={pk(f, prof - 6) * (v ? 0.75 : 1)}>
					<Tag text="zysk netto: 16,7 mld koron" w={520} color={P.green} />
				</G>
			)}
			{f >= fam - 6 && (
				<g>
					{[OLE, GODT, KJELD].map((lk, k) => (
						<G key={k} x={(v ? 250 : 560) + k * (v ? 290 : 400)} y={FL} s={pk(f, fam - 6 + k * 6) * (v ? 0.62 : 0.9)}>
							<Adult look={lk} mood="smile" />
						</G>
					))}
					<FText text="wciąż firma rodzinna" x={W / 2} y={v ? 470 : 170} size={v ? 60 : 76} fill={LRED} opacity={prog(f, fam - 4, 8)} />
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.2]),
	kk(v, T(2) - 12, 0, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(2) + 14, v ? 0 : 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(7) - 12, v ? 0 : 1, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(7) + 14, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(9) - 12, 2, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(9) + 14, 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(12) - 12, 3, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, T(12) + 14, 4, [0, -20, 1.0], [0, -20, 1.15]),
	kk(v, END, 4, [0, -40, 1.06], [0, -40, 1.22]),
];
const DIPS: [number, number, number][] = [T(2), T(7), T(9), T(12)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(4, '10'), T(7, 'kin'), T(9, 'wyprzedza') + 20, T(13, '83,5'), T(15, 'rodziny')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const L7: React.FC = () => (
	<Chapter card={<LgCard num={7} name="Wielki powrót" year="2014" />}>
		<NkScene beat id="lg7" lines={LINES} vo="lg7_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const L7S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene beat v id="lg7" lines={LINES} vo="lg7_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
export const L7V: React.FC = () => <NkScene beat v id="lg7" lines={LINES} vo="lg7_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />;
