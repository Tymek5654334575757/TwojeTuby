// Rozdział 1: papier, guma i kable (1865–1980). Tylko film 16:9.
import React from 'react';
import {LINES} from './nk1.gen';
import {makeT, endOf, ip, pk, live, swing, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Sign, Tag, Stamp, Tv, Mill, WaterWheel, Boot, Tyre, Cable, FinFlag, Brick, NkScene, Chapter, NkCard, NCARD, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N1_FRAMES = NCARD + END;
const IDESTAM = {suit: '#4A4038', hair: '#6B5A48', shirt: '#E4DBCB', hairStyle: 'side' as const};

// 0: rok 1865, Finlandia w Imperium Rosyjskim, papiernia nad bystrzem w Tampere
const R0: NR = ({f, l}) => {
	const {W, FL} = l;
	const flag = live(f, T(1) - 6, T(2) + 4, 10);
	const mill = prog(f, T(2, 'Tampere') - 6, 14);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={W / 2} y={360} s={pk(f, 2) * 1.3} o={1 - prog(f, T(1) + 20, 10)}>
				<YearFlip from="1800" to="1865" flip={ip(f, 4, 30, 0, 1)} w={240} />
			</G>
			{flag > 0 && (
				<g opacity={flag}>
					<G x={640} y={360} s={1.3}>
						<FinFlag w={260} wave={Math.sin(f / 10)} />
					</G>
					<FText text="Finlandia" x={640} y={560} size={64} />
					<FText text="w Imperium Rosyjskim" x={1260} y={380} size={70} fill={P.slate} />
				</g>
			)}
			{mill > 0 && (
				<g opacity={mill}>
					<rect x={0} y={FL - 30} width={W} height={60} fill="#7FA3C0" opacity={0.6} />
					<G x={1180} y={FL} s={1.1}>
						<Mill w={460} f={f} label="masa papiernicza" />
					</G>
					<G x={820} y={FL - 80} s={0.9}>
						<WaterWheel r={110} rot={f * 3} />
					</G>
					<G x={1560} y={360} s={0.9}>
						<Sign text="Tampere" w={300} />
					</G>
					<G x={420} y={FL}>
						<Adult look={IDESTAM} armR={f >= T(2, 'zakłada') ? 60 : 10} talk={f >= T(2) && f < T(3)} />
					</G>
					<FText text="inżynier górniczy" x={420} y={FL + 80} size={44} fill={P.slate} />
				</g>
			)}
		</g>
	);
};

// 1: drugi zakład nad rzeką przy miejscowości Nokia; sto lat bez telefonów
const R1: NR = ({f, l}) => {
	const {W, FL} = l;
	const name = T(4, 'nazwę');
	const noPhone = prog(f, T(5, 'telefonami') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<rect x={0} y={FL - 30} width={W} height={60} fill="#7FA3C0" opacity={0.6} />
			<G x={520} y={FL} s={0.85 * pk(f, T(3) - 4)}>
				<Mill w={400} f={f} label="zakład 1" />
			</G>
			<G x={1200} y={FL} s={1.0 * pk(f, T(3, 'drugi') - 4)}>
				<Mill w={440} f={f} label="zakład 2" />
			</G>
			{f >= T(3, 'Nokia') - 6 && (
				<G x={1200} y={200} s={pk(f, T(3, 'Nokia') - 6) * 1.2}>
					<Sign text="Nokia" w={340} fill={P.white} />
				</G>
			)}
			{f >= name - 4 && (
				<G x={1560} y={360} s={pk(f, name - 4)}>
					<Tag text="nazwa firmy" w={280} />
				</G>
			)}
			{noPhone > 0 && (
				<G x={W / 2} y={460} s={noPhone}>
					<rect x={-420} y={-150} width={840} height={300} rx={20} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<G x={-250} y={0} s={0.45}>
						<Brick w={200} />
					</G>
					<line x1={-320} y1={-110} x2={-180} y2={110} stroke={P.red} strokeWidth={14} />
					<FText text="100 lat" x={80} y={-10} size={90} />
					<FText text="bez telefonów" x={80} y={70} size={56} fill={P.slate} />
				</G>
			)}
		</g>
	);
};

// 2: trzy firmy — papier, guma (kalosze, opony), kable — i fuzja w 1967
const R2: NR = ({f, l}) => {
	const {W, FL} = l;
	const merge = ip(f, T(9, 'łączą') - 6, T(9, 'łączą') + 24, 0, 1, EIO);
	const xs = [420, 960, 1500];
	const a = [T(6) - 4, T(7) - 4, T(8) - 4];
	const lab = ['papier', 'guma', 'kable'];
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{xs.map((x, k) => {
				if (f < a[k]) return null;
				const tx = x + (W / 2 - x) * merge;
				return (
					<G key={k} x={tx} y={FL} s={pk(f, a[k]) * (1 - 0.35 * merge)} o={1 - merge * 0.9}>
						<Mill w={340} f={f} wall={['#B9A58A', '#6E7D61', '#8C5A4A'][k]} label={lab[k]} />
					</G>
				);
			})}
			{f >= T(7, 'kalosze') - 4 && merge < 1 && (
				<G x={1000} y={300} s={pk(f, T(7, 'kalosze') - 4)} o={1 - merge}>
					<Boot w={120} />
				</G>
			)}
			{f >= T(7, 'opony') - 4 && merge < 1 && (
				<G x={1160} y={260} s={pk(f, T(7, 'opony') - 4)} o={1 - merge}>
					<Tyre r={70} rot={f * 3} />
				</G>
			)}
			{f >= T(7, '1898') - 4 && merge < 1 && <FText text="1898" x={960} y={160} size={70} fill={P.slate} opacity={prog(f, T(7, '1898') - 4, 8) * (1 - merge)} />}
			{f >= T(8, 'kabli') - 4 && merge < 1 && (
				<G x={1500} y={280} s={pk(f, T(8, 'kabli') - 4)} o={1 - merge}>
					<Cable r={70} rot={f * 2} />
				</G>
			)}
			{merge > 0.6 && (
				<G x={W / 2} y={FL} s={pk(f, T(9, 'łączą') + 14) * 1.25}>
					<Mill w={560} f={f} wall={P.goldLight} label="Nokia" />
				</G>
			)}
			{f >= T(9, '1967') - 4 && (
				<G x={1560} y={220} s={pk(f, T(9, '1967') - 4)}>
					<YearFlip to="1967" w={190} />
				</G>
			)}
			{f >= T(9, 'koncern') - 4 && (
				<G x={420} y={240} s={pk(f, T(9, 'koncern') - 4)}>
					<Stamp lines={['1 koncern']} w={380} />
				</G>
			)}
		</g>
	);
};

// 3: wszystko naraz — taśma z produktami, telewizory, mały dział elektroniki
const R3: NR = ({f, l}) => {
	const {W, FL} = l;
	const items = [T(11, 'Papier'), T(11, 'opony'), T(11, 'gumowe'), T(11, 'kable'), T(11, 'telewizory')];
	const belt = (f - T(10)) * 4;
	const tvBig = prog(f, T(12, 'trzecim') - 6, 12);
	const elec = prog(f, T(13, 'elektroniki') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<rect x={120} y={FL - 140} width={W - 240} height={40} rx={20} fill={P.slate} stroke={P.navy} strokeWidth={6} />
			{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
				<circle key={k} cx={180 + k * 225} cy={FL - 120} r={14} fill={P.grey} stroke={P.navy} strokeWidth={4} />
			))}
			{items.map((a, k) => {
				if (f < a - 4) return null;
				const x = 1700 - ((belt + (4 - k) * 330) % 1800);
				return (
					<G key={k} x={x} y={FL - 160} s={pk(f, a - 4)}>
						{k === 0 && <rect x={-60} y={-90} width={120} height={90} fill={P.white} stroke={P.navy} strokeWidth={5} />}
						{k === 1 && (
							<G y={-70}>
								<Tyre r={68} rot={f * 4} />
							</G>
						)}
						{k === 2 && <Boot w={110} />}
						{k === 3 && (
							<G y={-60}>
								<Cable r={60} />
							</G>
						)}
						{k === 4 && (
							<G y={0} s={0.45}>
								<Tv w={300} />
							</G>
						)}
					</G>
				);
			})}
			<FText text="Nokia robi wszystko" x={W / 2} y={150} size={80} opacity={prog(f, T(10) - 4, 10) * (1 - tvBig)} />
			{tvBig > 0 && (
				<G x={1500} y={340} s={tvBig}>
					<Tag text="nr 3 w Europie" w={360} />
					<FText text="telewizory" x={0} y={-30} size={56} fill={P.slate} />
				</G>
			)}
			{elec > 0 && (
				<G x={420} y={360} s={elec}>
					<rect x={-200} y={-150} width={400} height={240} rx={16} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<FText text="elektronika" x={0} y={-100} size={46} fill={P.slate} />
					<G x={-90} y={20} s={0.3}>
						<Brick w={200} shell={P.slate} antenna />
					</G>
					<rect x={30} y={-40} width={130} height={90} rx={8} fill={P.grey} stroke={P.navy} strokeWidth={5} />
					<FText text="radiotelefony, centrale" x={0} y={140} size={40} fill={P.navy} opacity={prog(f, T(14) - 2, 10)} />
				</G>
			)}
		</g>
	);
};

// 4: nikt nie traktuje elektroniki poważnie; sprzedaż na Wschód
const R4: NR = ({f, l}) => {
	const {W, FL} = l;
	const east = ip(f, T(16, 'Wschód') - 10, T(16, 'Wschód') + 30, 0, 1, EIO);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			{[0, 1, 2].map((k) => (
				<G key={k} x={600 + k * 260} y={FL}>
					<Adult look={{suit: ['#5C6B7A', '#7A5A3E', '#4F6A7A'][k], hair: '#3B2A20', hairStyle: 'short'}} mood={k === 1 ? 'laugh' : 'smile'} laugh={k === 1 && f > T(15) && f < T(16)} />
				</G>
			))}
			<G x={260} y={FL - 60} s={0.5 + 0.05 * Math.sin(f / 6)}>
				<Brick w={200} shell={P.slate} antenna />
			</G>
			<FText text="przyszłość?" x={260} y={340} size={60} fill={P.blue} opacity={prog(f, T(15) - 4, 8)} rotate={swing(f, T(15), 6)} />
			{f >= T(16) - 6 && (
				<G x={1500} y={300} s={pk(f, T(16) - 6)}>
					<Tag text="konglomerat" w={320} />
				</G>
			)}
			{east > 0 && (
				<g>
					<path d={`M 1100 560 L ${1100 + east * 700} 560`} stroke={P.red} strokeWidth={16} strokeLinecap="round" />
					<path d={`M ${1100 + east * 700 + 30} 560 l -50 -40 l 0 80 Z`} fill={P.red} opacity={east} />
					<FText text="na Wschód" x={1460} y={520} size={64} fill={P.red} opacity={east} />
				</g>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3, R4];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.08], [0, -40, 1.06]),
	kk(v, T(1), 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(2, 'Tampere') + 10, 0, [100, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(3) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(3) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(4, 'nazwę') + 6, 1, [200, -40, 1.08], [0, -40, 1.04]),
	kk(v, T(6) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(6) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9, 'łączą') + 20, 2, [0, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(10) - 12, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(10) + 14, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(13) + 4, 3, [-200, -40, 1.06], [0, -40, 1.04]),
	kk(v, T(15) - 12, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(15) + 14, 4, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, END, 4, [100, -40, 1.06], [0, -40, 1.04]),
];
const DIPS: [number, number, number][] = [T(3), T(6), T(10), T(15)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(0, '1865'), T(3, 'Nokia'), T(9, 'łączą'), T(12, 'trzecim')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.5}));
const KH = keysFor(false);

export const Nk1: React.FC = () => (
	<Chapter card={<NkCard num={1} name="Papier, guma i kable" year="1865" />}>
		<NkScene id="nk1" lines={LINES} vo="nk1_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
