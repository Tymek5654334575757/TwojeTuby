// Rozdział 2: kryzys, GSM i decyzja Ollili (1990–1992). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nk2.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Stamp, StockChart, Mill, Boot, Tyre, Cable, Tv, FinFlag, Brick, Mast, NkScene, Chapter, NkCard, NCARD, ShortOf, keepFrom, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N2_FRAMES = NCARD + END;
const KEEP = keepFrom(LINES, [], null, END);
export const N2S_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const OLLILA = {suit: '#2F3B4E', hair: '#5A4A3A', shirt: '#E4DBCB', tie: '#B5503A', hairStyle: 'side' as const, glasses: true};
const POL = {suit: '#5C6B7A', hair: '#C9C2B4', shirt: '#E4DBCB', tie: '#2F4F86', hairStyle: 'short' as const};

// 0: wszystko się sypie — rozpad ZSRR, kryzys, akcje za grosze
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const crack = prog(f, T(1, 'Rozpada') - 4, 16);
	const chart = ip(f, T(3) - 6, T(3, 'grosze') + 10, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD6CC" />
			<FloorDeco l={l} />
			{f < T(3) + 6 && (
				<G x={W / 2} y={v ? 520 : 330} s={pk(f, T(1) - 6) * (v ? 0.8 : 1)} o={1 - prog(f, T(3) - 4, 8)}>
					<rect x={-360} y={-130} width={720} height={260} rx={20} fill={P.red} stroke={P.navy} strokeWidth={6} />
					<FText text="ZSRR" x={0} y={30} size={120} fill={P.white} />
					<path d={`M -40 -130 L 10 -40 L -30 20 L 30 130`} stroke={P.navy} strokeWidth={10} fill="none" opacity={crack} />
					<FText text="największy rynek Nokii" x={0} y={200} size={v ? 48 : 52} fill={P.navy} opacity={prog(f, T(1, 'eksportowy') - 4, 8)} />
				</G>
			)}
			{f >= T(2) - 6 && f < T(3) + 6 && (
				<G x={v ? 540 : 1560} y={v ? 880 : 560} s={pk(f, T(2) - 6) * (v ? 0.8 : 1)}>
					<FinFlag w={220} />
					<FText text="kryzys" x={0} y={130} size={64} fill={P.red} />
				</G>
			)}
			{chart > 0 && (
				<g>
					<G x={v ? 100 : 260} y={FL - 60}>
						<StockChart w={v ? 880 : 1400} h={v ? 500 : 520} pts={[0.8, 0.7, 0.6, 0.45, 0.35, 0.25, 0.15, 0.1]} p={chart} color={P.red} />
					</G>
					<G x={v ? 300 : 520} y={v ? 420 : 230} s={pk(f, T(3, 'gumy') - 4)}>
						<G x={-70} y={0}>
							<Boot w={90} />
						</G>
						<rect x={10} y={-90} width={90} height={80} fill={P.white} stroke={P.navy} strokeWidth={5} />
						<FText text="−" x={160} y={-20} size={90} fill={P.red} />
					</G>
					{f >= T(3, 'grosze') - 4 && (
						<G x={v ? 780 : 1500} y={v ? 420 : 260} s={pk(f, T(3, 'grosze') - 4)}>
							<Tag text="akcje: grosze" w={320} color={P.red} />
						</G>
					)}
				</g>
			)}
		</g>
	);
};

// 1: 1 lipca 1991 — Holkeri dzwoni z Helsinek do Tampere
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const call = T(5, 'dzwoni');
	const wave = live(f, call - 4, T(6) + 30, 8);
	const ax = v ? 240 : 420;
	const bx = v ? 840 : 1500;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<FText text="coś nowego" x={W / 2} y={v ? 380 : 160} size={80} fill={P.green} opacity={live(f, T(4) - 4, T(5) - 2, 8)} />
			{f >= T(5) - 6 && (
				<G x={W / 2} y={v ? 300 : 140} s={pk(f, T(5) - 6) * (v ? 0.9 : 1)}>
					<YearFlip to="1.07.1991" w={240} />
				</G>
			)}
			{f >= T(5, 'premier') - 6 && (
				<G x={ax} y={FL} s={pk(f, T(5, 'premier') - 6) * (v ? 0.7 : 0.9)}>
					<Adult look={POL} phone talk={f >= call && f < T(7)} mood="smile" />
				</G>
			)}
			{f >= T(5, 'Helsinek') - 6 && <FText text="Helsinki" x={ax} y={FL + 80} size={48} fill={P.slate} opacity={prog(f, T(5, 'Helsinek') - 6, 8)} />}
			{f >= T(5, 'wiceburmistrz') - 6 && (
				<g>
					<G x={bx} y={FL} s={pk(f, T(5, 'wiceburmistrz') - 6) * (v ? 0.7 : 0.9)}>
						<Adult look={{suit: '#7A5A3E', hair: '#A07850', shirt: '#E4DBCB', hairStyle: 'long'}} phone mood="smile" />
					</G>
					<FText text="Tampere" x={bx} y={FL + 80} size={48} fill={P.slate} />
				</g>
			)}
			{wave > 0 &&
				[0, 1, 2, 3, 4].map((k) => {
					const q = ((f / 18 + k / 5) % 1);
					const x = ax + 120 + (bx - ax - 240) * q;
					return <circle key={k} cx={x} cy={(v ? 700 : 420) - Math.sin(q * Math.PI) * 120} r={14} fill={P.gold} opacity={wave * (1 - Math.abs(q - 0.5))} />;
				})}
			{f >= T(6, 'GSM') - 4 && (
				<G x={W / 2} y={v ? 560 : 330} s={pk(f, T(6, 'GSM') - 4)}>
					<Sign text="GSM" w={260} fill={P.gold} />
					<FText text="pierwsza oficjalna rozmowa" x={0} y={110} size={v ? 42 : 46} fill={P.navy} />
				</G>
			)}
		</g>
	);
};

// 2: sieć zbudowała Nokia; zamówienie przed licencją; ryzyko obu stron
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const net = prog(f, T(7, 'Nokia') - 6, 14);
	const risk = prog(f, T(9, 'zaryzykowały') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{[0, 1, 2].map((k) => (
				<G key={k} x={(v ? 220 : 360) + k * (v ? 320 : 600)} y={FL} s={net * (v ? 0.7 : 1)}>
					<Mast h={420} f={f + k * 8} p={net} />
				</G>
			))}
			{net > 0 && <FText text="sieć: Nokia" x={W / 2} y={v ? 420 : 150} size={80} fill={P.navy} opacity={net} />}
			{f >= T(8) - 4 && (
				<G x={W / 2} y={v ? 620 : 300} s={pk(f, T(8) - 4) * (v ? 0.8 : 1)}>
					<rect x={-330} y={-90} width={660} height={200} rx={16} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<FText text="zamówienie: 1989" x={0} y={-20} size={56} />
					<FText text={f >= T(8, 'licencję') ? 'bez licencji, bez systemu' : ''} x={0} y={60} size={46} fill={P.red} />
				</G>
			)}
			{risk > 0 && (
				<G x={W / 2} y={v ? 900 : 520} s={risk}>
					<Stamp lines={['ryzyko']} w={340} />
				</G>
			)}
		</g>
	);
};

// 3: Ollila prezesem; „szaleństwo”: tylko telekomunikacja
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const crazy = live(f, T(11, 'szaleństwo') - 4, T(12) + 4, 6);
	const focus = prog(f, T(12, 'telekomunikacji') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={v ? 300 : 520} y={FL} s={pk(f, T(10, 'Jorma') - 6) * (v ? 0.75 : 1)}>
				<Adult look={OLLILA} armR={f >= T(12) ? 70 : 10} talk={f >= T(11) && f < T(13)} mood="smile" />
			</G>
			{f >= T(10, '1992') - 6 && (
				<G x={v ? 760 : 1400} y={v ? 380 : 200} s={pk(f, T(10, '1992') - 6)}>
					<YearFlip to="1992" w={180} />
				</G>
			)}
			{f >= T(10, 'prezesem') - 4 && f < T(11) + 10 && <FText text="nowy prezes" x={v ? 300 : 520} y={v ? 560 : 260} size={56} fill={P.slate} />}
			{crazy > 0 && <FText text="szaleństwo?" x={v ? 700 : 1200} y={v ? 560 : 330} size={90} fill={P.red} opacity={crazy} rotate={-6} />}
			{focus > 0 && (
				<G x={v ? 760 : 1300} y={v ? 620 : 440} s={focus * (v ? 0.8 : 1)}>
					<Brick w={150} shell={P.blue} antenna />
					<G x={240} y={180} s={0.7}>
						<Mast h={360} f={f} />
					</G>
					<FText text="tylko telekomunikacja" x={100} y={-260} size={56} fill={P.navy} />
				</G>
			)}
		</g>
	);
};

// 4: papier, guma, kable, telewizory odchodzą; zostają telefony i sieci
const R4: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const it = [T(13, 'Papier'), T(13, 'gumę'), T(13, 'kable'), T(13, 'telewizory')];
	const keep = prog(f, T(14) - 4, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{it.map((a, k) => {
				const out = ip(f, T(13, 'sprzedaje') + k * 6, T(13, 'sprzedaje') + 24 + k * 6, 0, 1, EIO);
				const x = (v ? 200 : 360) + k * (v ? 230 : 400) - out * 2000;
				if (f < a - 4) return null;
				return (
					<G key={k} x={x} y={FL - 40} s={pk(f, a - 4) * (v ? 0.8 : 1)} o={1 - out}>
						{k === 0 && <Mill w={240} f={f} label="papier" smoke={0} />}
						{k === 1 && <Tyre r={80} />}
						{k === 2 && (
							<G y={-60}>
								<Cable r={70} />
							</G>
						)}
						{k === 3 && (
							<G y={0} s={0.5}>
								<Tv w={300} />
							</G>
						)}
					</G>
				);
			})}
			{keep > 0 && (
				<G x={W / 2} y={FL - 40} s={keep * (v ? 0.85 : 1)}>
					<G x={-180} y={-200}>
						<Brick w={150} shell={P.blue} antenna />
					</G>
					<G x={180} y={0} s={0.8}>
						<Mast h={400} f={f} />
					</G>
					<FText text="telefony i sieci" x={0} y={v ? -560 : -480} size={80} fill={P.green} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(3), 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(4) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(4) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(6) + 10, 1, [0, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(7) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(7) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(10) - 12, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(10) + 14, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(12) + 10, 3, [200, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(13) - 12, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(13) + 14, 4, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, END, 4, [0, -40, 1.06], [0, -40, 1.04]),
];
const DIPS: [number, number, number][] = [T(4), T(7), T(10), T(13)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(1, 'Rozpada'), T(5, 'dzwoni'), T(6, 'GSM'), T(11, 'szaleństwo'), T(14)].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);
const KV = keysFor(true);

export const Nk2: React.FC = () => (
	<Chapter card={<NkCard num={2} name="Kryzys i pierwsza rozmowa GSM" year="1991" />}>
		<NkScene id="nk2" lines={LINES} vo="nk2_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const Nk2S: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene v id="nk2" lines={LINES} vo="nk2_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
