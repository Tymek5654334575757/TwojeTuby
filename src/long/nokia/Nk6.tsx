// Rozdział 7: druga przemiana — sieci, Alcatel-Lucent, Nvidia i morał (2015–2025). Tylko film 16:9.
import React from 'react';
import {LINES} from './nk6.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Sign, StockChart, Mill, Boot, Brick, Mast, NkScene, Chapter, NkCard, NCARD, NBLUE, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N6_FRAMES = NCARD + END;

// 0: „koniec Nokii?” — zostały sieci
const R0: NR = ({f, l}) => {
	const {W, FL} = l;
	const net = prog(f, T(2, 'sieci') - 6, 14);
	const it = [T(3, 'Anteny'), T(3, 'stacje'), T(3, 'sprzęt')];
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#DCD6CC" />
			<FloorDeco l={l} />
			<FText text="koniec Nokii?" x={W / 2} y={300} size={110} fill={P.slate} opacity={live(f, 0, T(1) + 10, 8)} />
			{f >= T(1) - 4 && f < T(2) && <FText text="nie zniknęła" x={W / 2} y={460} size={80} fill={P.green} opacity={prog(f, T(1) - 4, 8)} />}
			{net > 0 &&
				[0, 1, 2, 3].map((k) => (
					<G key={k} x={300 + k * 440} y={FL} s={net * (0.8 + (k % 2) * 0.2)}>
						<Mast h={460} f={f + k * 6} p={f >= it[0] ? 1 : 0.4} />
					</G>
				))}
			{net > 0 && <FText text="sieci" x={W / 2} y={140} size={110} fill={NBLUE} opacity={net} />}
			{['anteny', 'stacje bazowe', 'sprzęt sieciowy'].map((t, k) =>
				f >= it[k] - 4 ? (
					<G key={k} x={500 + k * 460} y={300} s={pk(f, it[k] - 4)}>
						<Tag text={t} w={300} color={P.greenLight} />
					</G>
				) : null,
			)}
		</g>
	);
};

// 1: przejęcie Alcatel-Lucent i Bell Labs; jeden z największych dostawców sieci
const R1: NR = ({f, l}) => {
	const {W, FL} = l;
	const merge = ip(f, T(6, 'kończy') - 6, T(6, 'kończy') + 24, 0, 1, EIO);
	const big = prog(f, T(7, 'największych') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={300} y={170} s={pk(f, T(4) - 4)}>
				<YearFlip to="IV 2015" w={190} />
			</G>
			<G x={620 + merge * 240} y={FL} s={pk(f, T(4) - 2)}>
				<Mill w={360} f={f} wall={NBLUE} label="Nokia" smoke={0} />
			</G>
			{f >= T(4, 'Alcatel') - 6 && (
				<G x={1300 - merge * 240} y={FL} s={pk(f, T(4, 'Alcatel') - 6)} o={1 - merge * 0.9}>
					<Mill w={360} f={f} wall={P.slate} label="Alcatel-Lucent" smoke={0} />
				</G>
			)}
			{f >= T(4, '15,6') - 6 && (
				<G x={1500} y={170} s={pk(f, T(4, '15,6') - 6)}>
					<Tag text="15,6 mld €" w={320} color={P.goldLight} />
				</G>
			)}
			{f >= T(5, 'Bella') - 6 && (
				<G x={960} y={280} s={pk(f, T(5, 'Bella') - 6)} o={1 - big}>
					<Sign text="Bell Labs" w={360} fill={P.white} />
				</G>
			)}
			{f >= T(6, '2016') - 6 && <FText text="styczeń 2016" x={960} y={FL + 80} size={50} fill={P.slate} opacity={prog(f, T(6, '2016') - 6, 8)} />}
			{big > 0 && (
				<G x={960} y={300} s={big}>
					<Stamp lines={['jeden z największych', 'dostawców sieci']} w={640} color={NBLUE} />
					<FText text="obok: Ericsson, Huawei" x={0} y={120} size={44} fill={P.slate} />
				</G>
			)}
		</g>
	);
};

// 2: telefony z napisem Nokia robi inna firma (licencja); Nokia buduje 5G
const R2: NR = ({f, l}) => {
	const {W, FL} = l;
	const lic = prog(f, T(8, 'licencję') - 6, 12);
	const g5 = prog(f, T(9, 'piątej') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={480} y={460} s={pk(f, T(8) - 4) * 1.1}>
				<Brick w={170} shell={NBLUE} />
				<FText text="napis Nokia" x={0} y={-230} size={50} fill={NBLUE} />
			</G>
			{lic > 0 && (
				<G x={480} y={740} s={lic}>
					<Tag text="robi inna firma (licencja)" w={480} color={P.goldLight} />
				</G>
			)}
			{g5 > 0 && (
				<G x={1360} y={FL} s={g5}>
					<Mast h={480} f={f} />
					<FText text="5G" x={0} y={-560} size={110} fill={NBLUE} />
					<FText text="sieci dla operatorów" x={0} y={80} size={48} fill={P.slate} />
				</G>
			)}
		</g>
	);
};

// 3: Nvidia inwestuje 1 mld $ (ok. 3%); 6G i SI; kurs rośnie
const R3: NR = ({f, l}) => {
	const {W, FL} = l;
	const nv = prog(f, T(10, 'Nvidia') - 6, 12);
	const inv = prog(f, T(10, '1 mld $') - 6, 12);
	const g6 = prog(f, T(11, 'szóstej') - 6, 12);
	const up = ip(f, T(12, 'wzrósł') - 6, T(12, 'wzrósł') + 30, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<G x={300} y={170} s={pk(f, T(10) - 4)}>
				<YearFlip to="X 2025" w={190} />
			</G>
			{nv > 0 && f < T(11) - 2 && (
				<G x={760} y={360} s={nv}>
					<Sign text="Nvidia" w={340} fill={P.green} color={P.white} />
					<FText text="układy do sztucznej inteligencji" x={0} y={110} size={42} fill={P.slate} />
				</G>
			)}
			{inv > 0 && f < T(11) - 2 && (
				<G x={1380} y={360} s={inv}>
					<Tag text="1 mld $ → ok. 3% akcji" w={460} color={P.goldLight} />
				</G>
			)}
			{g6 > 0 && f < T(12) && (
				<G x={960} y={FL} s={g6}>
					<Mast h={360} f={f} />
					<FText text="6G + SI bliżej użytkownika" x={0} y={-430} size={56} fill={NBLUE} />
				</G>
			)}
			{up > 0 && (
				<g>
					<G x={300} y={FL - 60}>
						<StockChart w={1320} h={500} pts={[0.3, 0.32, 0.31, 0.34, 0.33, 0.62]} p={up} color={P.green} />
					</G>
					<FText text="największy wzrost kursu od ponad 10 lat" x={W / 2} y={150} size={60} fill={P.green} opacity={up} />
				</g>
			)}
		</g>
	);
};

// 4: morał — dwa razy porzuciła to, z czego żyła
const R4: NR = ({f, l}) => {
	const {W, FL} = l;
	const a = prog(f, T(15) - 6, 14);
	const b = prog(f, T(16) - 6, 14);
	const e1 = prog(f, T(17, 'imperium') - 6, 12);
	const e2 = prog(f, T(18, 'przetrwała') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<FText text="nie tylko upadek" x={W / 2} y={150} size={90} opacity={live(f, T(13) - 4, T(15) - 2, 8)} />
			<FText text="dwa razy zostawiła to, z czego żyła" x={W / 2} y={260} size={66} fill={P.slate} opacity={live(f, T(14) - 4, T(15) + 10, 8)} />
			{a > 0 && (
				<G x={W / 2} y={360} s={a}>
					<G x={-560} y={60} s={0.6}>
						<Mill w={300} f={f} smoke={0} />
					</G>
					<G x={-380} y={40} s={0.8}>
						<Boot w={90} />
					</G>
					<FText text="→" x={-180} y={20} size={110} fill={P.navy} />
					<G x={0} y={0} s={0.35}>
						<Brick w={200} shell={NBLUE} />
					</G>
					<FText text="z wyboru" x={300} y={20} size={70} fill={P.green} />
					{e1 > 0 && <FText text="imperium" x={720} y={20} size={70} fill={P.gold} opacity={e1} />}
				</G>
			)}
			{b > 0 && (
				<G x={W / 2} y={620} s={b}>
					<G x={-380} y={0} s={0.35}>
						<Brick w={200} shell={NBLUE} />
					</G>
					<FText text="→" x={-180} y={20} size={110} fill={P.navy} />
					<G x={0} y={90} s={0.35}>
						<Mast h={460} f={f} />
					</G>
					<FText text="z przymusu" x={300} y={20} size={70} fill={P.red} />
					{e2 > 0 && <FText text="przetrwała" x={760} y={20} size={70} fill={P.green} opacity={e2} />}
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const KEYS: CK[] = [
	kk(false, 0, 0, [0, -40, 1.04], [0, 0, 1]),
	kk(false, T(4) - 12, 0, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(4) + 14, 1, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(8) - 12, 1, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(8) + 14, 2, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(10) - 12, 2, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(10) + 14, 3, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(13) - 12, 3, [0, -20, 1.0], [0, 0, 1]),
	kk(false, T(13) + 14, 4, [0, -20, 1.0], [0, 0, 1]),
	kk(false, END, 4, [0, -40, 1.06], [0, 0, 1]),
];
const DIPS: [number, number, number][] = [T(4), T(8), T(10), T(13)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(2, 'sieci'), T(4, '15,6'), T(10, '1 mld $'), T(12, 'wzrósł'), T(18, 'przetrwała')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));

export const Nk6: React.FC = () => (
	<Chapter card={<NkCard num={7} name="Druga przemiana" year="2015" />}>
		<NkScene id="nk6" lines={LINES} vo="nk6_vo.wav" rooms={ROOMS} keys={KEYS} dips={DIPS} hits={HITS} />
	</Chapter>
);
