// Rozdział 4: Snake, dzwonek i marka (koniec lat 90.). Film 16:9 + short 9:16.
import React from 'react';
import {LINES} from './nk3b.gen';
import {makeT, endOf, ip, pk, live, EIO, P, G, Adult, FText, prog, Room, FloorDeco, kk, YearFlip, Tag, Stamp, Tv, Desk, WorldMap, Brick, SnakeGame, NkScene, Chapter, NkCard, NCARD, ShortOf, keepFrom, NBLUE, type NR, type CK, type Hit} from './nkit';

const T = makeT(LINES);
const END = endOf(LINES) + 30;
export const N3B_FRAMES = NCARD + END;
const KEEP = keepFrom(LINES, [], null, END);
export const N3BS_SCENE = KEEP.reduce((s, [a, b]) => s + b - a, 0);
const SHELLS = [NBLUE, P.red, P.gold, P.green, '#7A4A86', P.slate];
const Note8: React.FC<{c?: string}> = ({c = P.gold}) => (
	<g>
		<ellipse cx={-14} cy={20} rx={18} ry={13} fill={c} stroke={P.navy} strokeWidth={4} />
		<line x1={2} y1={18} x2={2} y2={-40} stroke={P.navy} strokeWidth={6} />
		<path d="M 2 -40 Q 30 -30 26 -6" fill="none" stroke={P.navy} strokeWidth={6} />
	</g>
);

// 0: Snake — Taneli Armanto, pierwsza gra w komórce
const R0: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const phone = pk(f, T(1, 'Snake') - 8);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<FloorDeco l={l} />
			<FText text="codzienność" x={W / 2} y={v ? 380 : 150} size={80} opacity={live(f, 0, T(1, 'Snake') - 6, 8)} />
			{f >= T(1, 'Snake') - 8 && (
				<G x={v ? 540 : 1260} y={v ? 600 : 420} s={phone * (v ? 1.2 : 1.4)}>
					<Brick w={200} shell={NBLUE} screen={<SnakeGame w={130} t={f} />} />
				</G>
			)}
			{f >= T(1, 'Snake') - 4 && <FText text="Snake" x={v ? 540 : 1260} y={v ? 230 : 110} size={90} fill={P.green} opacity={prog(f, T(1, 'Snake') - 4, 8)} />}
			{f >= T(2, 'Taneli') - 8 && (
				<G x={v ? 260 : 520} y={FL} s={pk(f, T(2, 'Taneli') - 8) * (v ? 0.7 : 0.95)}>
					<Desk w={420}>
						<rect x={-80} y={-120} width={160} height={100} rx={8} fill={P.navy} />
					</Desk>
				</G>
			)}
			{f >= T(2, 'Taneli') - 8 && (
				<G x={v ? 140 : 300} y={FL} s={pk(f, T(2, 'Taneli') - 8) * (v ? 0.6 : 0.85)}>
					<Adult look={{suit: '#6E7D61', hair: '#C9A87A', shirt: '#E4DBCB', hairStyle: 'short'}} armR={40} mood="smile" />
				</G>
			)}
			{f >= T(2, 'Taneli') - 4 && <FText text="Taneli Armanto, inżynier Nokii" x={v ? 540 : 520} y={v ? 1050 : FL + 80} size={44} fill={P.slate} />}
			{f >= T(3, 'pierwszą') - 6 && (
				<G x={v ? 540 : 1260} y={v ? 980 : 160} s={pk(f, T(3, 'pierwszą') - 6) * (v ? 0.8 : 1)}>
					<Tag text="pierwsza gra w komórce" w={480} color={P.goldLight} />
				</G>
			)}
		</g>
	);
};

// 1: dzwonek — fragment „Gran Vals” (Tárrega, 1902)
const R1: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const ring = live(f, T(4, 'dzwonek') - 4, END, 6);
	const ad = live(f, T(6, 'reklamie') - 6, T(6, 'dzwonków') - 4, 6);
	const tone = prog(f, T(6, 'dzwonków') - 6, 10);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<FloorDeco l={l} />
			<G x={v ? 540 : 520} y={v ? 600 : 430} s={(v ? 0.9 : 1.1) * (1 + 0.04 * Math.sin(f * ring))} r={ring * Math.sin(f / 1.5) * 3}>
				<Brick w={180} shell={P.red} />
			</G>
			{ring > 0 &&
				[0, 1, 2, 3].map((k) => {
					const q = ((f / 40 + k / 4) % 1);
					return (
						<G key={k} x={(v ? 600 : 620) + q * (v ? 300 : 500)} y={(v ? 480 : 330) - q * 200 + Math.sin(q * 9) * 30} o={(1 - q) * ring} s={1 + q}>
							<Note8 c={k % 2 ? P.gold : P.red} />
						</G>
					);
				})}
			{f >= T(5, 'Gran') - 6 && (
				<G x={v ? 540 : 1340} y={v ? 300 : 260} s={pk(f, T(5, 'Gran') - 6) * (v ? 0.85 : 1)}>
					<rect x={-330} y={-110} width={660} height={240} rx={18} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<FText text="„Gran Vals”" x={0} y={-20} size={84} fill={P.navy} />
					<FText text={f >= T(5, 'Francisco') - 4 ? 'Francisco Tárrega' : 'utwór na gitarę'} x={0} y={50} size={48} fill={P.slate} />
					{f >= T(5, '1902') - 4 && <FText text="1902" x={0} y={110} size={48} fill={P.red} />}
				</G>
			)}
			{ad > 0 && (
				<G x={v ? 540 : 1340} y={v ? 980 : 620} s={ad * (v ? 0.55 : 0.6)}>
					<Tv w={360}>
						<FText text="reklama" x={0} y={-90} size={54} fill={P.bg} />
					</Tv>
				</G>
			)}
			{tone > 0 && (
				<G x={v ? 540 : 1340} y={v ? 980 : 620} s={tone}>
					<Tag text="dzwonek" w={260} />
				</G>
			)}
			{f >= T(7, 'melodią') - 4 && <FText text="„melodia Nokii”" x={W / 2} y={v ? 1060 : 140} size={80} fill={P.red} opacity={prog(f, T(7, 'melodią') - 4, 8)} />}
		</g>
	);
};

// 2: Nokia = telefon komórkowy (wiele krajów)
const R2: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const eq = prog(f, T(8, 'telefon') - 6, 12);
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E2E6DA" />
			<G x={W / 2} y={v ? 600 : 420} s={v ? 0.62 : 1.05}>
				<WorldMap />
			</G>
			{[[-500, -150], [-120, -220], [260, -120], [520, 40], [-300, 80], [80, 120]].map(([x, y], k) => (
				<G key={k} x={W / 2 + x * (v ? 0.5 : 0.8)} y={(v ? 600 : 420) + y * (v ? 0.5 : 0.8)} s={pk(f, T(8, 'krajach') - 4 + k * 4) * 0.25}>
					<Brick w={200} shell={SHELLS[k]} />
				</G>
			))}
			{eq > 0 && (
				<G x={W / 2} y={v ? 1040 : 180} s={eq}>
					<rect x={-470} y={-80} width={940} height={150} rx={20} fill={P.navy} />
					<FText text="Nokia = telefon komórkowy" x={0} y={20} size={70} fill={P.gold} />
				</G>
			)}
		</g>
	);
};

// 3: styl — wymienne obudowy, mocne baterie, upadek na beton; zaufanie
const R3: NR = ({f, l}) => {
	const {W, FL, v} = l;
	const shell = SHELLS[Math.max(0, Math.floor((f - T(10)) / 8)) % SHELLS.length];
	const bat = prog(f, T(11, 'baterie') - 6, 14);
	const drop = T(12, 'upadek');
	const dy = f < drop - 20 ? -400 : f < drop ? -400 + 400 * ((f - drop + 20) / 20) ** 2 : -Math.abs(Math.sin((f - drop) / 4)) * 80 * Math.exp(-(f - drop) / 14);
	const trust = prog(f, T(14, 'ufają') - 6, 12);
	const px = v ? 540 : 520;
	return (
		<g>
			<Room w={W} h={l.H} floor={FL} tone="#E6DCCB" />
			<rect x={0} y={FL} width={W} height={l.H - FL} fill="#A8A197" />
			<FText text="własny styl" x={W / 2} y={v ? 380 : 140} size={80} opacity={prog(f, T(9) - 4, 8) * (1 - trust)} />
			{f < T(12) - 4 && (
				<G x={px} y={FL - 260} s={pk(f, T(9) - 4) * (v ? 0.9 : 1)}>
					<Brick w={200} shell={f >= T(10) ? shell : NBLUE} />
				</G>
			)}
			{f >= T(10, 'obudowy') - 4 && f < T(12) &&
				SHELLS.slice(0, 4).map((c, k) => (
					<G key={k} x={px + (v ? 260 : 340) + (k % 2) * 150} y={FL - 360 + Math.floor(k / 2) * 230} s={pk(f, T(10, 'obudowy') - 4 + k * 3) * 0.5}>
						<Brick w={200} shell={c} />
					</G>
				))}
			{bat > 0 && f < T(13) && (
				<G x={v ? 540 : 1400} y={v ? 380 : 360} s={bat}>
					<rect x={-150} y={-60} width={300} height={120} rx={14} fill={P.white} stroke={P.navy} strokeWidth={6} />
					<rect x={150} y={-24} width={20} height={48} fill={P.navy} />
					{[0, 1, 2, 3].map((k) => (
						<rect key={k} x={-130 + k * 68} y={-42} width={56} height={84} rx={6} fill={P.green} />
					))}
				</G>
			)}
			{f >= T(12) - 4 && (
				<G x={px} y={FL - 140 + dy} s={v ? 0.9 : 1}>
					<Brick w={200} shell={P.red} />
				</G>
			)}
			{f >= drop && f < drop + 20 && <FText text="BUM" x={px + 220} y={FL - 60} size={90} fill={P.red} rotate={-8} />}
			{f >= T(12, 'beton') + 10 && <FText text="cały ✓" x={px + (v ? 260 : 320)} y={FL - 300} size={70} fill={P.green} opacity={prog(f, T(12, 'beton') + 10, 8)} />}
			{f >= T(13) - 4 && f < T(14) && <FText text="nie tylko technika" x={v ? 540 : 1340} y={v ? 380 : 330} size={72} opacity={prog(f, T(13) - 4, 8)} />}
			{trust > 0 && (
				<G x={v ? 540 : 1340} y={v ? 420 : 330} s={trust}>
					<Stamp lines={['zaufanie']} w={400} color={NBLUE} />
				</G>
			)}
		</g>
	);
};

const ROOMS = [R0, R1, R2, R3];
const keysFor = (v: boolean): CK[] => [
	kk(v, 0, 0, [0, -40, 1.04], [0, -40, 1.04]),
	kk(v, T(2), 0, [-100, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(4) - 12, 0, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(4) + 14, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(8) - 12, 1, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(8) + 14, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9) - 12, 2, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(9) + 14, 3, [0, -20, 1.0], [0, -20, 1.0]),
	kk(v, T(12, 'upadek'), 3, [-200, -40, 1.08], [0, -40, 1.06]),
	kk(v, END, 3, [0, -20, 1.0], [0, -20, 1.0]),
];
const DIPS: [number, number, number][] = [T(4), T(8), T(9)].map((b) => [b - 12, b + 14, 0.1]);
const HITS: Hit[] = [T(1, 'Snake'), T(5, 'Gran'), T(8, 'telefon'), T(12, 'upadek'), T(14, 'ufają')].map((t) => ({t: t / 30, kind: 'punch', amp: 0.55}));
const KH = keysFor(false);
const KV = keysFor(true);

export const Nk3b: React.FC = () => (
	<Chapter card={<NkCard num={4} name="Snake, dzwonek i marka" year="1998" />}>
		<NkScene id="nk3b" lines={LINES} vo="nk3b_vo.wav" rooms={ROOMS} keys={KH} dips={DIPS} hits={HITS} />
	</Chapter>
);
export const Nk3bS: React.FC = () => (
	<ShortOf keep={KEEP}>
		<NkScene v id="nk3b" lines={LINES} vo="nk3b_vo.wav" rooms={ROOMS} keys={KV} dips={DIPS} hits={HITS} />
	</ShortOf>
);
